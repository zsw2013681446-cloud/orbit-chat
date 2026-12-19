(() => {
'use strict';
const web = location.hostname==='chatgpt.com', launch=location.hash==='#launch';
const canvas=document.createElement('canvas'), c=canvas.getContext('2d');
canvas.setAttribute('aria-hidden','true');
canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:'+(web?'-1':'0');
const layer=document.createElement('canvas'), g=layer.getContext('2d');
let W,H,raf,resizeTimer;
const tau=2*Math.PI;
function art(){
 let seed=872;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const S=H/1000, w=W/S;
 g.setTransform(S,0,0,S,0,0);
 const fill=(grad,colors)=>{colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));g.fillStyle=grad;g.fillRect(0,0,w,1000)};
 const glow=(x,y,r,a,b)=>fill(g.createRadialGradient(x,y,0,x,y,r),[a,b,'#00000000']);
 fill(g.createLinearGradient(0,0,0,920),['#030712','#08152b','#123968','#528ac0','#ffd1a3','#091834']);
 const x=w*(w<950?.66:.735),y=441,R=Math.min(312,w*.39);
 glow(x,y,730,'#66deff','#0073ff88');
 for(let i=0;i<3100;i++){
  const a=rand()*w,b=rand()*725,r=rand()**6*1.45+.22;
  g.fillStyle='rgba(205,236,255,'+(rand()*.8+.12)+')';
  g.beginPath();g.arc(a,b,r,0,tau);g.fill();
  if(r>1.55){g.fillRect(a-.35,b-5,.7,10);g.fillRect(a-4,b-.35,8,.7)}
 }
 glow(x,y,R*1.55,'#faffff','#78dfffcc');
 g.save();g.translate(x,y);g.rotate(-.30);
 function rings(front){
  for(let i=0;i<200;i++){
   let r=R*(1.16+rand()**2*1.08);
   g.strokeStyle=i%9?'#98d6ff22':'#ffe6c388';g.lineWidth=rand()*1.35;
   g.beginPath();g.ellipse(0,0,r,r*.154,0,front?0:Math.PI,front?Math.PI:tau);g.stroke();
  }
  g.strokeStyle='#e5faffaa';g.lineWidth=.9;g.beginPath();g.ellipse(0,0,R*2.45,R*.39,0,front?0:Math.PI,front?Math.PI:tau);g.stroke()
 }
 rings(false);
 g.beginPath();g.arc(0,0,R,0,tau);g.shadowColor='#95eaff';g.shadowBlur=32*S;
 g.fillStyle='#ddffff';g.fill();g.shadowBlur=0;
 let planet=g.createRadialGradient(30,42,0,24,32,R+43);
 ['#030715','#060f22','#091732','#102953','#2669a1','#b8fbff'].forEach((v,i)=>planet.addColorStop([0,.55,.82,.928,.98,1][i],v));
 g.beginPath();g.arc(1,2,R-2,0,tau);g.fillStyle=planet;g.fill();
 rings(true);g.restore();
 glow(x-R*.73,y-R*.68,135,'#fff','#75dfff42');
 for(let j=0;j<6;j++){
  let h=0;
  g.beginPath();g.moveTo(0,1000);
  for(let i=0;i<=w+2;i+=1.5){
   h=h*.95+(rand()-.5)*8;
   let z=738+j*49+Math.sin(i/139+j*2)*37+Math.cos(i/53+j)*12+Math.sin(i/17)*5+h-90*Math.abs(i/w-.55);
   g.lineTo(i,z)
  }
  g.lineTo(w,1000);g.closePath();g.fillStyle=['#516187','#31486a','#203755','#122440','#09172b','#040c19'][j];g.fill();
 }
 if(web)fill(g.createLinearGradient(0,0,w,0),['#03091594','#030915ed','#030915e8','#030915db','#03091582']);
}
function draw(t){
 const u=Math.min(1,t/2100),f=1-(1-u)**4;
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#030812';c.fillRect(0,0,W,H);
 c.save();c.translate(.73*W,.44*H);c.scale(1.55-.55*f,1.55-.55*f);c.globalAlpha=f;c.drawImage(layer,-.73*W,-.44*H);c.restore();
 if(web&&u===1)return;
 const k=Math.min(W/1260,H/800);
 c.setTransform(k,0,0,k,W*.083,H*(W<H?.66:.425));
 c.globalAlpha=Math.min(1,t/700);
 c.fillStyle='#92ddff';c.font='bold 15px monospace';c.fillText('O R B I T    /    0 1',0,-60);
 c.fillStyle='#f1f8ff';c.font='600 100px Arial';c.fillText('BLUESHIFT',-5,39);
 c.fillStyle='#c2ddff';c.font='22px "Microsoft YaHei", sans-serif';c.fillText('蓝  移     /     轨 道 之 外',2,96);
 c.fillStyle='#ffffff38';c.fillRect(2,148,338,2);c.fillStyle='#83eaff';c.fillRect(2,148,338*u,2);
 c.fillStyle='#ffb674';c.fillRect(338*u,144,5,10);
 c.globalAlpha=1;
}
function play(){
 cancelAnimationFrame(raf);
 const start=performance.now(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function tick(now){const t=reduce?2100:now-start;draw(t);if(t<2100)raf=requestAnimationFrame(tick);else if(launch)setTimeout(()=>window.close(),450)}
 raf=requestAnimationFrame(tick)
}
function mount(){
 const host=web?document.querySelector('main'):document.body;
 if(!host||canvas.parentNode===host)return;
 host.prepend(canvas);
 const ratio=Math.min(devicePixelRatio,2,3840/innerWidth);
 W=canvas.width=layer.width=Math.round(innerWidth*ratio);
 H=canvas.height=layer.height=Math.round(innerHeight*ratio);
 art();play();
}
if(!web){
 const nav=document.querySelector('nav');nav.style.zIndex=1;if(launch)nav.remove();
 else{
 document.querySelector('#play').onclick=play;
 document.querySelector('#save').onclick=()=>{const a=document.createElement('a');a.download='Orbit.png';a.href=layer.toDataURL();a.click()};
 }
}else new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});
mount();
addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{canvas.remove();mount()},180)});
})();
