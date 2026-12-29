const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site");
const prefix="/iris-aperture-studio/";
const files=fs.readdirSync(root,{recursive:true});
const known=new Set(files.filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok) file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function fit(page,width,motion) {
  const f=await page.evaluate(()=>{
    const offenders=[...document.querySelectorAll("body *")].filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width>0&&r.height>0&&r.right>innerWidth+.5;
    }).slice(0,10).map(e=>({tag:e.tagName,id:e.id,
      right:Math.round(e.getBoundingClientRect().right)}));
    return {ok:document.documentElement.scrollWidth<=innerWidth,
      viewport:innerWidth,scroll:document.documentElement.scrollWidth,offenders};
  });
  assert.equal(f.ok,true,"Viewport "+width+" "+motion+" "+JSON.stringify(f));
}
async function journey(browser,url,width,motion) {
  const ctx=await browser.newContext({
    viewport:{width,height:850},hasTouch:width<=390,reducedMotion:motion
  });
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  for(const route of ["","archive.html","method.html","privacy.html"]) {
    assert.equal((await page.goto(url+route)).status(),200);
    assert.equal(await page.locator("main h1").count(),1);
    await fit(page,width,motion);
    for(const img of await page.locator("main img").all()){
      await img.waitFor({state:"visible"});
      assert.ok(await img.evaluate(x=>x.complete&&x.naturalWidth>0));
    }
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  const l=id=>page.locator("#"+id),read=id=>l(id).textContent();
  await l("drawing").waitFor({state:"visible"});
  await l("polygon").waitFor({state:"visible"});
  async function receipt(area,fraction,equiv,radius,sides,x,y) {
    assert.equal(await read("area"),area);
    assert.equal(await read("fraction"),fraction);
    assert.equal(await read("equivalent"),equiv);
    assert.equal(await read("radius"),radius);
    const p=(await l("polygon").getAttribute("points")).split(" ").map(q=>q.split(",").map(Number));
    assert.equal(p.length,sides);
    assert.ok(Math.abs(p[0][0]-x)<1e-7&&Math.abs(p[0][1]-y)<1e-7);
    assert.equal(Number(await l("rim").getAttribute("r")),Number(radius));
    const actual=await l("polygon").evaluate(e=>{
      const b=e.getBoundingClientRect();
      return {width:b.width,height:b.height,fill:getComputedStyle(e).fill};
    });
    if(Number(radius)>0){
      assert.ok(actual.width>0&&actual.height>0);
      assert.equal(actual.fill,"rgb(243, 160, 94)");
      assert.equal(await l("zero").getAttribute("visibility"),"hidden");
      assert.equal(await l("vertex").getAttribute("visibility"),"visible");
    }else{
      assert.ok(p.every(q=>q[0]===160&&q[1]===160));
      assert.equal(await l("zero").getAttribute("visibility"),"visible");
      assert.equal(await l("vertex").getAttribute("visibility"),"hidden");
    }
    assert.equal(await page.locator('#reference circle[r="100"]').count(),1);
  }
  await receipt("12730.57","40.52%","63.66","70.00",6,160,90);
  const original=await l("polygon").getAttribute("points");
  await l("sides").focus();
  await page.keyboard.press("End");
  await l("opening").focus();
  await page.keyboard.press("End");
  await l("rotation").focus();
  await page.keyboard.press("End");
  assert.equal(await l("polygon").getAttribute("points"),original);
  const apply=page.getByRole("button",{name:"Apply aperture"});
  if(width<=390) await apply.tap(); else await apply.click();
  await receipt("30000.00","95.49%","97.72","100.00",12,134.11809548974793,63.407417371093175);
  assert.equal(await read("applied"),"12 sides / 345°");
  assert.equal(await read("history"),"1");
  await l("opening").focus();
  await page.keyboard.press("Home");
  await apply.click();
  await receipt("0.00","0.00%","0.00","0.00",12,160,160);
  assert.equal(await read("condition"),"Closed / zero area");
  await l("undo").click();
  await receipt("30000.00","95.49%","97.72","100.00",12,134.11809548974793,63.407417371093175);
  await l("reset").click();
  await receipt("12730.57","40.52%","63.66","70.00",6,160,90);
  assert.equal(await read("history"),"0");
  assert.ok(await l("undo").isDisabled());
  await fit(page,width,motion);
  await page.goto(url+"archive.html");
  await page.getByRole("link",{name:"Open Octave ↗"}).click();
  await page.waitForURL("**/bench.html#octet");
  await l("polygon").waitFor({state:"visible"});
  await receipt("18101.93","57.62%","75.91","80.00",8,180.70552360820164,82.72593389687454);
  assert.equal(await l("rotation").inputValue(),"15");
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH,headless:true,args:["--no-sandbox"]
  });
  try {
    const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [1280,768,390,320]) {
      for(const motion of ["reduce","no-preference"]) await journey(browser,url,width,motion);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
