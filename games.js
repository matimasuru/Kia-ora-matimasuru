const C=CONTENT,$=id=>document.getElementById(id),pick=a=>a[Math.random()*a.length|0],wait=ms=>new Promise(r=>setTimeout(r,ms));
const anim=(el,k,d,o={})=>el.animate(k,{duration:d,fill:"forwards",easing:"ease-in-out",...o}).finished;
// おみくじ
$("draw").onclick=async()=>{const t=$("tube"),s=$("stick"),n=1+(Math.random()*50|0),kan="〇一二三四五六七八九";
 const no=(n>9?(n>19?kan[n/10|0]:"")+"十":"")+(n%10?kan[n%10]:"");
 $("draw").disabled=true;$("out").innerHTML="";t.getAnimations().concat(s.getAnimations(),$("label").getAnimations()).forEach(a=>a.cancel());$("num").textContent=n;
 await anim(t,[0,-18,16,-20,18,-14,0].map((r,i)=>({transform:`translateY(${i%2?-14:0}px) rotate(${r}deg)`})),1300);
 const flip=[{transform:"rotate(0)"},{transform:"rotate(180deg)"}];anim($("label"),flip,600);await anim(t,flip,600);
 await anim(s,[{transform:"translateY(0)"},{transform:"translateY(-85px)"}],500,{easing:"cubic-bezier(.3,1.6,.5,1)"});
 await wait(700);
 const [f,m]=pick(C.fortunes),i=f.indexOf(" ");
 $("out").innerHTML=`<div id="slip"><div class="ja">第${no}番</div><div class="big" lang="ja">${f.slice(0,i)}</div><b>${f.slice(i+1)}</b><br><small>${m}</small><dl><dt>Food</dt><dd>${pick(["Sushi","Sukiyaki","Ramen","Onigiri"])}</dd><dt>Word</dt><dd>${pick(C.words)[0]}</dd><dt>Topic</dt><dd>${pick(C.likes).title}</dd></dl></div>`;
 $("draw").disabled=false;$("draw").textContent="Draw again"};
// だるま落とし
const colors=[["#8e2b22","#d9534a"],["#a8781a","#efc34a"],["#2f6b55","#62ab8b"],["#2c4a80","#5b7fc4"]];
const defs=`<defs>${colors.map(([d,l],i)=>`<linearGradient id="g${i}"><stop stop-color="${d}"/><stop offset=".35" stop-color="${l}"/><stop offset="1" stop-color="${d}"/></linearGradient>`).join("")}<radialGradient id="red" cx=".35" cy=".3"><stop stop-color="#e8584a"/><stop offset="1" stop-color="#8f1d17"/></radialGradient></defs>`;
const disc=(y,i)=>`<g class="disc"><path d="M95 ${y}v38a65 12 0 0 0 130 0v-38z" fill="url(#g${i})"/><ellipse cx="160" cy="${y}" rx="65" ry="12" fill="${colors[i][1]}" stroke="#fff6" /><ellipse cx="160" cy="${y}" rx="38" ry="7" fill="none" stroke="#0002"/><ellipse cx="160" cy="${y}" rx="16" ry="3" fill="none" stroke="#0002"/></g>`;
const daruma=(y,win)=>`<g transform="translate(160 ${y})"><g id="daruma"><path d="M-48 5C-52-40-30-56 0-56S52-40 48 5C58 40 36 54 0 54S-58 40-48 5Z" fill="url(#red)"/><path d="M-33-18C-34-46-10-44 0-36C10-44 34-46 33-18C32 6 14 12 0 12S-32 6-33-18Z" fill="#f8e9d2" stroke="#c6a15b" stroke-width="2"/>
<path d="M-28-24q4-16 24-6q-12-2-24 6M28-24q-4-16-24-6q12-2 24 6" stroke="#1d1715" stroke-width="3" fill="#1d1715"/><circle cx="-13" cy="-16" r="8" fill="#fff" stroke="#1d1715"/><circle cx="13" cy="-16" r="8" fill="#fff" stroke="#1d1715"/><circle cx="-13" cy="-16" r="4.5"/>${win?'<circle cx="13" cy="-16" r="4.5"/>':""}
<path d="M-4-5q-8 12-24 6q14 0 18-10M4-5q8 12 24 6q-14 0-18-10" fill="#1d1715"/><path d="M-6 4q6 4 12 0" stroke="#8f1d17" stroke-width="3" fill="none"/>
<text y="40" font-size="24" font-weight="700" fill="#efc968" text-anchor="middle">福</text><path d="M-40 6q-2 26 16 38M40 6q2 26-16 38" stroke="#efc968" stroke-width="3" fill="none"/></g></g>`;
const mallet=d=>`<g id="mallet" transform="translate(${160-d*112} 281)"><g><rect x="${d>0?-80:18}" y="-5" width="62" height="10" rx="5" fill="#b98550"/><rect x="-22" y="-20" width="44" height="40" rx="7" fill="#d3a268" stroke="#7a4a24" stroke-width="2"/><path d="M-12-20v40M12-20v40" stroke="#7a4a24" opacity=".5"/></g></g>`;
const levels=[[50,1100],[30,750],[16,480]];let level=0,left=4,busy=false,over=false,pos=0;
function draw(dir=-1,win){const top=262-38*(left-1);
 $("game").innerHTML=defs+'<ellipse cx="160" cy="312" rx="96" ry="10" fill="#0001"/>'+[...Array(left)].map((_,k)=>disc(262-38*k,k+4-left)).reverse().join("")+daruma(left?top-52:258,win)+(win?"":mallet(dir))}
