const slides=[...document.querySelectorAll('.slide')],N=slides.length;
let cur=-1,busy=false;const $=s=>document.querySelector(s),root=document.documentElement;
const pad=n=>String(n).padStart(2,'0');
const store=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const dotsWrap=$('#dots');
slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.title=`${i+1}. ${s.dataset.title}`;b.setAttribute('aria-label',`ไปสไลด์ ${i+1}: ${s.dataset.title}`);b.onclick=()=>goTo(i);dotsWrap.append(b)});
const dots=[...dotsWrap.children];$('#tot').textContent=pad(N);
/* stagger index for entrance animation */
const ANIM='header,.lead,li,.stat,.card,.side>*,.logos img,.client-grid img,.box,h1,.eyebrow,.sub,.meta,.btn,.logo-big,.tag';
slides.forEach(s=>s.querySelectorAll(ANIM).forEach((el,i)=>el.style.setProperty('--i',Math.min(i,14))));
function goTo(i,upd=true){i=Math.max(0,Math.min(N-1,i));if(i===cur)return;
 cur=i;
 slides.forEach((s,k)=>{s.classList.toggle('active',k===i);s.classList.toggle('past',k<i)});
 dots.forEach((d,k)=>d.classList.toggle('on',k===i));
 $('#cur').textContent=pad(i+1);$('#progress i').style.width=((i+1)/N*100)+'%';
 $('#prev').disabled=i===0;$('#next').disabled=i===N-1;$('#hint').classList.toggle('hide',i!==0);
 slides[i].scrollTop=0;
 if(upd)try{history.replaceState(null,'','#'+(i+1))}catch(e){}
 slides[i].querySelectorAll('[data-count]').forEach(countUp);
 document.querySelectorAll('.slide video').forEach(v=>{if(slides[i].contains(v)){v.currentTime=0.1;v.play().catch(()=>{})}else v.pause()});
 busy=true;setTimeout(()=>busy=false,650);}
function countUp(el){const to=+el.dataset.count,d=+el.dataset.dec||0,suf=el.dataset.suffix||'',t0=performance.now();
 (function f(t){const p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(d)+suf;if(p<1)requestAnimationFrame(f)})(t0)}
const next=()=>goTo(cur+1),prev=()=>goTo(cur-1);
$('#next').onclick=next;$('#prev').onclick=prev;
/* wheel: scrolls inner content first, then changes slide */
let wheelLock=false;
function edge(el,dir){if(el.scrollHeight-el.clientHeight<=4)return true;return dir>0?el.scrollTop+el.clientHeight>=el.scrollHeight-2:el.scrollTop<=1}
addEventListener('wheel',e=>{if(e.target.closest('.overlay'))return;
 if(!edge(slides[cur],e.deltaY))return;
 if(wheelLock||busy||Math.abs(e.deltaY)<12)return;
 wheelLock=true;e.deltaY>0?next():prev();setTimeout(()=>wheelLock=false,800)},{passive:true});
/* touch: swipe */
let ty=0,tx=0;addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
addEventListener('touchend',e=>{if(e.target.closest('.overlay,video'))return;const dy=ty-e.changedTouches[0].clientY,dx=tx-e.changedTouches[0].clientX;
 if(Math.abs(dy)<55&&Math.abs(dx)<60)return;
 if(Math.abs(dx)>Math.abs(dy)){dx>0?next():prev();return}
 if(!edge(slides[cur],dy))return;dy>0?next():prev()},{passive:true});
