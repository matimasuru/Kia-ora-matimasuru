// 演出: ページ切り替え / 挨拶の文字 / スクロール表示
const go=h=>window.PREVIEW?parent.postMessage(h,"*"):location.href=h;
document.addEventListener("click",e=>{const a=e.target.closest("a[href$='.html']");if(!a)return;e.preventDefault();const h=a.getAttribute("href");if(REDUCE)return go(h);
 const w=document.createElement("div");w.className="wipe";w.style.cssText=`--x:${e.clientX}px;--y:${e.clientY}px`;document.body.append(w);setTimeout(()=>go(h),600)});
addEventListener("pageshow",()=>document.querySelectorAll(".wipe").forEach(w=>w.remove()));
const hello=document.getElementById("hello");
if(hello){let i=0;hello.innerHTML=hello.textContent.split(" ").map(w=>`<span class="w">${[...w].map(c=>`<span class="ch" style="animation-delay:${300+i++*100}ms">${c}</span>`).join("")}</span>`).join(" ")}
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");seen.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll("h2,.row,.word,#town,#rec,#touch,.cta,.card,main p").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=i%4*90+"ms";seen.observe(el)});