function reset(){left=4;busy=over=false;draw();$("msg").textContent="";const w=levels[level][0];$("zone").style.cssText=`left:${50-w/2}%;width:${w}%`;document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.l===level))}
async function hit(dir){if(busy||over)return;busy=true;const good=Math.abs(pos-50)<=levels[level][0]/2;draw(dir);
 const g=$("game"),m=$("mallet").firstChild;
 await anim(m,[{transform:`translateX(${-dir*40}px)`},{transform:`translateX(${dir*26}px)`}],140,{easing:"ease-in"});
 if(!g.contains(m))return;
 if(good){const all=g.querySelectorAll(".disc"),b=all[all.length-1];
  await anim(b,[{transform:"none"},{transform:`translate(${dir*280}px,24px)`,opacity:0}],320,{easing:"ease-out"});
  if(!g.contains(m))return;left--;over=!left;draw(dir,over);
  g.querySelectorAll(".disc,#daruma").forEach(e=>e.animate([{transform:"translateY(-38px)"},{transform:"translateY(0)"},{transform:"translateY(-6px)"},{transform:"translateY(0)"}],{duration:380,easing:"ease-in"}));
  $("msg").textContent=left?`Nice! ${left} to go.`:"すごい！ You win, so Daruma gets his second eye.";if(over)window.confetti?.({particleCount:120,spread:80,disableForReducedMotion:true})}
 else{over=true;$("msg").textContent="Oh no! Daruma fell. Try again.";
  await anim($("daruma"),[{transform:"none"},{transform:`translate(${dir*60}px,10px) rotate(${dir*50}deg)`},{transform:`translate(${dir*120}px,${38*left+10}px) rotate(${dir*110}deg)`}],700,{easing:"ease-in"})}
 busy=false}
let x=null;const g=$("game");
g.onpointerdown=e=>{x=e.clientX;g.setPointerCapture(e.pointerId)};
g.onpointermove=e=>{if(x!==null&&Math.abs(e.clientX-x)>30){hit(Math.sign(e.clientX-x));x=null}};
g.onpointerup=g.onpointercancel=()=>x=null;
g.onkeydown=e=>{if(e.key==="Enter")hit(-1)};
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{level=+b.dataset.l;reset()});$("again").onclick=reset;reset();
(function tick(n){pos=50+48*Math.sin((n||0)/levels[level][1]*2);$("mark").style.left=pos+"%";requestAnimationFrame(tick)})();
// 今日の漢字
const now=new Date(),[k,r,mean]=C.kanji[Math.floor((now-now.getTimezoneOffset()*6e4)/864e5)%C.kanji.length];
$("kanji").textContent=k;$("mean").textContent=r+" : "+mean;
addEventListener("load",()=>{const h=document.querySelector(".page").scrollHeight;paint("",[[1,40,66,"#ee7ba6"],[0,600,52,"#6f8fe0"],[1,1150,60,"#55b59a"],[0,h-40,70,"#e4ae38"]])});
