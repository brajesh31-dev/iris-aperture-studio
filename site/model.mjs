export const REFERENCE_RADIUS=100;
export const CENTER=160;
export const DEFAULT=Object.freeze({sides:6,opening:70,rotation:0});
export const PRESETS=Object.freeze({
  triad:Object.freeze({sides:3,opening:90,rotation:30}),
  hex:DEFAULT,
  octet:Object.freeze({sides:8,opening:80,rotation:15}),
  crown:Object.freeze({sides:12,opening:100,rotation:0})
});
function bound(value,min,max,step,fallback) {
  const n=Number(value);
  if(!Number.isFinite(n)) return fallback;
  return Math.max(min,Math.min(max,Math.round(n/step)*step));
}
export function normalize(raw={}){
  return {
    sides:bound(raw.sides,3,12,1,6),
    opening:bound(raw.opening,0,100,10,70),
    rotation:bound(raw.rotation,0,345,15,0)
  };
}
export function aperture(raw){
  const s=normalize(raw),r=REFERENCE_RADIUS*s.opening/100;
  const step=2*Math.PI/s.sides,offset=s.rotation*Math.PI/180-Math.PI/2;
  const points=Array.from({length:s.sides},(_,i)=>[
    CENTER+r*Math.cos(offset+i*step),CENTER+r*Math.sin(offset+i*step)
  ]);
  const area=s.sides*r*r*Math.sin(step)/2;
  const fraction=area/(Math.PI*REFERENCE_RADIUS**2);
  return {...s,r,points,area,fraction,equivalent:Math.sqrt(area/Math.PI)};
}
export function createBench(input=DEFAULT){
  let current=normalize(input),history=[];
  return Object.freeze({
    get state(){return {...current};},
    get depth(){return history.length;},
    apply(draft){
      const next=normalize(draft);
      if(JSON.stringify(next)===JSON.stringify(current)) return false;
      history.push(current);
      if(history.length>32) history.shift();
      current=next;
      return true;
    },
    undo(){
      if(!history.length) return false;
      current=history.pop();
      return true;
    },
    reset(){current=normalize(input);history=[];}
  });
}
