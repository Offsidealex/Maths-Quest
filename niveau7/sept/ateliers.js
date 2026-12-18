// Modules originaux d’Activités mentales, Offsidealex/Activites_mentales
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=0|Math.random()*(i+1);[a[i],a[j]]=[a[j],a[i]];}}
const F=(n,d)=>`<span class="fr"><span class="n">${n}</span><span class="d">${d}</span></span>`;
function generateRelatives(level){
  const rand=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;
  const signed=(min,max)=>{const n=rand(min,max);return Math.random()<.5?-n:n;};
  const fmt=n=>n<0?'('+String(n).replace('-','−')+')':String(n);
  const minus=n=>n<0?'− '+fmt(-n):'+ '+fmt(n);
  const questions=[],seen=new Set();
  let tries=0;
  while(questions.length<10 && tries++<1000){
    let html,ans,a,b,c;
    if(level==='add'){
      a=signed(1,45);b=signed(1,45);html=fmt(a)+' + '+fmt(b);ans=a+b;
    }else if(level==='mult'){
      a=signed(2,12);b=signed(2,12);html=fmt(a)+' × '+fmt(b);ans=a*b;
    }else if(level==='sub'){
      a=signed(1,50);b=signed(1,50);html=fmt(a)+' − '+fmt(b);ans=a-b;
    }else if(level==='chain'){
      a=signed(1,40);b=signed(1,30);c=signed(1,30);
      const first=Math.random()<.5,second=Math.random()<.5;
      html=fmt(a)+(first?' + ':' − ')+fmt(b)+(second?' + ':' − ')+fmt(c);
      ans=a+(first?b:-b)+(second?c:-c);
    }else{
      a=signed(2,40);b=signed(2,10);c=signed(2,10);
      const first=Math.random()<.5,second=Math.random()<.5;
      if(first){
        html=fmt(a)+(second?' + ':' − ')+fmt(b)+' × '+fmt(c);
        ans=a+(second?1:-1)*b*c;
      }else{
        html=fmt(a)+' × '+fmt(b)+(second?' + ':' − ')+fmt(c);
        ans=a*b+(second?c:-c);
      }
    }
    if(seen.has(html))continue;
    seen.add(html);questions.push({html,ans});
  }
  return questions;
}
const AM1={
  frac_nombre:{group:'Fractions',color:'#b45309',icon:'½×',title:"Fraction d'un nombre",desc:'Calculer le tiers, le quart, etc.',tags:['fractions','⏱ 15s'],time:15,ansType:'decimal',tol:0.01,smallFont:true,
    gen(){const p=[{html:'Le tiers de 18',ans:6},{html:'Le quart de 12',ans:3},{html:'Le cinquième de 35',ans:7},{html:'La moitié de 26',ans:13},{html:'Le tiers de 24',ans:8},{html:'Le quart de 20',ans:5},{html:'Les trois quarts de 20',ans:15},{html:'Les deux tiers de 15',ans:10},{html:'Le tiers de 90',ans:30},{html:'La moitié de 150',ans:75},{html:'Les trois quarts de 40',ans:30},{html:'Le cinquième de 60',ans:12},{html:'Les deux tiers de 12',ans:8},{html:'Le quart de 48',ans:12},{html:'Les trois cinquièmes de 25',ans:15},{html:'Le tiers de 33',ans:11},{html:'La moitié de 74',ans:37},{html:'Les deux tiers de 30',ans:20},{html:'Le quart de 100',ans:25},{html:'Les trois quarts de 60',ans:45}];shuffle(p);return p.slice(0,10);}},
  mult_frac:{group:'Fractions',color:'#1d4ed8',icon:'✖️',title:'Multiplication de fractions',desc:'Calculer le produit de deux fractions',tags:['fractions','⏱ 15s'],time:15,ansType:'fraction',
    gen(){const p=[{html:`${F(7,4)} × ${F(7,4)}`,ans:{n:49,d:16}},{html:`${F(9,8)} × ${F(1,8)}`,ans:{n:9,d:64}},{html:`${F(9,2)} × ${F(7,8)}`,ans:{n:63,d:16}},{html:`${F(2,9)} × ${F(8,7)}`,ans:{n:16,d:63}},{html:`${F(8,4)} × ${F(4,9)}`,ans:{n:8,d:9}},{html:`${F(6,8)} × ${F(8,6)}`,ans:{n:1,d:1}},{html:`${F(8,3)} × ${F(8,7)}`,ans:{n:64,d:21}},{html:`${F(1,2)} × ${F(7,4)}`,ans:{n:7,d:8}},{html:`${F(9,4)} × ${F(5,2)}`,ans:{n:45,d:8}},{html:`${F(3,8)} × ${F(16,3)}`,ans:{n:2,d:1}}];shuffle(p);return p.slice(0,10);}},
  aires:{group:'Mesures & conversions',color:'#be185d',icon:'□',title:'Aires de figures',desc:"Aire d'un triangle, rectangle ou disque",tags:['géométrie','⏱ 25s'],time:25,ansType:'decimal',tol:0.5,smallFont:true,note:'📐 Aire en cm² — π ≈ 3,14',
    gen(){const p=[{html:'Rectangle : L=8, l=5 cm',ans:40},{html:'Rectangle : L=12, l=7 cm',ans:84},{html:'Triangle : b=16, h=9 cm',ans:72},{html:'Triangle : b=13, h=6 cm',ans:39},{html:'Disque : r=5 cm',ans:Math.round(Math.PI*25*10)/10},{html:'Disque : r=3 cm',ans:Math.round(Math.PI*9*10)/10},{html:'Rectangle : L=15, l=4 cm',ans:60},{html:'Triangle : b=14, h=8 cm',ans:56},{html:'Disque : r=7 cm',ans:Math.round(Math.PI*49*10)/10},{html:'Rectangle : L=9, l=9 cm',ans:81},{html:'Triangle : b=20, h=12 cm',ans:120},{html:'Disque : r=10 cm',ans:Math.round(Math.PI*100*10)/10},{html:'Rectangle : L=6,5, l=4 cm',ans:26},{html:'Triangle : b=18, h=5 cm',ans:45},{html:'Disque : r=2 cm',ans:Math.round(Math.PI*4*10)/10}];shuffle(p);return p.slice(0,10);}},
  geo_angles:{group:'Géométrie',color:'#7c3aed',icon:'📐',title:'Géométrie — Niveau 4',desc:'Angles complémentaires et supplémentaires',tags:['géométrie','niveau 4','⏱ 30s'],time:30,ansType:'int',
    gen(){const p=[];for(let a=10;a<=80;a+=5)p.push({html:`Angle complémentaire de ${a}° ?`,ans:90-a});for(let a=20;a<=160;a+=5)p.push({html:`Angle supplémentaire de ${a}° ?`,ans:180-a});shuffle(p);return p.slice(0,10);}},
  chaine_rel:{group:'Nombres relatifs',color:'#2563eb',icon:'🔗',title:'Enchaînements de relatifs',desc:'Additions et soustractions enchaînées',tags:['relatifs','niveau 4','⏱ 20s'],time:20,ansType:'int',
    gen(){return generateRelatives('chain');}},
};
const modulesPort=Object.values(AM1);
function tempsPort(i){return modulesPort[i].time*2}
function correctAM(m,answer,raw){
 if(m.ansType==='fraction'){
   const [a,b]=raw.split('/').map(Number);
   return Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b!==0&&a*answer.d===b*answer.n
 }
 const val=Number(raw.replace(',','.'));
 return m.ansType==='decimal'?Math.abs(val-answer)<(m.tol??0.001)+Math.abs(answer)*0.0001:val===answer
}
