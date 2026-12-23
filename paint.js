// 水彩がじわっと広がる
const REDUCE=matchMedia("(prefers-reduced-motion:reduce)").matches;
const G=()=>Math.random()+Math.random()+Math.random()-1.5;
function deform(p,d,v){if(!d)return p;const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);o.push(a,[(a[0]+b[0])/2+G()*l*v,(a[1]+b[1])/2+G()*l*v])});return deform(o,d-1,v)}
function path(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()}
function paint(cls,spots){
 const page=document.querySelector(".page");
 for(const [fx,y,r,col] of spots){
  const size=r*6,cv=document.createElement("canvas"),c=cv.getContext("2d");cv.width=cv.height=size;cv.className="ink";
  cv.style.cssText=`left:calc(${fx*100}% - ${size/2}px);top:${y-size/2}px;animation-duration:${8+Math.random()*4}s;animation-delay:${-Math.random()*8}s`;
  page.prepend(cv);c.translate(size/2,size/2);c.fillStyle=col;
  const base=deform([...Array(10)].map((_,i)=>[Math.cos(i*.628)*r,Math.sin(i*.628)*r]),2,.4),at=k=>base.map(([a,b])=>[a*k,b*k]);
  let n=0;(function step(){do{c.globalAlpha=.035;path(c,deform(at(.3+.7*Math.sqrt(n/30)),4,.38));c.fill();n++}while(REDUCE&&n<31);
   if(n<31)return requestAnimationFrame(step);
   c.globalAlpha=.4;for(let i=0;i<28;i++){c.beginPath();c.arc(G()*r*2,G()*r*2,Math.random()*1.8+.4,0,7);c.fill()}
   c.globalAlpha=.8;c.strokeStyle="#c6a15b";c.lineWidth=.9;path(c,deform(at(1),4,.25));c.setLineDash([r*1.6,r*9]);c.stroke()})();
 }
}
