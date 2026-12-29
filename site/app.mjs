import {PRESETS,createBench,aperture} from "./model.mjs";
const $=id=>document.getElementById(id);
const keys=["sides","opening","rotation"];
const preset=location.hash.slice(1);
const bench=createBench(Object.hasOwn(PRESETS,preset)?PRESETS[preset]:PRESETS.hex);
function readDraft(){
  $("sides-out").textContent=$("sides").value;
  $("opening-out").textContent=$("opening").value+"%";
  $("rotation-out").textContent=$("rotation").value+"°";
}
function sync(){
  for(const k of keys) $(k).value=String(bench.state[k]);
  readDraft();
}
function render(msg){
  const m=aperture(bench.state);
  $("polygon").setAttribute("points",m.points.map(p=>p.join(",")).join(" "));
  $("rim").setAttribute("r",String(m.r));
  $("vertex").setAttribute("cx",String(m.points[0][0]));
  $("vertex").setAttribute("cy",String(m.points[0][1]));
  $("vertex").setAttribute("visibility",m.r?"visible":"hidden");
  $("zero").setAttribute("visibility",m.r?"hidden":"visible");
  $("area").textContent=m.area.toFixed(2);
  $("fraction").textContent=(m.fraction*100).toFixed(2)+"%";
  $("radius").textContent=m.r.toFixed(2);
  $("equivalent").textContent=m.equivalent.toFixed(2);
  $("applied").textContent=m.sides+" sides / "+m.rotation+"°";
  $("condition").textContent=m.r?"Open polygon":"Closed / zero area";
  $("title-applied").textContent=m.r?
    m.sides+"-sided aperture, "+m.opening+"% radius, rotation "+m.rotation+" degrees":
    "Closed aperture, zero area";
  $("history").textContent=bench.depth;
  $("undo").disabled=!bench.depth;
  $("status").textContent=msg;
}
$("form").addEventListener("input",()=>{
  readDraft();
  $("status").textContent="Draft changed. Apply to register geometry.";
});
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const next=Object.fromEntries(keys.map(k=>[k,$(k).value]));
  const changed=bench.apply(next);
  sync();
  render(changed?"Aperture registered.":"No change.");
});
$("undo").addEventListener("click",()=>{
  bench.undo();
  sync();
  render("Previous aperture restored.");
});
$("reset").addEventListener("click",()=>{
  bench.reset();
  sync();
  render("Opening aperture restored.");
});
sync();
render("Opening aperture.");
