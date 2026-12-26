const c=document.getElementById('road'),x=c.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lean=0,t=0,on=true;
function size(){c.width=c.clientWidth;c.height=c.clientHeight;if(still)draw()}
function draw(){
  const w=c.width,h=c.height,hy=h*.55,mid=w/2+lean;
  x.clearRect(0,0,w,h);
  x.fillStyle='#ff3d9a55';x.beginPath();x.arc(mid,hy,Math.min(w,h)*.18,Math.PI,0);x.fill();
  x.strokeStyle='#35e0ff';x.lineWidth=2;
  for(const s of[-1,-.55,.55,1]){x.beginPath();x.moveTo(mid,hy);x.lineTo(w/2+s*w*.7,h);x.stroke()}
  x.fillStyle='#ffc531';
  for(let i=0;i<9;i++){const p=((i+t)%9/9)**2,y=hy+p*(h-hy),k=mid+(w/2-mid)*p;x.fillRect(k-6*p,y,12*p,40*p)}
}
function loop(){if(on){t+=.03;draw()}requestAnimationFrame(loop)}
addEventListener('resize',size);
addEventListener('pointermove',e=>lean=(e.clientX-innerWidth/2)*.2);
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);
size();if(!still)loop();
const roles=['Software developer','Data analytics learner','AI application builder','Hackathon team leader'];
let n=0;if(!still)setInterval(()=>document.getElementById('role').textContent=roles[++n%roles.length],2200);
