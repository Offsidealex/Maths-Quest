const oldView=new Image(),gateView=new Image();
oldView.src='../niveau6/art2.webp';gateView.src='huit/atelier6.webp';
async function passage(){
 if(busy||trip)return;
 trip=true;
 const gate=$('gate'),c=$('film').getContext('2d'),skip=$('jump');
 let raf,ended=false;
 function finish(){
  ended=true;cancelAnimationFrame(raf);trip=false;gate.hidden=true;
  go.focus({preventScroll:true})
 }
 skip.onclick=finish;
 try{await Promise.all([oldView.decode(),gateView.decode()])}catch{return finish()}
 if(ended)return;
 gate.hidden=false;skip.focus({preventScroll:true});
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=performance.now(),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const flakes=Array.from({length:165},()=>[Math.random()*1672,Math.random()*941,1+Math.random()*3]);
 function draw(now){
  const t=(now-start)/1000;
  if(reduce){c.drawImage(gateView,0,0,1672,941);if(t>1.3)return finish();raf=requestAnimationFrame(draw);return}
  if(t>7.5)return finish();
  const zoom=ease(t/3.2);
  if(t<3.25){
   c.save();c.scale(1+zoom*1.95,1+zoom*1.95);c.translate(-zoom*340,-zoom*33);
   c.drawImage(oldView,0,0,1672,941);
   const p=ease(t/2.65);
   Marche.sprite(c,6,Math.floor(p*10)%4,664-46*p,228-49*p,39,63);
   c.restore()
  }
  if(t>2.25){
   const f=ease((t-2.25)/1),p=ease((t-3.1)/3.35);
   c.save();c.globalAlpha=f;c.drawImage(gateView,0,0,1672,941);
   c.globalAlpha=f*(1-ease((t-6)/.6));
   Marche.sprite(c,6,Math.floor(p*25)%4,836,893-275*p-Math.abs(Math.sin(p*25*Math.PI))*3,149-p*51,240-p*82);
   c.globalAlpha=f*.86;c.fillStyle='#edfbff';
   for(const [x,y,r] of flakes){
    c.beginPath();c.arc(x+Math.sin(t+x)*26,(y+t*r*31)%941,r,0,Math.PI*2);c.fill()
   }
   c.restore()
  }
  const flash=Math.max(1-Math.abs(t-2.78)/.6,ease((t-6.15)/.63));
  if(flash>0){c.save();c.globalAlpha=flash;c.fillStyle='#dcfaff';c.fillRect(0,0,1672,941);c.restore()}
  if(t>6.78){gate.style.opacity=1-ease((t-6.78)/.72)}
  raf=requestAnimationFrame(draw)
 }
 gate.style.opacity=1;raf=requestAnimationFrame(draw)
}
