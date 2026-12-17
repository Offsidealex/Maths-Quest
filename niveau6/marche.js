// Les positions sont exprimées dans le repère du décor, 1672 × 941.
const Marche=(()=>{
 const vitesse=148,rampe=0.36;
 const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
 const images=Array.from({length:32},(_,i)=>{
   const im=new Image();
   im.src='../assets/marche-'+String(i).padStart(2,'0')+'.png';
   return im;
 });
 const ready=Promise.all(images.map(im=>im.decode()));
 const orientation=[0,1,2,3,4,7,6,5];
 function sprite(ctx,dir,pas,x,y,w,h){
   // La quatrième pose de la planche originale regarde du côté opposé.
   const flip=pas===3;
   ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
   ctx.drawImage(images[pas*8+orientation[dir]],-w/2,-h,w,h);ctx.restore()
 }
 // Raccord quadratique aux virages, sans déplacer les points d'arrêt.
 function courbe(points){
   const out=[points[0]];
   for(let i=1;i<points.length-1;i++){
     const a=points[i-1],b=points[i],c=points[i+1];
     const rayon=Math.min(23,distance(a,b)*.44,distance(b,c)*.44);
     const vers=p=>b.map((v,k)=>v+(p[k]-v)*rayon/distance(b,p));
     const l=vers(a),r=vers(c);
     for(let j=0;j<=10;j++){
       const t=j/10;
       out.push(b.map((v,k)=>l[k]*(1-t)**2+v*2*t*(1-t)+r[k]*t*t));
     }
   }
   out.push(points.at(-1));return out
 }
 function trajet(p){
   let d=[0];
   for(let i=1;i<p.length;i++)d.push(d[i-1]+distance(p[i-1],p[i]));
   const longueur=d.at(-1),duree=longueur/vitesse+rampe;
   function position(s){
     if(s<=0)return p[0];if(s>=longueur)return p.at(-1);
     let i=1;while(d[i]<s)i++;
     return p[i].map((x,k)=>p[i-1][k]+(x-p[i-1][k])*(s-d[i-1])/(d[i]-d[i-1]))
   }
   function avance(t){
     if(t<=0)return 0;if(t>=duree)return longueur;
     if(t<rampe)return vitesse*t*t/(2*rampe);
     if(t>duree-rampe)return longueur-vitesse*(duree-t)**2/(2*rampe);
     return vitesse*(t-rampe/2)
   }
   return {longueur,duree,position,avance}
 }
 function transform([x,y]){
   const h=941*(11-(850-y)*.005)/100;
   return 'translate3d('+x/16.72+'cqw,'+y/16.72+'cqw,0) translate(-50%,-95%) scale('+h/117+')'
 }
 function pose(el,p,idle){
   el.style.transform=transform(p);
   const ctx=el.getContext('2d');ctx.clearRect(0,0,72,117);ctx.drawImage(idle,0,0,72,117)
 }
 async function suivre(el,points){
   const {position,avance,duree}=trajet(points);
   const frames=[],n=Math.ceil(duree*45);
   for(let k=0;k<=n;k++)frames.push({transform:transform(position(avance(k*duree/n)))});
   const anim=el.animate(frames,{duration:duree*1000,easing:'linear',fill:'forwards'});
   let last=-1,dir=null,raf;
   const ctx=el.getContext('2d');
   function dessine(){
     const s=avance(anim.currentTime/1000);
     const a=position(s-16),b=position(s+16);
     const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*4/Math.PI;
     if(dir===null||Math.abs((angle-dir+12)%8-4)>.63)dir=(Math.round(angle)+8)%8;
     const pas=(Math.floor(s/22)+1)%4;
     if(last!==4*dir+pas){
       ctx.clearRect(0,0,72,117);sprite(ctx,dir,pas,36,117,72,117);last=4*dir+pas;
     }
     raf=requestAnimationFrame(dessine)
   }
   dessine();
   await anim.finished;cancelAnimationFrame(raf);
   el.style.transform=frames.at(-1).transform;anim.cancel()
 }
 return {ready,courbe,trajet,pose,suivre,sprite}
})();
