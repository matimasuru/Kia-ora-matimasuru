const C=CONTENT,$=id=>document.getElementById(id),pick=a=>a[Math.random()*a.length|0],wait=ms=>new Promise(r=>setTimeout(r,ms));
const anim=(el,k,d,o={})=>el.animate(k,{duration:d,fill:"forwards",easing:"ease-in-out",...o}).finished;
// おみくじ
$("draw").onclick=async()=>{const t=$("tube"),s=$("stick"),n=1+(Math.random()*50|0),kan="〇一二三四五六七八九";
 const no=(n>9?(n>19?kan[n/10|0]:"")+"十":"")+(n%10?kan[n%10]:"");
 $("draw").disabled=true;$("out").innerHTML="";t.getAnimations().concat(s.getAnimations()).forEach(a=>a.cancel());$("num").innerHTML=[...no].map((c,i)=>`<tspan x="100" y="${92+i*14}">${c}</tspan>`).join("");
 await anim(t,[0,-18,16,-20,18,-14,0].map((r,i)=>({transform:`translateY(${i%2?-14:0}px) rotate(${r}deg)`})),1300);
 await anim(t,[{transform:"rotate(0)"},{transform:"rotate(-7deg)"},{transform:"rotate(0)"}],400);
 await anim(s,[{transform:"translateY(0)"},{transform:"translateY(-90px)"}],500,{easing:"cubic-bezier(.3,1.6,.5,1)"});
 await wait(700);
 const r=Math.random()*C.fortunes.length|0,[f,m]=C.fortunes[r],i=f.indexOf(" ");
 $("out").innerHTML=`<div id="slip"><div class="ja">第${no}番</div><div class="big" lang="ja">${f.slice(0,i)}</div><b>${f.slice(i+1)}</b><br><small>${m}</small><dl><dt>Food</dt><dd>${["Sushi","Sukiyaki","Onigiri","Matcha","Ramen"][r%5]}</dd><dt>Word</dt><dd>${C.words[r%C.words.length][0]}</dd><dt>Topic</dt><dd>${C.likes[r%C.likes.length].title}</dd></dl></div>`;
 $("slip").insertAdjacentHTML("beforeend",'<span class="stamp" lang="ja">開運</span>');
 $("slip").scrollIntoView({behavior:"smooth",block:"nearest"});
 if(f.startsWith("大吉"))window.confetti?.({particleCount:150,spread:100,colors:["#b7372c","#c6a15b","#fff0c0"],disableForReducedMotion:true});
 $("draw").disabled=false;$("draw").textContent="Draw again"};
// だるま落とし
const levels=[[50,1100],[30,750],[16,480]];let level=0,left=4,busy=false,over=false,pos=0;
function draw(dir=-1,win){const top=262-38*(left-1);
 $("game").innerHTML=defs+'<ellipse cx="160" cy="312" rx="96" ry="10" fill="#0001"/>'+[...Array(left)].map((_,k)=>disc(262-38*k,k+4-left)).join("")+daruma(left?top-52:258,win)+(win?"":mallet(dir))}
function reset(){left=4;busy=over=false;draw();$("msg").textContent="";const w=levels[level][0];$("zone").style.cssText=`left:${50-w/2}%;width:${w}%`;document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.l===level))}
function boom(dir,good){const s=document.createElementNS("http://www.w3.org/2000/svg","g");
 s.innerHTML=[0,45,90,135,180,225,270,315].map(a=>`<path d="M22 0h20" transform="rotate(${a})" stroke="#c6a15b" stroke-width="4" stroke-linecap="round"/>`).join("")+`<text y="-48" text-anchor="middle" font-size="28" font-weight="700" fill="#b7372c">${good?"ドン！":"あっ！"}</text>`;
 const w=document.createElementNS(s.namespaceURI,"g");w.setAttribute("transform",`translate(${160-dir*66} 281)`);w.append(s);$("game").append(w);
 s.animate([{transform:"scale(.3)",opacity:1},{transform:"scale(1.2)",opacity:0}],{duration:600,fill:"forwards"}).finished.then(()=>w.remove());
 $("gwrap").animate([0,-8,7,-4,0].map(x=>({transform:`translateX(${x*dir}px)`})),280)}
async function hit(dir){if(busy||over)return;busy=true;const good=Math.abs(pos-50)<=levels[level][0]/2;draw(dir);
 const g=$("game"),m=$("mallet").firstChild;
 await anim(m,[{transform:`translateX(${-dir*40}px)`},{transform:`translateX(${dir*26}px)`}],140,{easing:"ease-in"});
 if(!g.contains(m))return;
 boom(dir,good);
 if(good){const all=g.querySelectorAll(".disc"),b=all[0];
  await anim(b,[{transform:"none"},{transform:`translate(${dir*300}px,-30px) rotate(${dir*25}deg)`,opacity:0}],320,{easing:"ease-out"});
  if(!g.contains(m))return;left--;over=!left;draw(dir,over);
  g.querySelectorAll(".disc,#daruma").forEach(e=>e.animate([{transform:"translateY(-38px)"},{transform:"translateY(0)"},{transform:"translateY(-6px)"},{transform:"translateY(0)"}],{duration:380,easing:"ease-in"}));
  $("msg").textContent=left?`Nice! ${left} to go.`:"すごい！ You win, so Daruma gets his second eye.";if(over){$("daruma").animate([0,-50,0,-24,0].map(y=>({transform:`translateY(${y}px)`})),900)}if(over)window.confetti?.({particleCount:120,spread:80,disableForReducedMotion:true})}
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
addEventListener("load",()=>{const h=document.querySelector(".page").clientHeight;paint("",[[1,40,66,"#ee7ba6"],[0,600,52,"#6f8fe0"],[1,1150,60,"#55b59a"],[0,h-40,70,"#e4ae38"]])});
