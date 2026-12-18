function shuffle(a){for(let i=a.length-1;i>0;i--){const j=0|Math.random()*(i+1);[a[i],a[j]]=[a[j],a[i]];}}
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

/* Équations : 10 tirages distincts par niveau, solutions garanties. */
function generateEquations(level){
 const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
 const nz=(a,b)=>{let v=0;while(!v)v=rand(a,b);return v;};
 const fmt=n=>String(n).replace('-', '−').replace('.',',');
 const signed=n=>n<0?' − '+fmt(-n):' + '+fmt(n);
 const coef=n=>n===1?'x':n===-1?'−x':fmt(n)+'x';
 const out=[],seen=new Set();let tries=0;
 while(out.length<10 && tries++<2000){
  let x=rand(-10,10),a=nz(2,9),b=rand(-12,12),c=rand(-8,8),d,html,ans=x;
  switch(level){
   case 1:html='x'+signed(b)+' = '+fmt(x+b);break;
   case 2:html=coef(a)+' = '+fmt(a*x);break;
   case 3:html=coef(a)+signed(b)+' = '+fmt(a*x+b);break;
   case 4:html=fmt(a)+'(x'+signed(b)+') = '+fmt(a*(x+b));break;
   case 5:c=nz(-6,6);if(c===a)continue;d=a*x+b-c*x;html=coef(a)+signed(b)+' = '+coef(c)+signed(d);break;
   case 6:a=-rand(2,9);html=coef(a)+signed(b)+' = '+fmt(a*x+b);break;
   case 7:a=rand(2,8);x=rand(-8,8)*a;ans=x;html='x / '+a+signed(b)+' = '+fmt(x/a+b);break;
   case 8:c=nz(-5,5);if(c===a)continue;d=a*(x+b)-c*x;html=fmt(a)+'(x'+signed(b)+') = '+coef(c)+signed(d);break;
   case 9:c=nz(2,6);d=rand(-8,8);{const e=a*(x+b)-c*(x+d);html=fmt(a)+'(x'+signed(b)+') − '+fmt(c)+'(x'+signed(d)+') = '+fmt(e);if(a===c)continue;}break;

  }
  if(seen.has(html))continue;seen.add(html);out.push({html,ans});
 }
 // Dernière question : coefficients décimaux, dans le même type d'équation.
 const x=rand(-16,16)/2, a=rand(2,9)/10, b=rand(-20,20)/10;
 const f=n=>String(Math.round(n*10000)/10000).replace('-', '−').replace('.',',');
 const plus=n=>n<0?' − '+f(-n):' + '+f(n);
 let html,ans=x;
 switch(level){
  case 1:html='x'+plus(b)+' = '+f(x+b);break;
  case 2:html=f(a)+'x = '+f(a*x);break;
  case 3:html=f(a)+'x'+plus(b)+' = '+f(a*x+b);break;
  case 4:html=f(a)+'(x'+plus(b)+') = '+f(a*(x+b));break;
  case 5:{const c=-rand(2,8)/10;html=f(a)+'x'+plus(b)+' = '+f(c)+'x'+plus((a-c)*x+b);break;}
  case 6:{const c=-a;html=f(c)+'x'+plus(b)+' = '+f(c*x+b);break;}
  case 7:{const k=rand(2,8);html='x / '+f(k/10)+plus(b)+' = '+f(x/(k/10)+b);break;}
  case 8:{const c=-rand(2,8)/10;html=f(a)+'(x'+plus(b)+') = '+f(c)+'x'+plus(a*(x+b)-c*x);break;}
  case 9:{const c=rand(2,8)/10,d=rand(-15,15)/10;html=f(a)+'(x'+plus(b)+') − '+f(c)+'(x'+plus(d)+') = '+f(a*(x+b)-c*(x+d));break;}
 }
 out[9]={html,ans};
 return out;
}
const AM1={
  mix_rel:{group:'Nombres relatifs',color:'#4f46e5',icon:'🧠',title:'Calculs mixtes de relatifs',desc:'Priorités avec +, − et ×',tags:['relatifs','niveau 5','priorités','⏱ 25s'],time:25,ansType:'int',
    gen(){return generateRelatives('mix');}},
  notif_sci:{group:'Calcul de base',color:'#0e7490',icon:'×10',title:'Notation scientifique',desc:'Écrire en notation scientifique a×10ⁿ',tags:['calcul','⏱ 20s'],time:20,ansType:'text',note:'✏️ Ex: 4.5e-3 pour 4,5×10⁻³',smallFont:true,
    gen(){const p=[{html:'0,0045',ans:'4.5e-3'},{html:'0,00072',ans:'7.2e-4'},{html:'0,000306',ans:'3.06e-4'},{html:'52000',ans:'5.2e4'},{html:'3800000',ans:'3.8e6'},{html:'0,00000091',ans:'9.1e-7'},{html:'450000',ans:'4.5e5'},{html:'0,0000025',ans:'2.5e-6'},{html:'12500',ans:'1.25e4'},{html:'0,000816',ans:'8.16e-4'},{html:'7200000',ans:'7.2e6'},{html:'0,00000036',ans:'3.6e-7'},{html:'980000',ans:'9.8e5'},{html:'0,00415',ans:'4.15e-3'}];shuffle(p);return p.slice(0,10);}},
  pourcentages:{group:'Proportionnalité & %',color:'#ea580c',icon:'%',title:'Pourcentages',desc:'Exprimer une proportion en %',tags:['%','⏱ 25s'],time:25,ansType:'int',note:'📊 Réponse en %',smallFont:true,
    gen(){const r=(a,b)=>Math.round(a/b*100);const p=[{html:'3 chats sur 10',ans:30},{html:'21 L sur 100 L',ans:21},{html:'8 kg sur 10 kg',ans:80},{html:'100 € sur 500 €',ans:20},{html:'5 km sur 20 km',ans:25},{html:'490 km sur 1 000 km',ans:49},{html:'15 g sur 240 g',ans:r(15,240)},{html:'120 cm sur 280 cm',ans:r(120,280)},{html:'120 élèves sur 5 000',ans:r(120,5000)},{html:'120 g sur 840 g',ans:r(120,840)},{html:'240 élèves sur 500',ans:48},{html:'120 cm sur 160 cm',ans:75},{html:'10 g sur 1 000 g',ans:1},{html:'12 km sur 20 km',ans:60},{html:'0,5 kg sur 1 kg',ans:50},{html:'3 élèves sur 10',ans:30}];shuffle(p);return p.slice(0,10);}},
  probas:{group:'Probabilités',color:'#dc2626',icon:'🃏',title:'Probabilités — Niveau 3',desc:'Probabilités dans un jeu de 32 cartes',tags:['probas','fractions','⏱ 20s'],time:20,ansType:'fraction',note:'🃏 Jeu de 32 cartes (7 à As)',
    gen(){const p=[{html:'tirer le 7 de trèfle',ans:{n:1,d:32}},{html:'tirer le 8 de pique',ans:{n:1,d:32}},{html:'tirer un 7 rouge',ans:{n:1,d:16}},{html:'tirer un 8 noir',ans:{n:1,d:16}},{html:'tirer un trèfle ♣',ans:{n:1,d:4}},{html:'tirer un pique ♠',ans:{n:1,d:4}},{html:'tirer une carte rouge',ans:{n:1,d:2}},{html:'tirer une carte noire',ans:{n:1,d:2}},{html:'tirer un Roi',ans:{n:1,d:8}},{html:'tirer un As',ans:{n:1,d:8}},{html:'tirer un 2 rouge',ans:{n:0,d:1}},{html:'tirer un 2 noir',ans:{n:0,d:1}},{html:'tirer un habillé (J, Q ou K)',ans:{n:3,d:8}},{html:'tirer une carte à numéro (7 à 10)',ans:{n:1,d:2}},{html:'tirer une rouge OU une noire',ans:{n:1,d:1}},{html:'tirer une rouge ET une noire',ans:{n:0,d:1}}];shuffle(p);return p.slice(0,10);}},
  eq_niv3:{group:'Équations',color:'#2563eb',icon:'=',title:'Équations — Niveau 3',desc:'ax + b = c',tags:['équations','niveau 3','⏱ 35s'],time:35,ansType:'decimal',tol:0.001,smallFont:true,gen(){return generateEquations(3);}},
};
const modulesPort=Object.values(AM1);
function tempsPort(i){return modulesPort[i].time*2}
function correctAM(m,answer,raw){
 if(m===AM1.notif_sci){
  const parts=raw.toLowerCase().replace(/\s/g,'').replace(',','.').replace('−','-').match(/^([1-9](?:\.\d+)?)(?:e|[×x*]10\^)([+-]?\d+)$/);
  return !!parts&&Math.abs(Number(parts[1]+'e'+parts[2])-Number(answer))<Math.abs(Number(answer))*.01
 }
 if(m.ansType==='fraction'){
   const [a,b]=raw.split('/').map(Number);
   return Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b!==0&&a*answer.d===b*answer.n
 }
 const val=Number(raw.replace(',','.'));
 return m.ansType==='decimal'?Math.abs(val-answer)<(m.tol??0.001)+Math.abs(answer)*0.0001:val===answer
}
