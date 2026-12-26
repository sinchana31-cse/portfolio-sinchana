const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const roles=['Aspiring full stack developer','Data analytics learner','AI application builder','Hackathon team leader'];
let n=0;if(!still)setInterval(()=>document.getElementById('role').textContent=roles[++n%roles.length],2200);

const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const net=$('#net'),g=net.getContext('2d');let pts=[],m={x:-999,y:-999};
function fit(){net.width=innerWidth;net.height=innerHeight;pts=Array.from({length:Math.min(420,innerWidth/3)},(_,i)=>{const band=i%2,x=Math.random();return{x,y:band?x*.7+.15+(Math.random()-.5)*.25:Math.random(),d:Math.random()*.8+.2}});if(still)dots()}
function dots(){const W=net.width,H=net.height,T=performance.now()/1000;g.clearRect(0,0,W,H);
  const cx=W*.6,cy=H*.5-Math.sin(scrollY/900)*H*.25,n=g.createRadialGradient(cx,cy,0,cx,cy,W*.55);n.addColorStop(0,'#5b2bd044');n.addColorStop(.5,'#ff3d9a14');n.addColorStop(1,'#0000');g.fillStyle=n;g.fillRect(0,0,W,H);
  pts.forEach((p,i)=>{const x=(p.x*W+T*p.d*6)%W,y=((p.y*H-scrollY*p.d*.35)%H+H)%H;g.globalAlpha=.4+.6*Math.abs(Math.sin(T*p.d+i));g.fillStyle=i%7?'#fff':'#35e0ff';g.fillRect(x,y,p.d*2.4,p.d*2.4)});g.globalAlpha=1}
function run(){dots();requestAnimationFrame(run)}
addEventListener('resize',fit);fit();if(!still)run();
addEventListener('pointermove',e=>{m={x:e.clientX,y:e.clientY};$('#glow').style.cssText=`left:${m.x}px;top:${m.y}px`});
addEventListener('scroll',()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
$$('section>*').forEach(el=>io.observe(el));
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(o=>o.classList.toggle('on',o===b));
  $$('#projects article').forEach(a=>a.hidden=b.dataset.f!=='all'&&!a.dataset.k.includes(b.dataset.f))});
const replies={help:'Commands: about, skills, projects, hire',about:'Sinchana, CSE student at MITE Moodbidri. CGPA 8.74.',skills:'Java, Python, C, SQL, web, OpenCV, TensorFlow, OCR, UiPath.',projects:'Driving skill validation, MCQ scanner, travel site, ANOVA analysis, e-commerce app, diabetes prediction, churn analytics, resume screener, gesture mouse, Angular to-do.',hire:'Email poojarysinchana108@gmail.com'};
function say(c){$('#out').textContent='> '+c+' : '+(replies[c]||'Unknown command. Try help.')}
$$('.term button').forEach(b=>b.onclick=()=>say(b.textContent));
$('#cmd').onkeydown=e=>{if(e.key==='Enter'){say(e.target.value.trim().toLowerCase());e.target.value=''}};

const img=$('.face img'),fc=$('#face'),f=fc.getContext('2d');
function assemble(){try{const S=220,H=240;fc.width=S;fc.height=H;f.drawImage(img,0,0,S,H);const d=f.getImageData(0,0,S,H).data,P=[];
  for(let y=3;y<H;y+=6)for(let x=3;x<S;x+=6){const k=(y*S+x)*4;P.push({x,y,sx:Math.random()*S,sy:Math.random()*H,c:`rgb(${d[k]},${d[k+1]},${d[k+2]})`})}
  img.style.opacity=0;const start=performance.now();
  (function step(now){const t=Math.min(1,Math.max(0,(now-start)/2600)),e=1-(1-t)**3;f.clearRect(0,0,S,H);f.strokeStyle=`rgba(53,224,255,${.6*(1-t)})`;
    P.forEach((p,i)=>{const x=p.sx+(p.x-p.sx)*e,y=p.sy+(p.y-p.sy)*e;f.fillStyle=p.c;f.fillRect(x-2,y-2,3+3*e,3+3*e);const q=P[i+1];if(t<1&&i%3==0&&q){f.beginPath();f.moveTo(x,y);f.lineTo(q.sx+(q.x-q.sx)*e,q.sy+(q.y-q.sy)*e);f.stroke()}});
    if(t<1)requestAnimationFrame(step);else{img.style.opacity=1;fc.style.opacity=0}})(start)}catch(e){img.style.opacity=1;fc.style.display='none'}}
if(!still)setTimeout(()=>img.complete?assemble():img.onload=assemble,1100);

if(!still){$$('#projects article').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.transform=`perspective(700px) rotateX(${(.5-y)*9}deg) rotateY(${(x-.5)*9}deg)`;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%')});
  c.addEventListener('pointerleave',()=>c.style.transform='')})}

{const c=$('#road'),x=c.getContext('2d');let lean=0,t=0,on=true;
function draw(){const w=c.width,h=c.height,hy=h*.55,mid=w/2+lean;x.clearRect(0,0,w,h);
  x.fillStyle='#ff3d9a40';x.beginPath();x.arc(mid,hy,Math.min(w,h)*.18,Math.PI,0);x.fill();x.strokeStyle='#35e0ff';x.lineWidth=2;
  for(const s of[-1,-.55,.55,1]){x.beginPath();x.moveTo(mid,hy);x.lineTo(w/2+s*w*.7,h);x.stroke()}
  x.fillStyle='#ffc531';for(let i=0;i<9;i++){const p=((i+t)%9/9)**2,y=hy+p*(h-hy),k=mid+(w/2-mid)*p;x.fillRect(k-6*p,y,12*p,40*p)}}
const size=()=>{c.width=c.clientWidth;c.height=c.clientHeight;draw()};
addEventListener('resize',size);size();
if(!still){addEventListener('pointermove',e=>lean=(e.clientX-innerWidth/2)*.2);new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);
(function loop(){if(on){t+=.03;draw()}requestAnimationFrame(loop)})()}}
