!function(){var d=document,h=d.documentElement,m=d.querySelector("main");if(!m||!window.IntersectionObserver||matchMedia("(prefers-reduced-motion:reduce)").matches)return;var vh=innerHeight||800,L=[],S=[],rm={rootMargin:"0px 0px -12%"};
function mk(e,n){if(e.querySelector("h1,[data-reveal]")||e.closest("header,nav,footer,[data-reveal]")||e.getBoundingClientRect().top<vh*.9)return;e.dataset.reveal="";n&&(e.style.transitionDelay=n*70+"ms");L.push(e)}
function ea(a,f){[].forEach.call(a,f)}
h.className+=" js";
ea(m.querySelectorAll(".grid"),function(g){var c=[].filter.call(g.children,function(x){return x.matches("a,article,div")});c.length>1&&c.forEach(function(x,j){mk(x,Math.min(j,5))})});
ea(m.querySelectorAll("section,.grid,.google-reviews-badge"),function(e){mk(e)});
var io=new IntersectionObserver(function(a){ea(a,function(en){if(!en.isIntersecting)return;var e=en.target;io.unobserve(e);e.dataset.countup!=null&&num(e);e.classList.add("is-visible");setTimeout(function(){delete e.dataset.reveal;e.style.transitionDelay=""},1e3)})},rm);
ea(L,function(e){io.observe(e)});
ea(d.querySelectorAll("[data-countup]"),function(e){io.observe(e)});
var b=m.querySelector(".google-reviews-badge");if(!b)return;
S=[].slice.call(d.querySelectorAll('[aria-label="5 estrellas"] svg'));
var box=b.querySelector(".stars");
if(box){box.innerHTML=box.textContent.replace(/./g,"<span>$&</span>");S.push.apply(S,box.children)}
ea(S,function(s,j){s.dataset.star="";s.style.transitionDelay=j*100+"ms"});
function num(e){if(!e)return;var r=e.textContent,t=parseFloat(r.replace(",",".")),c=r.indexOf(",")>0,p=r.replace(/[\d.,]/g,""),s=0;if(!t)return;function f(n){s||(s=n);var k=1-Math.pow(1-Math.min(1,(n-s)/1200),3),v=t*k;e.textContent=p+(c?v.toFixed(1).replace(".",","):Math.round(v));k<1&&requestAnimationFrame(f)}requestAnimationFrame(f)}
new IntersectionObserver(function(a,o){a[0].isIntersecting&&(o.disconnect(),ea(S,function(s){s.classList.add("on")}),num(b.querySelector(".score-number")),num(b.querySelector(".count-number")))},rm).observe(b)}();
