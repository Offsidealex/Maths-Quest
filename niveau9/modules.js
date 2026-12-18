function shuffle(a){for(let i=a.length-1;i>0;i--){const j=0|Math.random()*(i+1);[a[i],a[j]]=[a[j],a[i]];}}
const F=(n,d)=>`<span class="fr"><span class="n">${n}</span><span class="d">${d}</span></span>`;
const FB=d=>F(`?`,d);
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

const level9={
  dev_double:{group:'Algèbre',color:'#dc2626',icon:'📐',title:'Développement double',desc:'Développer et réduire deux facteurs',tags:['algèbre','⏱ 50s'],time:50,ansType:'text',note:'✏️ Format : ax²+bx+c (utilise ^ pour ²)',smallFont:true,
    gen(){const p=[{html:'(x+2)(x+1)',ans:'x^2+3x+2'},{html:'(x+2)(x+3)',ans:'x^2+5x+6'},{html:'(x+5)(x+1)',ans:'x^2+6x+5'},{html:'(2x+2)(x+1)',ans:'2x^2+4x+2'},{html:'(x+2)(x−1)',ans:'x^2+x-2'},{html:'(x−2)(x+1)',ans:'x^2-x-2'},{html:'(x−2)(x−1)',ans:'x^2-3x+2'},{html:'(x+2)(2x−1)',ans:'2x^2+3x-2'},{html:'(x−2)(2x+1)',ans:'2x^2-3x-2'},{html:'(x−1)(x−1)',ans:'x^2-2x+1'},{html:'(x−1)(x+1)',ans:'x^2-1'},{html:'(3x+1)(x−3)',ans:'3x^2-8x-3'},{html:'(3x−1)(x+3)',ans:'3x^2+8x-3'}];shuffle(p);return p.slice(0,10);}},
  moyenne_effectifs:{group:'Statistiques',color:'#c2410c',icon:'📊×',title:'Moyenne avec effectifs',desc:"Calculer une moyenne à partir des valeurs et des effectifs",tags:['stats','niveau 5','⏱ 35s'],time:35,ansType:'decimal',tol:0.01,smallFont:true,note:'📊 Moyenne = somme(valeur × effectif) ÷ effectif total',
    gen(){const p=[{html:'Valeurs : 2 | 4 | 6<br>Effectifs : 1 | 2 | 1',ans:4},{html:'Notes : 8 | 10 | 12<br>Effectifs : 2 | 4 | 2',ans:10},{html:'Valeurs : 1 | 3 | 5<br>Effectifs : 2 | 4 | 2',ans:3},{html:'Notes : 5 | 10 | 15<br>Effectifs : 1 | 2 | 1',ans:10},{html:'Valeurs : 10 | 20 | 30<br>Effectifs : 3 | 4 | 3',ans:20},{html:'Notes : 6 | 9 | 12<br>Effectifs : 2 | 4 | 2',ans:9},{html:'Valeurs : 4 | 6 | 8<br>Effectifs : 1 | 3 | 1',ans:6},{html:'Notes : 7 | 10 | 13<br>Effectifs : 2 | 6 | 2',ans:10},{html:'Valeurs : 0 | 5 | 10<br>Effectifs : 1 | 2 | 1',ans:5},{html:'Notes : 12 | 14 | 16<br>Effectifs : 3 | 4 | 3',ans:14},{html:'Valeurs : 2 | 5 | 8<br>Effectifs : 2 | 2 | 2',ans:5},{html:'Notes : 9 | 11 | 13<br>Effectifs : 1 | 3 | 1',ans:11},{html:'Valeurs : 20 | 30 | 40<br>Effectifs : 2 | 6 | 2',ans:30},{html:'Notes : 4 | 8 | 12<br>Effectifs : 1 | 2 | 1',ans:8},{html:'Valeurs : 3 | 6 | 9<br>Effectifs : 2 | 5 | 2',ans:6}];shuffle(p);return p.slice(0,10);}},
  pcx2:{group:'Proportionnalité & %',title:'Produit en croix décimal',time:20,ansType:'decimal',tol:0.00001,smallFont:true,
    gen(){
      // Activités mentales, produit en croix 2. Le trou change de position.
      const pool=[[1,8,null,4],[1,20,null,4],[3,null,9,5],[5,8,14,null],[12,20,null,9],
        [21,null,45,6],[16,85,6,null],[9.6,2.1,null,0.7],[9.6,3.2,null,1.4],[1.85,0.5,null,1.22],
        [6,5,null,7],[7,null,4,6],[11,8,null,2],[9,4,6,null],[5,null,8,4],[7,10,null,9]];
      shuffle(pool);
      return pool.slice(0,10).map(([a,b,c,d])=>{
        const value=b===null?a*d/c:c===null?a*d/b:b*c/a;
        const show=n=>n===null?'?':String(n).replace('.',',');
        return {html:F(show(a),show(b))+' = '+F(show(c),show(d)),ans:Math.round(value*10)/10};
      });
    }},
  probas_contraire:{group:'Probabilités',color:'#7c3aed',icon:'↔',title:'Probabilités — Niveau 4',desc:"Calculer la probabilité de l'événement contraire",tags:['probas','niveau 4','fractions','⏱ 25s'],time:25,ansType:'fraction',note:'🎯 P(non A) = 1 − P(A)',
    gen(){const p=[{html:'P(A) = 1/2. Calculer P(non A).',ans:{n:1,d:2}},{html:'P(A) = 1/4. Calculer P(non A).',ans:{n:3,d:4}},{html:'P(A) = 3/4. Calculer P(non A).',ans:{n:1,d:4}},{html:'P(A) = 1/5. Calculer P(non A).',ans:{n:4,d:5}},{html:'P(A) = 2/5. Calculer P(non A).',ans:{n:3,d:5}},{html:'P(A) = 3/5. Calculer P(non A).',ans:{n:2,d:5}},{html:'P(A) = 1/10. Calculer P(non A).',ans:{n:9,d:10}},{html:'P(A) = 7/10. Calculer P(non A).',ans:{n:3,d:10}},{html:'P(A) = 5/6. Calculer P(non A).',ans:{n:1,d:6}},{html:'P(A) = 1/6. Calculer P(non A).',ans:{n:5,d:6}},{html:'P(A) = 3/8. Calculer P(non A).',ans:{n:5,d:8}},{html:'P(A) = 5/8. Calculer P(non A).',ans:{n:3,d:8}},{html:'P(A) = 2/3. Calculer P(non A).',ans:{n:1,d:3}},{html:'P(A) = 1/3. Calculer P(non A).',ans:{n:2,d:3}},{html:'P(A) = 7/8. Calculer P(non A).',ans:{n:1,d:8}}];shuffle(p);return p.slice(0,10);}},
  eq_niv4:{group:'Équations',color:'#2563eb',icon:'=',title:'Équations — Niveau 4',desc:'a(x + b) = c',tags:['équations','niveau 4','⏱ 40s'],time:40,ansType:'decimal',tol:0.001,smallFont:true,gen(){return generateEquations(4);}},
};
const level10={
  geo_echelle:{group:'Géométrie',color:'#be185d',icon:'🗺️',title:'Géométrie — Niveau 5',desc:'Échelles et agrandissements',tags:['géométrie','niveau 5','⏱ 40s'],time:40,ansType:'int',
    gen(){const p=[];for(const k of [2,3,4,5,10])for(let a=2;a<=15;a++)p.push({html:`Un segment de ${a} cm est agrandi avec un coefficient ${k}. Nouvelle longueur (cm) ?`,ans:a*k});shuffle(p);return p.slice(0,10);}},
  pct_arrondi:{group:'Proportionnalité & %',color:'#f97316',icon:'%',title:'Calculer un pourcentage',desc:'a par rapport à b, arrondi à 0,01 (calculatrice)',tags:['%','calculatrice','⏱ 20s'],time:20,ansType:'decimal',tol:0.6,note:'📱 Calculatrice — réponse en % (ex: 33,33)',smallFont:true,
    gen(){const r=(a,b)=>Math.round(a/b*10000)/100;const p=[{html:'20 par rapport à 100',ans:20},{html:'30 par rapport à 100',ans:30},{html:'15 par rapport à 50',ans:30},{html:'10 par rapport à 50',ans:20},{html:'12 par rapport à 48',ans:25},{html:'15 par rapport à 60',ans:25},{html:'11 par rapport à 110',ans:10},{html:'13 par rapport à 130',ans:10},{html:'7 par rapport à 140',ans:5},{html:'8 par rapport à 160',ans:5},{html:'15 par rapport à 180',ans:r(15,180)},{html:'17 par rapport à 160',ans:r(17,160)},{html:'19 par rapport à 20',ans:95},{html:'18 par rapport à 25',ans:72},{html:'0,5 par rapport à 0,75',ans:r(0.5,0.75)},{html:'0,25 par rapport à 1,25',ans:20},{html:'1,25 par rapport à 0,75',ans:r(1.25,0.75)},{html:'2,25 par rapport à 1,25',ans:180},{html:'13,95 par rapport à 25',ans:r(13.95,25)},{html:'19,25 par rapport à 31',ans:r(19.25,31)}];shuffle(p);return p.slice(0,10);}},
  racine:{group:'Pythagore & racines',color:'#16a34a',icon:'√',title:'Racine carrée',desc:'Calculer √n à la calculatrice, arrondi à 0,1',tags:['calculatrice','⏱ 25s'],time:25,ansType:'decimal',tol:0.06,note:'📱 Calculatrice autorisée — arrondir à 0,1',
    gen(){const r=n=>Math.round(Math.sqrt(n)*10)/10;const p=[{html:'√144',ans:12},{html:'√169',ans:13},{html:'√49',ans:7},{html:'√64',ans:8},{html:'√131',ans:r(131)},{html:'√125',ans:r(125)},{html:'√9',ans:3},{html:'√4',ans:2},{html:'√18',ans:r(18)},{html:'√41',ans:r(41)},{html:'√1458',ans:r(1458)},{html:'√1248',ans:r(1248)},{html:'√6561',ans:81},{html:'√4096',ans:64},{html:'√219',ans:r(219)},{html:'√214',ans:r(214)},{html:'√324',ans:18},{html:'√361',ans:19},{html:'√12,14',ans:r(12.14)},{html:'√14,12',ans:r(14.12)}];shuffle(p);return p.slice(0,10);}},
  pyth_verif:{group:'Pythagore & racines',color:'#dc2626',icon:'📐',title:'Vérifier Pythagore',desc:'Le triangle est-il rectangle ? (BC = hyp.)',tags:['Pythagore','oui/non','⏱ 30s'],time:30,ansType:'yesno',smallFont:true,
    gen(){const chk=(a,b,c)=>a*a+b*b===c*c;const p=[{html:'AB=3, AC=4, BC=5',ans:chk(3,4,5)?'oui':'non'},{html:'AB=3, AC=5, BC=7',ans:chk(3,5,7)?'oui':'non'},{html:'AB=3, AC=6, BC=8',ans:chk(3,6,8)?'oui':'non'},{html:'AB=6, AC=8, BC=10',ans:chk(6,8,10)?'oui':'non'},{html:'AB=6, AC=8, BC=11',ans:chk(6,8,11)?'oui':'non'},{html:'AB=5, AC=13, BC=16',ans:chk(5,13,16)?'oui':'non'},{html:'AB=5, AC=12, BC=13',ans:chk(5,12,13)?'oui':'non'},{html:'AB=10, AC=25, BC=26',ans:chk(10,25,26)?'oui':'non'},{html:'AB=10, AC=24, BC=26',ans:chk(10,24,26)?'oui':'non'},{html:'AB=9, AC=12, BC=15',ans:chk(9,12,15)?'oui':'non'},{html:'AB=18, AC=24, BC=30',ans:chk(18,24,30)?'oui':'non'},{html:'AB=24, AC=17, BC=30',ans:chk(24,17,30)?'oui':'non'},{html:'AB=15, AC=25, BC=20',ans:chk(15,25,20)?'oui':'non'},{html:'AB=15, AC=20, BC=25',ans:chk(15,20,25)?'oui':'non'},{html:'AB=20, AC=21, BC=29',ans:chk(20,21,29)?'oui':'non'},{html:'AB=12, AC=16, BC=20',ans:chk(12,16,20)?'oui':'non'},{html:'AB=8, AC=15, BC=17',ans:chk(8,15,17)?'oui':'non'}];shuffle(p);return p.slice(0,10);}},
  eq_niv5:{group:'Équations',color:'#2563eb',icon:'=',title:'Équations — Niveau 5',desc:'ax + b = cx + d',tags:['équations','niveau 5','⏱ 50s'],time:50,ansType:'decimal',tol:0.001,smallFont:true,gen(){return generateEquations(5);}},
};
// Deux items supplémentaires dans chaque série concernée, toujours dix questions.
function diversify(module,pool){
 const generate=module.gen.bind(module);
 module.gen=()=>{const q=generate().slice(0,8),extras=pool();shuffle(extras);q.push(...extras.slice(0,2));shuffle(q);return q};
}
diversify(level10.geo_echelle,()=>[100,200,500,1000].flatMap(k=>[2,3,4,5,6].map(a=>({html:'Sur un plan à l’échelle 1/'+k+', un mur mesure '+a+' cm. Longueur réelle (cm) ?',ans:a*k}))));
const AM1=level===9?level9:level10;
const modulesPort=Object.values(AM1);
function tempsPort(i){return modulesPort[i].time*2}
// Un seul terme par degré, dans un ordre libre. Refuser la forme factorisée.
function reducedTerms(raw){
 const s=raw.toLowerCase().replace(/\s/g,'').replace(/−/g,'-').replace(/²/g,'^2').replace(/(\d)[×*]x/g,'$1x');
 if(!s||s.length>80||!/^[-+]?(?:\d*x(?:\^2)?|\d+)(?:[+-](?:\d*x(?:\^2)?|\d+))*$/.test(s))return null;
 const terms=[];
 for(const term of s.match(/[+-]?[^+-]+/g)){
  const degree=term.includes('^')?2:term.includes('x')?1:0;
  if(terms[degree]!==undefined)return null;
  terms[degree]=(term.startsWith('-')?-1:1)*Number(term.replace(/^[+-]/,'').split('x')[0]||1);
 }
 return JSON.stringify(terms);
}
function correctAM(m,answer,raw){
 if(m.ansType==='text')return reducedTerms(raw)===reducedTerms(answer);
 if(m===AM1.pcx2)return Math.abs(Number(raw.replace(',','.'))-answer)<1e-8;
 if(m.ansType==='yesno')return raw===answer;
 if(m.ansType==='fraction'){
  const [a,b]=raw.split('/').map(Number);
  return Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b!==0&&a*answer.d===b*answer.n
 }
 const val=Number(raw.replace(',','.'));
 return m.ansType==='decimal'?Math.abs(val-answer)<(m.tol??0.001)+Math.abs(answer)*0.0001:val===answer
}
