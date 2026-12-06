const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const layers=[...document.querySelectorAll('.layer')],bar=document.querySelector('#bar');let busy=false;
function paint(){const vh=innerHeight;for(const el of layers){const r=el.parentElement.getBoundingClientRect(),s=+(el.dataset.speed||.2),y=(r.top+r.height/2-vh/2)*s;el.style.transform=`translate3d(0,${-y}px,0)`;}const max=document.documentElement.scrollHeight-vh;bar.style.width=(max?scrollY/max*100:0)+'%';busy=false;}
function schedule(){if(!busy){requestAnimationFrame(paint);busy=true;}}
if(!reduce){addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);paint();}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.15});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:reduce?'auto':'smooth'});}}));
