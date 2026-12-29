import test from "node:test";
import assert from "node:assert/strict";
import {DEFAULT,REFERENCE_RADIUS,CENTER,normalize,aperture,createBench} from "../site/model.mjs";
const near=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<eps,a+" != "+b);
function shoelace(points){
  let sum=0;
  for(let i=0;i<points.length;i++){
    const p=points[i],q=points[(i+1)%points.length];
    sum+=p[0]*q[1]-q[0]*p[1];
  }
  return Math.abs(sum)/2;
}
test("regular polygon independent area and geometry oracle",()=>{
  let count=0,vertices=0;
  for(let sides=3;sides<=12;sides++)
  for(let opening=0;opening<=100;opening+=10)
  for(let rotation=0;rotation<360;rotation+=15){
    const m=aperture({sides,opening,rotation}),r=opening;
    assert.equal(m.points.length,sides);
    const edge=2*r*Math.sin(Math.PI/sides);
    const inradius=r*Math.cos(Math.PI/sides);
    const expected=sides*edge*inradius/2;
    near(shoelace(m.points),expected);
    near(m.area,expected);
    near(m.fraction,expected/(Math.PI*REFERENCE_RADIUS**2));
    near(Math.PI*m.equivalent**2,expected);
    near(m.r,r);
    const a=rotation*Math.PI/180;
    near(m.points[0][0],CENTER+r*Math.sin(a));
    near(m.points[0][1],CENTER-r*Math.cos(a));
    for(let i=0;i<sides;i++){
      const p=m.points[i],q=m.points[(i+1)%sides];
      const clockwise=(rotation+360*i/sides)*Math.PI/180;
      near(p[0],CENTER+r*Math.sin(clockwise));
      near(p[1],CENTER-r*Math.cos(clockwise));
      near(Math.hypot(p[0]-CENTER,p[1]-CENTER),r);
      near(Math.hypot(p[0]-q[0],p[1]-q[1]),edge);
      assert.ok(p.every(x=>x>=60-1e-8&&x<=260+1e-8));
      vertices++;
    }
    assert.ok(m.fraction>=0&&m.fraction<1);
    count++;
  }
  assert.equal(count,2640);
  assert.equal(vertices,19800);
});
test("closed, fully open, normalization and bounded history",()=>{
  const z=aperture({sides:12,opening:0,rotation:345});
  assert.equal(z.area,0);
  assert.equal(z.fraction,0);
  assert.equal(z.equivalent,0);
  assert.ok(z.points.every(p=>p[0]===160&&p[1]===160));
  near(aperture({sides:12,opening:100,rotation:0}).area,30000);
  assert.deepEqual(normalize({sides:99,opening:-1,rotation:999}),
    {sides:12,opening:0,rotation:345});
  const bench=createBench();
  assert.equal(bench.apply(DEFAULT),false);
  assert.ok(bench.apply({sides:3,opening:90,rotation:30}));
  assert.ok(bench.undo());
  assert.deepEqual(bench.state,DEFAULT);
  for(let i=0;i<40;i++) bench.apply({...DEFAULT,rotation:(i%24)*15});
  assert.equal(bench.depth,32);
  bench.reset();
  assert.deepEqual(bench.state,DEFAULT);
  assert.equal(bench.depth,0);
  assert.equal(bench.undo(),false);
});
