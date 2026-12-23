// 水彩を描く
const G=()=>Math.random()+Math.random()+Math.random()-1.5;
function deform(p,d,v){if(!d)return p;const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);o.push(a,[(a[0]+b[0])/2+G()*l*v,(a[1]+b[1])/2+G()*l*v])});return deform(o,d-1,v)}
function path(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()}
function paint(cls,spots){
 const page=document.querySelector(".page"),cv=document.createElement("canvas");cv.className=cls;cv.width=page.clientWidth;cv.height=page.scrollHeight;page.prepend(cv);
 const c=cv.getContext("2d");
 for(const [fx,y,r,col] of spots){const x=fx*cv.width;
  const base=deform([...Array(10)].map((_,i)=>[x+Math.cos(i*.628)*r,y+Math.sin(i*.628)*r]),2,.4);
  c.fillStyle=col;c.globalAlpha=.035;for(let i=0;i<30;i++){path(c,deform(base,4,.38));c.fill()}
  c.globalAlpha=.4;for(let i=0;i<28;i++){c.beginPath();c.arc(x+G()*r*2,y+G()*r*2,Math.random()*1.8+.4,0,7);c.fill()}
  c.globalAlpha=.8;c.strokeStyle="#c6a15b";c.lineWidth=.9;path(c,deform(base,4,.25));c.setLineDash([r*1.6,r*9]);c.stroke();c.setLineDash([])}
 return cv}