/* theme / bg pause / fullscreen / overlays */
function theme(t){root.dataset.theme=t;store('theme',t);$('#tTheme').setAttribute('aria-pressed',t==='light')}
const tg=()=>theme(root.dataset.theme==='light'?'dark':'light');
try{theme(localStorage.getItem('theme')||'dark')}catch(e){theme('dark')}
let anim=!matchMedia('(prefers-reduced-motion:reduce)').matches;
try{if(localStorage.getItem('bgpause')==='1')anim=false}catch(e){}
function setAnim(on){anim=on;root.classList.toggle('bg-paused',!on);store('bgpause',on?'0':'1');$('#tPause').setAttribute('aria-pressed',!on);if(on)draw();else cx.clearRect(0,0,cv.width,cv.height)}
const fs=()=>document.fullscreenElement?document.exitFullscreen():(root.requestFullscreen&&root.requestFullscreen());
document.addEventListener('fullscreenchange',()=>root.classList.toggle('is-full',!!document.fullscreenElement));
const ov=$('#overview'),help=$('#help'),grid=$('#ovGrid');let built=false;
function show(el,on){el.classList.toggle('open',on);el.setAttribute('aria-hidden',!on)}
function buildOv(){grid.innerHTML='';slides.forEach((s,i)=>{const c=document.createElement('button');c.type='button';c.className='ov-card';
 const th=document.createElement('div');th.className='ov-thumb';const st=document.createElement('div');st.className='ov-stage';
 const cl=s.cloneNode(true);cl.classList.add('active','ov-clone');cl.classList.remove('past');cl.setAttribute('aria-hidden','true');
 cl.querySelectorAll('video').forEach(v=>v.remove());cl.querySelectorAll('[data-count]').forEach(el=>el.textContent=el.dataset.count+(el.dataset.suffix||''));
 st.append(cl);th.append(st);const cap=document.createElement('span');cap.className='ov-cap';cap.innerHTML=`<b>${pad(i+1)}</b> ${s.dataset.title}`;
 c.append(th,cap);c.onclick=()=>{show(ov,false);setTimeout(()=>goTo(i),60)};grid.append(c)});built=true}
function scaleThumbs(){const w=innerWidth,h=innerHeight;grid.querySelectorAll('.ov-thumb').forEach(t=>{const st=t.firstChild;st.style.width=w+'px';st.style.height=h+'px';st.style.transform=`scale(${t.clientWidth/w})`});grid.style.setProperty('--ar',w/h)}
function openOv(){if(!built)buildOv();[...grid.children].forEach((c,i)=>c.classList.toggle('on',i===cur));show(ov,true);requestAnimationFrame(()=>{scaleThumbs();const on=grid.children[cur];on&&on.scrollIntoView({block:'center'})})}
addEventListener('resize',()=>{if(ov.classList.contains('open'))scaleThumbs()});
$('#tTheme').onclick=tg;$('#tPause').onclick=()=>setAnim(!anim);$('#tGrid').onclick=()=>ov.classList.contains('open')?show(ov,false):openOv();
$('#tFull').onclick=fs;$('#tHelp').onclick=()=>show(help,!help.classList.contains('open'));
$('#ovClose').onclick=()=>show(ov,false);$('#helpClose').onclick=()=>show(help,false);
help.onclick=e=>{if(e.target===help)show(help,false)};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,open=ov.classList.contains('open')||help.classList.contains('open');
 if(k==='Escape'){show(ov,false);show(help,false);return}
 if(k==='d'||k==='D')tg();else if(k==='p'||k==='P'||k==='m'||k==='M')setAnim(!anim);
 else if(k==='g'||k==='G'||k==='o'||k==='O')$('#tGrid').click();
 else if(k==='f'||k==='F')fs();else if(k==='?'||k==='h'||k==='H')$('#tHelp').click();
 else if(open)return;
 else if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].includes(k)){e.preventDefault();next()}
 else if(['ArrowLeft','ArrowUp','Backspace','PageUp'].includes(k)){e.preventDefault();prev()}
 else if(k==='Home')goTo(0);else if(k==='End')goTo(N-1);else return;
 e.preventDefault()});
$('#deck').addEventListener('click',e=>{if(e.target.closest('a,.card,video,button'))return;next()});
addEventListener('hashchange',()=>goTo((parseInt(location.hash.slice(1))||1)-1,false));
/* particles */
const cv=$('#particles'),cx=cv.getContext('2d');let pts=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;pts=Array.from({length:Math.round(innerWidth*innerHeight/22000)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
function draw(){if(!anim)return;const light=root.dataset.theme==='light';cx.clearRect(0,0,cv.width,cv.height);
 const c=light?'11,111,214':'80,170,255';
 for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>cv.width)p.vx*=-1;if(p.y<0||p.y>cv.height)p.vy*=-1;cx.fillStyle=`rgba(${c},.7)`;cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill()}
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);if(d<140){cx.strokeStyle=`rgba(${c},${.25*(1-d/140)})`;cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);cx.stroke()}}
 requestAnimationFrame(draw)}
addEventListener('resize',size);size();root.classList.toggle('bg-paused',!anim);$('#tPause').setAttribute('aria-pressed',!anim);draw();
goTo((parseInt(location.hash.slice(1))||1)-1,false);
