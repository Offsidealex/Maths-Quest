async function passage(){
 if(busy||trip)return;
 trip=true;map.inert=true;
 const gate=$('gate'),c=$('film').getContext('2d'),skip=$('jump'),garden=level===9;
 const last=new Image(),entry=new Image();
 last.src=garden?'atelier5.webp':'neuf/atelier5.webp';entry.src=dir+'/carte.webp';
 let raf,ended=false;
 function finish(){
  ended=true;cancelAnimationFrame(raf);trip=false;gate.hidden=true;map.inert=false;
  go.focus({preventScroll:true})
 }
 skip.onclick=finish;
 try{await Promise.all([last.decode(),entry.decode()])}catch{return finish()}
 if(ended)return;
 gate.hidden=false;map.inert=true;skip.focus({preventScroll:true});
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=performance.now(),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const flakes=Array.from({length:155},()=>[Math.random()*1672,Math.random()*941,1+Math.random()*4]);
 const x=garden?500:604,y=garden?386:409;
 function draw(now){
  const t=(now-start)/1000;
  if(reduce||t>=6)return finish();
  const p=ease(t/3.5),z=1+.38*p;
  c.save();c.translate((836-x)*p+x,405);c.scale(z,z);c.translate(-x,-405);
  c.drawImage(last,0,0,1672,941);
  const a=ease((t-1.6)/2),radius=110*a+ease((t-3.5)/2.45)*960;
  if(radius>1){
   c.save();c.beginPath();c.arc(x,y-100,radius,0,Math.PI*2);c.clip();
   const w=1672/z;
   c.drawImage(entry,x-w/2,405-405/z,w,941/z);
   c.restore();
   c.save();c.translate(x,y-100);c.rotate(t*1.35);
   c.strokeStyle=garden?'#ffd4eb':'#ffc343';c.shadowColor='#fffac1';c.shadowBlur=18;c.lineWidth=7;
   c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke();
   if(!garden){for(let i=0;i<32;i++){c.rotate(Math.PI/16);c.fillStyle='#ffcb53';c.fillRect(-6,radius,12,16)}}
   c.restore()
  }
  c.globalAlpha=1-ease((t-3.15)/.6);
  Marche.sprite(c,6,Math.floor(p*34)%4,x,y+(860-y)*(1-p),124-60*p,202-98*p);
  c.restore();
  c.save();c.globalAlpha=.88*(1-ease((t-4.2)/1.5));
  for(const [u,v,r] of flakes){
   c.save();c.translate(u+Math.sin(t+v)*45,(v+t*r*31)%941);c.rotate(t*1.8+v);
   c.fillStyle=garden?(t<1.6?'#edfbff':v%2>1?'#ff9fc4':'#fff4fa'):'#ffde72';
   c.beginPath();c.ellipse(0,0,r*1.75,r*.8,0,0,Math.PI*2);c.fill();c.restore()
  }
  c.restore();raf=requestAnimationFrame(draw)
 }
 raf=requestAnimationFrame(draw)
}
