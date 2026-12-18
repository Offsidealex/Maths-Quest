/* Maths Quest — Aide : rappels de cours animés, un par épreuve.
   Un bouton « 📜 Aide » est ajouté à côté de « Commencer le défi ».
   L'élève avance les diapos lui-même (flèches, points, glisser, clavier).
   La clé de l'épreuve en cours vient de window.MQAide.key() (jeu principal)
   ou de window.MQAideKey (niveau 6). */
(function(){
'use strict';
const VERSION='1.0';

/* ---------- Styles ---------- */
const css=`
.court-actions .mq-aide-btn{flex:0 0 36%!important;background:linear-gradient(#a3741f,#5d3d0c)!important;border-color:#ffe08a!important}
.mq-aide-float{position:absolute;left:57.4%;top:72.6%;width:13%;height:6.4%;z-index:6;display:flex;align-items:center;justify-content:center;gap:.3em;padding:0;border:2px solid #ffe08a;border-radius:10px;background:linear-gradient(#a3741f,#5d3d0c);color:#fff3cf;font:700 clamp(9px,1.45vw,24px) Georgia,serif;cursor:pointer;box-shadow:0 3px 8px #000a,inset 0 1px 3px #fff5}
.mq-aide-float:hover{filter:brightness(1.15)}.mq-aide-float:focus-visible{outline:3px solid #fff0ac;outline-offset:2px}.mq-aide-float[hidden]{display:none}
.frame.panel .mq-aide-btn{background:linear-gradient(#a3741f,#5d3d0c);border:.27cqw ridge #ffe08a;color:#fff3cf;font:700 1.6cqw Georgia,serif;padding:.45em 1.6em;border-radius:1.4cqw;cursor:pointer;margin-top:-.4em}
.frame.panel .mq-aide-btn:hover{filter:brightness(1.15)}
.mq-aide-btn.arrival-action{background:linear-gradient(#a3741f,#5d3d0c);border-color:#ffe08a}
#mqAide{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:8px;background:#020a18c9;backdrop-filter:blur(3px);color:#fff3cf;font:16px/1.5 Georgia,"Times New Roman",serif;text-align:left}
#mqAide[hidden]{display:none}
#mqAide *{box-sizing:border-box;min-width:0}
#mqAide button{font:inherit;cursor:pointer}
#mqAide button:focus-visible{outline:3px solid #ffe08a;outline-offset:2px}
#mqAide .card{width:min(880px,100%);max-height:calc(100dvh - 16px);display:flex;flex-direction:column;overflow:hidden;background:linear-gradient(#0e3462,#061a36);border:3px solid #e9b855;border-radius:16px;box-shadow:0 10px 40px #000c,inset 0 0 0 1px #fce0a055;animation:mqa-rise .35s ease-out}
@keyframes mqa-rise{from{transform:translateY(16px) scale(.97);opacity:0}}
#mqAide .top{flex:none;display:flex;align-items:center;gap:10px;padding:6px 14px;border-bottom:1px solid #e9b85566}
#mqAide .top h3{margin:0;flex:1;font-size:clamp(16px,min(2.4vw,3.4vh),23px);color:#fff;line-height:1.15}
#mqAide .top small{display:block;color:#ffe08a;font-size:13px;font-weight:400}
#mqAide .x{flex:none;width:40px;height:40px;border:1px solid #e9b855;border-radius:50%;background:#071b39;color:#fff3cf;font-size:20px}
#mqAide .rule{flex:none;margin:8px 14px 0;padding:6px 12px;line-height:1.4;border-left:4px solid #e9b855;background:#fff3cf12;border-radius:0 8px 8px 0;font-size:clamp(13px,min(1.8vw,2.4vh),17px)}
#mqAide .rule b,#mqAide mark{background:none;color:#ffe08a;font-weight:700}
#mqAide .stage{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;margin:8px 14px 0}
#mqAide .side{position:absolute;top:50%;z-index:3;transform:translateY(-50%);width:clamp(44px,6vw,58px);height:clamp(56px,min(10vw,12vh),96px);border:2px solid #e9b855;border-radius:12px;background:linear-gradient(#2865ac,#103765);color:#ffe08a;font-size:clamp(22px,3vw,34px);box-shadow:0 3px 10px #000a}
#mqAide .side:disabled{opacity:.25;cursor:default}
#mqAide .sp{left:-8px}#mqAide .sn{right:-8px}
#mqAide .board{position:relative;flex:1 1 auto;margin:0 clamp(40px,5vw,54px);min-height:min(290px,36vh);padding:clamp(6px,1.4vh,14px);border:1px solid #e9b85555;border-radius:12px;background:radial-gradient(ellipse at 50% 0,#163f74,#08203f 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(4px,1.3vh,12px);overflow:hidden;touch-action:pan-y;color:#fff}
#mqAide .q{font-size:clamp(17px,min(3.4vw,4.4vh),32px);font-weight:700;color:#fff;text-align:center;line-height:1.25}
#mqAide .res{font-size:clamp(16px,min(3vw,4vh),28px);font-weight:700;color:#ffe08a;text-align:center}
#mqAide .ln{font-size:clamp(14px,min(2.4vw,3.1vh),22px);text-align:center;line-height:1.35}
#mqAide .small{font-size:clamp(12px,min(1.7vw,2.3vh),16px);color:#ffe9b0}
#mqAide .cap{flex:none;margin:6px 14px 0;min-height:2.8em;line-height:1.4;font-size:clamp(14px,min(1.9vw,2.6vh),18px);text-align:center;color:#fff}
#mqAide .bar{flex:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;padding:8px 14px 10px}
#mqAide .bar button{min-height:42px;padding:4px 14px;border:1px solid #e9b855;border-radius:9px;background:#0b2a52;color:#fff3cf}
#mqAide .bar button:disabled{opacity:.4;cursor:default}
#mqAide .bar .go{background:linear-gradient(#2865ac,#103765);border:2px solid #f1c267;font-weight:700;color:#fff}
#mqAide .dots{display:flex;gap:6px;margin:0 6px}
#mqAide .dots i{cursor:pointer;width:12px;height:12px;border-radius:50%;background:#ffffff33;transition:.3s}
#mqAide .dots i.on{background:#ffe08a;transform:scale(1.25)}
#mqAide .instant,#mqAide .instant *{transition:none!important}
#mqAide .f{opacity:0;transition:opacity .6s,transform .6s}
#mqAide .f.on{opacity:1}
#mqAide .up{transform:translateY(8px)}#mqAide .up.on{transform:none}
#mqAide .draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.3s ease-in-out}
#mqAide .draw.on{stroke-dashoffset:0}
#mqAide path.draw:not(.on){marker-end:none}
#mqAide .dim{opacity:.3;transition:opacity .5s}
#mqAide svg{max-width:100%;height:auto;max-height:min(230px,27vh);width:auto;overflow:visible}
#mqAide .hot{color:#ffe08a!important;text-shadow:0 0 12px #ffe08a88}
#mqAide .cold{color:#7fb6ff!important}
#mqAide .fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .15em;line-height:1.1}
#mqAide .fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .15em}
#mqAide .pv{--w:clamp(29px,min(8.6vw,8.5vh),72px);position:relative;display:grid;grid-template-columns:repeat(var(--n),var(--w));border:2px solid #e9b855;border-radius:8px;overflow:hidden}
#mqAide .pv>span{padding:4px 2px;text-align:center;font-size:12px;line-height:1.2;color:#ffe08a;background:#071b39;border-right:1px solid #e9b85566;display:flex;align-items:center;justify-content:center}
#mqAide .pv>span.dec{background:#1d2d16}
#mqAide .pv>span em{display:none;font-style:normal}
#mqAide .pv>i{height:calc(var(--w)*1.05);border-right:1px solid #e9b85540;border-top:1px solid #e9b85566}
#mqAide .pv .dg{position:absolute;bottom:calc(var(--w)*.12);width:var(--w);text-align:center;font-size:calc(var(--w)*.62);line-height:1;font-weight:700;color:#fff;left:calc(var(--c)*var(--w));transition:left 1.1s cubic-bezier(.5,0,.3,1),opacity .5s,color .5s}
#mqAide .pv .dg.z{color:#5fd08a;opacity:0}#mqAide .pv .dg.z.on{opacity:1}
#mqAide .pv .dg.dim{opacity:.3}
#mqAide .pv .cm{position:absolute;left:calc(var(--b)*var(--w) - 9px);bottom:calc(var(--w)*.14);width:18px;height:18px;border-radius:50%;background:#e0605a;box-shadow:0 0 10px #e0605a}
#mqAide .bal{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:10px;width:min(620px,100%)}
#mqAide .pan{display:flex;flex-wrap:wrap;justify-content:center;align-content:flex-end;gap:4px;min-height:min(94px,12vh);padding:8px;border-bottom:5px solid #e9b855;border-radius:0 0 40px 40px;background:#ffffff0a}
#mqAide .eqs{font-size:34px;color:#ffe08a;padding-bottom:28px}
#mqAide .tk{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a8,#c9932f);color:#3a2500;font-weight:700;font-size:15px;transition:.7s}
#mqAide .tk.x{width:auto;height:34px;padding:0 12px;border-radius:7px;background:linear-gradient(#5aa2ff,#2a5fae);color:#fff;font-size:20px}
#mqAide .tk.out{opacity:0;transform:translateY(-40px) scale(.6)}
#mqAide .tk.hl{box-shadow:0 0 0 3px #e0605a}
#mqAide .grp{display:flex;gap:4px;padding:4px;border:2px dashed transparent;border-radius:10px;transition:.5s}
#mqAide .grp.on{border-color:#ffe08a}
#mqAide table.t{border-collapse:collapse;font-size:clamp(14px,min(2.4vw,3vh),22px);text-align:center}
#mqAide table.t th,#mqAide table.t td{border:2px solid #e9b85599;padding:clamp(2px,.7vh,6px) 14px;transition:.5s}
#mqAide table.t th{background:#071b39;color:#ffe08a;font-weight:400;font-size:.85em}
#mqAide table.t tr.ar td{border:0;padding:0 14px;color:#5fd08a;font-weight:700;font-size:.9em}
#mqAide table.t td.hot{background:#e9b85533}
#mqAide .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
#mqAide .chips b{min-width:46px;padding:clamp(2px,.6vh,6px) 10px;border:2px solid #e9b85588;border-radius:10px;background:#071b39;text-align:center;font-size:clamp(17px,2.4vw,22px);transition:.5s}
#mqAide .chips b.hot{border-color:#ffe08a;background:#6b4c12;color:#fff!important}
#mqAide .chips b.cold{border-color:#7fb6ff;background:#173a6b}
#mqAide .ball{display:inline-block;width:34px;height:34px;border-radius:50%;margin:3px;transition:.5s;box-shadow:inset -4px -5px 8px #0006}
#mqAide .ball.hot{outline:3px solid #ffe08a;outline-offset:2px}
#mqAide .bag{display:flex;flex-wrap:wrap;justify-content:center;max-width:300px;padding:10px 14px 8px;border:3px solid #c9a15a;border-radius:20px 20px 60px 60px;background:#5a3d1a55}
#mqAide .ladder{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
#mqAide .ladder b{padding:6px 10px;border:2px solid #e9b85588;border-radius:8px;background:#071b39;font-size:clamp(14px,2vw,18px);transition:.5s}
#mqAide .ladder b.hot{border-color:#ffe08a;background:#6b4c12}
#mqAide .dice{display:grid;grid-template-columns:auto repeat(6,minmax(0,1fr));gap:2px;line-height:1.25;font-size:clamp(11px,min(1.8vw,2.1vh),16px);text-align:center;width:min(380px,100%)}
#mqAide .dice span{padding:1px 0;border-radius:5px;background:#071b39;transition:.5s}
#mqAide .dice span.h{background:none;color:#ffe08a}
#mqAide .dice span.hot{background:#b8851f;color:#fff}
#mqAide .die{display:flex;gap:clamp(3px,1vw,8px);justify-content:center}
#mqAide .die b{display:grid;place-items:center;width:clamp(30px,min(8vw,7vh),44px);aspect-ratio:1;border-radius:9px;background:#fff3cf;color:#071b39;font-size:22px;transition:.5s}
#mqAide .die b.hot{background:#ffe08a;box-shadow:0 0 0 3px #e9b855,0 0 14px #ffe08a}
#mqAide rect.fq{fill:#e9b855}#mqAide .t1{color:#ffe08a}#mqAide .t2{color:#7fb6ff}#mqAide .t3{color:#5fd08a}
@media(max-width:600px){#mqAide .pv>span b{display:none}#mqAide .pv>span em{display:inline;font-size:14px}#mqAide .board{margin:0 34px}#mqAide .side{width:40px}#mqAide .bar button{padding:4px 10px}}
@media(max-height:680px){#mqAide .pv>span b{display:none}#mqAide .pv>span em{display:inline;font-size:14px}}
@media(max-height:620px){#mqAide .top small{display:none}#mqAide .top>div{font-size:22px!important}#mqAide .bar button{min-height:38px}#mqAide svg{max-height:22vh}#mqAide .fr>span{line-height:1}#mqAide .ln,#mqAide .q,#mqAide .res{line-height:1.15}}
@media (prefers-reduced-motion:reduce){#mqAide *,#mqAide *::before,#mqAide *::after{animation:none!important;transition:none!important}}
`;

/* ---------- Petits outils pour dessiner ---------- */
const F=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const M=s=>String(s).replace(/-/g,'−');
const LN=(id,html,cls='ln')=>`<div class="${cls} f up" id="${id}">${html}</div>`;
const RES=(html)=>`<div class="res f up" id="rr">${html}</div>`;
const Q=html=>`<div class="q" id="qq">${html}</div>`;
// Tableau de numération : en-têtes [long, court], frontière de la virgule (nombre de colonnes avant elle).
function PV(heads,b,hide){return `<div class="pv" id="pv" style="--n:${heads.length}">${heads.map(([h,k],i)=>`<span class="${i>=b?'dec':''}"><b>${h}</b><em>${k}</em></span>`).join('')}${'<i></i>'.repeat(heads.length)}<div class="cm ${hide?'f':''}" id="cm" style="--b:${b}"></div></div>`}
const PV_ENT=[['Milliers','M'],['Centaines','C'],['Dizaines','D'],['Unités','U'],['dixièmes','d'],['centièmes','c']];
const PV_MUL=[['Dizaines de mille','DM'],['Milliers','M'],['Centaines','C'],['Dizaines','D'],['Unités','U'],['dixièmes','d']];
const PV_LONG=[['km','km'],['hm','hm'],['dam','dam'],['m','m'],['dm','dm'],['cm','cm'],['mm','mm']];
// Droite graduée de min à max ; flèches [de, à, couleur, étiquette, hauteur].
function NL(min,max,arrows,labels,dot){
 const X=v=>40+(v-min)*560/(max-min),step=(max-min)>16?1:1;let t='';
 for(let v=min;v<=max;v+=step){const big=v%5===0;t+=`<line x1="${X(v)}" y1="${big?86:92}" x2="${X(v)}" y2="${big?114:108}" stroke="#e9b855" stroke-width="${v?2:3}"/>`;
  if(big||labels.includes(v))t+=`<text x="${X(v)}" y="136" fill="${labels.includes(v)&&!big?'#ffe08a':'#fff3cf'}" font-size="16" text-anchor="middle">${M(v)}</text>`;}
 const a=arrows.map(([f,to,c,l,h],i)=>{const mx=(X(f)+X(to))/2,cy=84-h;return `<path id="a${i+1}" class="draw" pathLength="1" d="M${X(f)} 84 Q ${mx} ${cy} ${X(to)} 84" fill="none" stroke="${c}" stroke-width="4" marker-end="url(#mqaAr)"/><text id="t${i+1}" class="f" x="${mx}" y="${84-h/2-8}" fill="${c}" font-size="17" text-anchor="middle">${l}</text>`}).join('');
 return `<svg viewBox="0 0 640 150" width="640" role="img" aria-label="Droite graduée"><defs><marker id="mqaAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs><line x1="28" y1="100" x2="612" y2="100" stroke="#e9b855" stroke-width="3"/>${t}${a}${dot!==undefined?`<circle id="pt" class="f" cx="${X(dot)}" cy="100" r="9" fill="#ffe08a"/>`:''}</svg>`;
}
// Barre de fraction : n parts, k coloriées.
function FB(n,k,y,label,id,color='#e9b855'){const W=440;return `<g ${id?`id="${id}" class="f"`:''}><text x="40" y="${y+33}" fill="#fff" font-size="20" text-anchor="middle">${label}</text>${Array.from({length:n},(_,i)=>`<rect x="${90+i*W/n}" y="${y}" width="${W/n}" height="46" fill="${i<k?color:'#0b2a52'}" stroke="#fff3cf" stroke-width="${n>6?1.5:3}"/>`).join('')}</g>`}
const TK=(n,cls='')=>Array.from({length:n},()=>`<span class="tk ${cls}">1</span>`).join('');
const CHIPS=(id,vals)=>`<div class="chips" id="${id}">${vals.map((v,i)=>`<b id="${id}${i}">${v}</b>`).join('')}</div>`;
// Tableau à deux lignes avec une ligne de flèches entre les deux.
function TAB(h1,h2,top,bot,arrows){return `<table class="t"><tr><th>${h1}</th>${top.map((v,i)=>`<td id="u${i}">${v}</td>`).join('')}</tr><tr class="ar"><td></td>${arrows.map((a,i)=>`<td class="f" id="k${i}">${a}</td>`).join('')}</tr><tr><th>${h2}</th>${bot.map((v,i)=>`<td id="v${i}">${v}</td>`).join('')}</tr></table>`}

/* ---------- Les rappels de cours ----------
   b : contenu du tableau ; s : diapos. Dans une diapo :
   c légende · q nouvel énoncé · on/off sélecteurs à afficher/masquer
   add/rm [sélecteur, classe] · set [sélecteur, html]
   digits [chiffres, colonne de départ] · move rangs (+ vers la droite) · zeros [colonnes] */
const L={
dev_double:{t:'Double développement',r:'Multiplie chaque terme de la première parenthèse par chaque terme de la seconde, puis regroupe les termes de même degré.',
 b:Q('(x + 3)(x + 2)')+LN('l1','x × x + x × 2 + 3 × x + 3 × 2')+LN('l2','x² + 2x + 3x + 6')+RES('x² + 5x + 6'),
 s:[{c:'Écris les quatre produits.',on:['#l1']},{c:'Calcule chaque produit. Attention aux signes !',on:['#l2']},{c:'Additionne 2x et 3x. Tu peux saisir <mark>x^2+5x+6</mark>.',on:['#rr']}]},
moyenne_effectifs:{t:'Moyenne avec effectifs',r:'Multiplie chaque valeur par son effectif, additionne les produits puis divise par l’effectif total.',
 b:Q('Deux 2 et un 5')+LN('l1','2 × 2 + 5 × 1 = 9')+LN('l2','9 ÷ (2 + 1) = 3')+RES('3'),
 s:[{c:'Calcule la somme des trois valeurs.',on:['#l1']},{c:'Divise par le nombre de valeurs.',on:['#l2']},{c:'Résultat <mark>3</mark>',on:['#rr']}]},
pcx2:{t:'Produit en croix décimal',r:'Les produits en diagonale sont égaux. Isole la valeur manquante puis arrondis au dixième si nécessaire.',
 b:Q('3/8 = ?/4')+LN('l1','8 × ? = 3 × 4')+LN('l2','? = 12 ÷ 8')+RES('1,5'),
 s:[{c:'Écris l’égalité des produits.',on:['#l1']},{c:'Divise les deux membres par 8.',on:['#l2']},{c:'Le numérateur manquant vaut <mark>1,5</mark>.',on:['#rr']}]},
probas_contraire:{t:'Événement contraire',r:'Un événement et son contraire ont des probabilités dont la somme vaut 1.',
 b:Q('P(A) = 1/4')+LN('l1','1 = 4/4')+LN('l2','P(non A) = 4/4 − 1/4')+RES('3/4'),
 s:[{c:'Écris 1 avec le même dénominateur.',on:['#l1']},{c:'Soustrais la probabilité connue.',on:['#l2']},{c:'Résultat <mark>3/4</mark>',on:['#rr']}]},
eq_niv4:{t:'Équations avec parenthèses',r:'Pour a(x + b) = c avec a non nul, divise par a puis soustrais b.',
 b:Q('3(x + 2) = 21')+LN('l1','x + 2 = 21 ÷ 3')+LN('l2','x = 7 − 2')+RES('x = 5'),
 s:[{c:'Divise les deux membres par 3.',on:['#l1']},{c:'Soustrais 2 aux deux membres.',on:['#l2']},{c:'Résultat <mark>x = 5</mark>',on:['#rr']}]},
geo_echelle:{t:'Échelles et agrandissements',r:'Multiplie la longueur par le coefficient. À l’échelle 1/100, 1 cm sur le plan représente 100 cm en réalité.',
 b:Q('6 cm agrandis 4 fois')+LN('l1','Longueur × coefficient')+LN('l2','6 × 4 = 24')+RES('24 cm'),
 s:[{c:'Repère le facteur d’agrandissement.',on:['#l1']},{c:'Multiplie en gardant la même unité.',on:['#l2']},{c:'Résultat <mark>24 cm</mark>',on:['#rr']}]},
pct_arrondi:{t:'Pourcentages arrondis',r:'Divise la partie par le total puis multiplie par 100. Arrondis seulement à la fin.',
 b:Q('7 sur 12')+LN('l1','7 ÷ 12 × 100 = 58,333…')+LN('l2','58,333… ≈ 58,33')+RES('58,33 %'),
 s:[{c:'Utilise la calculatrice.',on:['#l1']},{c:'Le troisième chiffre après la virgule est 3, conserve le centième.',on:['#l2']},{c:'Résultat <mark>58,33 %</mark>',on:['#rr']}]},
racine:{t:'Racines carrées',r:'La racine carrée de n est le nombre positif ou nul dont le carré vaut n.',
 b:Q('√50')+LN('l1','7² = 49 et 8² = 64')+LN('l2','√50 ≈ 7,071…')+RES('7,1'),
 s:[{c:'La racine est comprise entre 7 et 8.',on:['#l1']},{c:'Tape 50 puis √. Arrondis au dixième.',on:['#l2']},{c:'Résultat <mark>7,1</mark>',on:['#rr']}]},
pyth_verif:{t:'Triangle rectangle en A',r:'Le triangle est rectangle en A exactement quand AB² + AC² = BC². Le côté opposé à A est BC.',
 b:Q('AB = 3, AC = 4, BC = 5')+LN('l1','3² + 4² = 9 + 16 = 25')+LN('l2','5² = 25')+RES('Oui'),
 s:[{c:'Calcule la somme des carrés des côtés issus de A.',on:['#l1']},{c:'Compare avec le carré du côté opposé.',on:['#l2']},{c:'Résultat <mark>Oui</mark>',on:['#rr']}]},
eq_niv5:{t:'Équations à deux membres',r:'Regroupe les termes contenant x du même côté puis isole x.',
 b:Q('5x + 2 = 2x + 14')+LN('l1','3x + 2 = 14')+LN('l2','3x = 12')+RES('x = 4'),
 s:[{c:'Soustrais 2x des deux côtés.',on:['#l1']},{c:'Soustrais 2 puis divise par 3.',on:['#l2']},{c:'Résultat <mark>x = 4</mark>',on:['#rr']}]},
mix_rel:{t:'Priorités et relatifs',r:'Calcule les produits avant les additions et les soustractions.',
 b:Q('7 + (−3) × 4')+LN('l1','(−3) × 4 = −12')+LN('l2','7 + (−12) = −5')+RES('−5'),
 s:[{c:'Commence par la multiplication.',on:['#l1']},{c:'Ajoute ensuite le produit à 7.',on:['#l2']},{c:'Résultat <mark>−5</mark>',on:['#rr']}]},
notif_sci:{t:'Notation scientifique',r:'Écris le nombre sous la forme a × 10ⁿ avec 1 ≤ a < 10. Pour un nombre entre 0 et 1, l’exposant est négatif.',
 b:Q('0,0062')+LN('l1','6,2 × 0,001')+LN('l2','6,2 × 10⁻³')+RES('6,2e-3'),
 s:[{c:'Déplace la virgule de trois rangs vers la droite.',on:['#l1']},{c:'Compense avec la puissance de dix.',on:['#l2']},{c:'Résultat <mark>6,2e-3</mark>',on:['#rr']}]},
pourcentages:{t:'Proportions en %',r:'Divise la partie par le total puis multiplie par 100. Arrondis à l’unité si nécessaire.',
 b:Q('9 sur 12')+LN('l1','9 ÷ 12 = 0,75')+LN('l2','0,75 × 100 = 75')+RES('75 %'),
 s:[{c:'Quelle fraction du total représente la partie ?',on:['#l1']},{c:'Passe au pourcentage.',on:['#l2']},{c:'Résultat <mark>75 %</mark>',on:['#rr']}]},
probas:{t:'Jeu de 32 cartes',r:'Le jeu compte quatre familles de huit cartes, du 7 à l’as. Divise le nombre de cas favorables par 32.',
 b:Q('Tirer un cœur')+LN('l1','8 cœurs sur 32 cartes')+LN('l2','8/32 = 1/4')+RES('1/4'),
 s:[{c:'Compte les cartes qui conviennent.',on:['#l1']},{c:'Simplifie en divisant par 8.',on:['#l2']},{c:'Résultat <mark>1/4</mark>',on:['#rr']}]},
eq_niv3:{t:'Équations',r:'Dans ax + b = c, soustrais b aux deux membres puis divise par a si a est non nul.',
 b:Q('3x + 5 = 17')+LN('l1','3x = 17 − 5 = 12')+LN('l2','x = 12 ÷ 3')+RES('x = 4'),
 s:[{c:'Soustrais 5 des deux côtés.',on:['#l1']},{c:'Divise chaque membre par 3.',on:['#l2']},{c:'Résultat <mark>x = 4</mark>',on:['#rr']}]},
tables:{t:'Tables de multiplication',r:'<b>a × b = b × a</b> : l’ordre ne compte pas. Une table difficile se découpe : <b>7 × 8 = 5 × 8 + 2 × 8</b>.',
 b:Q('7 × 8 = ?')+(()=>{let d='';for(let r=0;r<7;r++)for(let c=0;c<8;c++)d+=`<circle cx="${20+c*30}" cy="${20+r*30}" r="10" fill="#fff3cf"/>`;
  return `<svg viewBox="0 0 250 220" width="250" role="img" aria-label="7 rangées de 8 points">${d}<rect id="g5" class="f" x="4" y="4" width="242" height="152" rx="10" fill="#e9b85533" stroke="#ffe08a" stroke-width="3"/><rect id="g2" class="f" x="4" y="162" width="242" height="54" rx="10" fill="#5aa2ff33" stroke="#7fb6ff" stroke-width="3"/></svg>`})()
  +LN('l1','<span class="t1">5 × 8 = 40</span> &nbsp; + &nbsp; <span class="t2">2 × 8 = 16</span>')+RES('7 × 8 = 56'),
 s:[{c:'7 × 8, c’est <mark>7 rangées de 8</mark> points.'},
  {c:'Les 5 premières rangées : <mark>5 × 8 = 40</mark>.',on:['#g5']},
  {c:'Il reste 2 rangées : <mark>2 × 8 = 16</mark>.',on:['#g2','#l1']},
  {c:'On additionne : 40 + 16 = <mark>56</mark>.',on:['#rr']},
  {c:'En tournant le dessin, on voit 8 rangées de 7 : <mark>8 × 7 = 7 × 8 = 56</mark>.'}]},

relatifs:{t:'Additions de relatifs',r:'<b>Même signe</b> : j’additionne les distances à zéro et je garde le signe. <b>Signes différents</b> : je soustrais les distances et je prends le signe du nombre le plus éloigné de zéro.',
 b:Q('(−7) + 12 = ?')+NL(-10,10,[[0,-7,'#e0605a','−7',40],[-7,5,'#5aa2ff','+12',96]],[-7],5)+RES('(−7) + 12 = 5'),
 s:[{c:'Sur la droite graduée, on part de <mark>0</mark>.'},
  {c:'<mark>(−7)</mark> : on recule de 7 graduations vers la gauche.',on:['#a1','#t1']},
  {c:'<mark>+ 12</mark> : on avance de 12 graduations vers la droite.',on:['#a2','#t2']},
  {c:'On arrive à <mark>5</mark>. Signes différents : 12 − 7 = 5, et 12 est le plus loin de zéro, donc le résultat est positif.',on:['#pt','#rr']},
  {c:'Même signe : 8 + 5 = 13 et on garde le signe −. Donc <mark>(−8) + (−5) = −13</mark>.',add:[['svg','dim']],set:[['#rr','(−8) + (−5) = <span style="color:#e0605a">−13</span>']]}]},

fractions:{t:'Fractions équivalentes',r:'On obtient une fraction égale en <b>multipliant le numérateur et le dénominateur par le même nombre</b>.',
 b:Q(`${F(3,4)} = ${F('<span class="hot">?</span>',12)}`)+`<svg viewBox="0 0 560 130" width="560" role="img" aria-label="Barres de fractions">${FB(4,3,8,'3/4')}${FB(12,9,76,'9/12','g12')}</svg>`
  +LN('l1','<span class="small">dénominateur : 4 × <mark>3</mark> = 12 &nbsp;·&nbsp; numérateur : 3 × <mark>3</mark> = 9</span>')+RES(`${F(3,4)} = ${F(9,12)}`),
 s:[{c:'<mark>3/4</mark> : on partage en 4 et on colorie 3 parts.'},
  {c:'Pour passer de 4 à 12, on multiplie le dénominateur par <mark>3</mark>.',on:['#l1']},
  {c:'On coupe chaque part en 3 : 12 parts. La surface coloriée est <mark>la même</mark>.',on:['#g12']},
  {c:'Le numérateur aussi est multiplié par 3 : <mark>3 × 3 = 9</mark>.',on:['#rr']},
  {c:'À retenir : <mark>× le même nombre</mark> en haut et en bas. Exemple : 5/6 = 25/30 (× 5).'}]},

conv_long:{t:'Conversions de longueurs',r:'Dans le tableau, le chiffre des <b>unités</b> va dans la colonne de l’unité de départ. La <b>virgule</b> se place juste après la colonne de l’unité demandée. On complète avec des 0.',
 b:Q('440 cm → m')+PV(PV_LONG,4,true)+RES('440 cm = 4,4 m'),
 s:[{c:'Le chiffre des unités de 440 (le 0) va dans la colonne <mark>cm</mark>.',digits:[['4','4','0'],3]},
  {c:'On veut des mètres : la virgule se place juste après la colonne <mark>m</mark>.',on:['#cm']},
  {c:'On lit 4,40 m. Le 0 à la fin ne sert à rien : <mark>4,4 m</mark>.',add:[['#pv .dg:last-child','dim']],on:['#rr']},
  {c:'Autre exemple : <mark>5,9 cm</mark>. Le 5 va en cm, le 9 (après la virgule) va en mm.',q:'5,9 cm → m',off:['#rr'],digits:[['5','9'],5]},
  {c:'On complète avec des 0 jusqu’à la colonne m : <mark>0,059 m</mark>.',zeros:[3,4],set:[['#rr','5,9 cm = 0,059 m']],on:['#rr']}]},

tableau_prop1:{t:'Tableaux — Niveau 1',r:'Dans un tableau de proportionnalité, on passe d’une ligne à l’autre en <b>multipliant toujours par le même nombre</b> : le coefficient.',
 b:Q('Complète le tableau')+TAB('Quantité','Prix (€)',[3,5],[12,'<span id="ans">?</span>'],['↓ × 4','↓ × 4'])+LN('l1','Coefficient : 12 ÷ 3 = <mark>4</mark>')+RES('5 × 4 = 20 €'),
 s:[{c:'Une colonne est complète : 3 objets coûtent 12 €.',add:[['#u0','hot'],['#v0','hot']]},
  {c:'On cherche le nombre qui fait passer de 3 à 12 : <mark>12 ÷ 3 = 4</mark>.',on:['#k0','#l1']},
  {c:'Le même coefficient marche pour toutes les colonnes.',on:['#k1'],rm:[['#u0','hot'],['#v0','hot']],add:[['#u1','hot']]},
  {c:'5 × 4 = <mark>20</mark>. Le prix cherché est 20 €.',set:[['#ans','20']],add:[['#v1','hot']],on:['#rr']}]},

etendue:{t:'Étendue d’une série',r:'<b>Étendue = plus grande valeur − plus petite valeur.</b>',
 b:Q('{120 ; 102 ; 130 ; 104 ; 105}')+CHIPS('e',[120,102,130,104,105])+LN('l1','<span class="t1">max = 130</span> &nbsp;·&nbsp; <span class="t2">min = 102</span>')+RES('130 − 102 = 28'),
 s:[{c:'On cherche la plus grande et la plus petite valeur de la série.'},
  {c:'La plus grande valeur : <mark>130</mark>.',add:[['#e2','hot']]},
  {c:'La plus petite valeur : <mark>102</mark>. Attention à ne pas la confondre avec 120 !',add:[['#e1','cold']],on:['#l1']},
  {c:'Étendue : 130 − 102 = <mark>28</mark>.',on:['#rr']},
  {c:'Avec des décimaux, compare chiffre par chiffre : dans {1,2 ; 1,01 ; 1,4}, le min est 1,01. Étendue : 1,4 − 1,01 = <mark>0,39</mark>.'}]},

probas_simples:{t:'Probabilités — Niveau 1',r:'<b>Probabilité = nombre d’issues favorables ÷ nombre total d’issues.</b> On l’écrit en fraction, simplifiée si possible.',
 b:Q('Sac : 3 rouges et 2 bleues. Tirer une rouge.')+`<div class="bag" id="bag">${'<span class="ball r" style="background:#d84b4b"></span>'.repeat(3)}${'<span class="ball b" style="background:#3f7fe0"></span>'.repeat(2)}</div>`+LN('l1','Issues possibles : <mark>5</mark> boules')+LN('l2','Issues favorables : <mark>3</mark> rouges')+RES(`P = ${F(3,5)}`),
 s:[{c:'Toutes les boules ont la même chance d’être tirées.'},
  {c:'Il y a <mark>5 boules</mark> en tout : 5 issues possibles.',on:['#l1']},
  {c:'On veut une rouge : <mark>3 issues favorables</mark>.',add:[['.ball.r','hot']],on:['#l2']},
  {c:'Probabilité : <mark>3/5</mark>. Dans le jeu, écris 3/5.',on:['#rr']},
  {c:'Autre sac : 2 vertes et 6 jaunes, tirer une verte : 2/8. On simplifie : <mark>2/8 = 1/4</mark>.',q:'Sac : 2 vertes et 6 jaunes. Tirer une verte.',off:['#l1','#l2'],set:[['#bag','<span class="ball hot" style="background:#3fae5c"></span><span class="ball hot" style="background:#3fae5c"></span>'+'<span class="ball" style="background:#e8c547"></span>'.repeat(6)],['#rr',`P = ${F(2,8)} = ${F(1,4)}`]]}]},

expressions:{t:'Calcul d’expressions',r:'On <b>remplace chaque lettre par sa valeur</b>, puis on respecte les priorités : <b>puissances</b>, puis <b>× et ÷</b>, puis <b>+ et −</b>. Rappel : 5a² = 5 × a², ab = a × b.',
 b:Q('a = 3 → 1 + 5a²')+LN('l1','1 + 5 × <span class="t1">3²</span>')+LN('l2','1 + <span class="t2">5 × 9</span>')+LN('l3','<span class="t3">1 + 45</span>')+RES('= 46'),
 s:[{c:'5a² veut dire <mark>5 × a²</mark>.'},
  {c:'On remplace <mark>a par 3</mark>.',on:['#l1']},
  {c:'D’abord la puissance : <mark>3² = 3 × 3 = 9</mark>.',on:['#l2']},
  {c:'Ensuite la multiplication : <mark>5 × 9 = 45</mark>.',on:['#l3']},
  {c:'Enfin l’addition : 1 + 45 = <mark>46</mark>.',on:['#rr']}]},

eq_niv1:{t:'Équations — Niveau 1',r:'Une équation est une <b>balance en équilibre</b>. On fait <b>la même opération des deux côtés</b> : on enlève ce qui est ajouté à x.',
 b:Q('x + 5 = 12')+`<div class="bal"><div class="pan"><span class="tk x">x</span>${TK(5,'l')}</div><div class="eqs">=</div><div class="pan">${TK(5,'r5')}${TK(7)}</div></div>`+LN('l1','− 5 des deux côtés','ln small')+RES('x = 7'),
 s:[{c:'À gauche : <mark>x</mark> et 5 jetons. À droite : 12 jetons. La balance est en équilibre.'},
  {c:'Pour garder l’équilibre, on retire <mark>5 jetons de chaque côté</mark>.',add:[['.tk.l','hl'],['.tk.r5','hl']],on:['#l1']},
  {c:'Il reste x tout seul à gauche…',add:[['.tk.l','out'],['.tk.r5','out']],q:'x = 12 − 5'},
  {c:'…et 7 jetons à droite : <mark>x = 7</mark>. Vérification : 7 + 5 = 12 ✓',on:['#rr']},
  {c:'Avec un moins, on ajoute : x − 4 = −2 donne x = −2 + 4 = <mark>2</mark>.',add:[['.bal','dim'],['#l1','dim']],q:'x − 4 = −2',set:[['#rr','x = −2 + 4 = 2']]}]},

mult10:{t:'Multiplier par 10, 100, 1 000',r:'<b>× 10, × 100, × 1 000</b> : chaque chiffre avance de <b>1, 2 ou 3 rangs</b> vers la gauche. On complète avec des 0.',
 b:Q('45 × 100 = ?')+PV(PV_MUL,5)+LN('l1','× 100 → 2 rangs vers la gauche ⬅⬅','ln small')+RES('45 × 100 = 4 500'),
 s:[{c:'On place 45 dans le tableau : le 5 dans la colonne des <mark>unités</mark>.',digits:[['4','5'],3]},
  {c:'× 100 : chaque chiffre avance de <mark>2 rangs</mark> vers la gauche.',on:['#l1'],move:-2},
  {c:'Les colonnes des dizaines et des unités sont vides : on écrit des <mark>0</mark>. 45 × 100 = <mark>4 500</mark>.',zeros:[3,4],on:['#rr']},
  {c:'Avec un nombre décimal : <mark>3,2 × 1 000</mark>. Le 3 est aux unités, le 2 aux dixièmes.',q:'3,2 × 1 000 = ?',off:['#rr','#l1'],digits:[['3','2'],4]},
  {c:'× 1 000 : 3 rangs vers la gauche, puis des 0 : <mark>3 200</mark>.',move:-3,zeros:[3,4],set:[['#l1','× 1 000 → 3 rangs vers la gauche ⬅⬅⬅'],['#rr','3,2 × 1 000 = 3 200']],on:['#l1','#rr']}]},

mult_rel:{t:'Multiplication de relatifs',r:'On multiplie les distances à zéro. <b>Signe : deux signes identiques → +, deux signes différents → −.</b>',
 b:Q('(−3) × (−4) = ?')+`<table class="t"><tr><th>×</th><th>+</th><th>−</th></tr><tr><th>+</th><td id="pp">+</td><td id="pm">−</td></tr><tr><th>−</th><td id="mp">−</td><td id="mm">+</td></tr></table>`+LN('l1','Distances : 3 × 4 = 12')+RES('(−3) × (−4) = 12'),
 s:[{c:'On commence par les nombres sans les signes : <mark>3 × 4 = 12</mark>.',on:['#l1']},
  {c:'Puis le signe : (−) × (−) donne <mark>+</mark>.',add:[['#mm','hot']]},
  {c:'Donc (−3) × (−4) = <mark>12</mark>.',on:['#rr']},
  {c:'Autre exemple : (−6) × 5. Distances : 6 × 5 = 30. Signes différents → <mark>−</mark>.',q:'(−6) × 5 = ?',rm:[['#mm','hot']],add:[['#mp','hot']],set:[['#l1','Distances : 6 × 5 = 30'],['#rr','(−6) × 5 = −30']]}]},

arrondir:{t:'Arrondir au dixième',r:'Pour arrondir au dixième, on regarde le chiffre des <b>centièmes</b> : <b>0 à 4</b> on garde, <b>5 à 9</b> on ajoute 1 au chiffre des dixièmes.',
 b:Q(F(3,7))+LN('l1','Calculatrice : 3 ÷ 7 = 0,<span id="d1">4</span><span id="d2">2</span>8571…')+LN('l2','2 &lt; 5 → on garde le 4')+RES('≈ 0,4'),
 s:[{c:'Une fraction, c’est une division : on tape <mark>3 ÷ 7</mark> à la calculatrice.',on:['#l1']},
  {c:'Le chiffre des <mark>dixièmes</mark> est 4.',add:[['#d1','hot']]},
  {c:'On regarde le chiffre suivant (les centièmes) : <mark>2</mark>.',add:[['#d2','cold']],on:['#l2']},
  {c:'2 est plus petit que 5 : on garde le 4. Résultat : <mark>0,4</mark>.',on:['#rr']},
  {c:'Autre exemple : 50 ÷ 23 = 2,173… Le chiffre suivant est 7 ≥ 5 : on monte à <mark>2,2</mark>.',q:F(50,23),set:[['#l1','Calculatrice : 50 ÷ 23 = 2,<span class="hot">1</span><span class="cold">7</span>3913…'],['#l2','7 ≥ 5 → le 1 devient 2'],['#rr','≈ 2,2']]}]},

carre:{t:'Calculer un carré',r:'<b>x² = x × x</b> (le nombre multiplié par lui-même). Attention : 7² n’est pas 7 × 2 !',
 b:Q('7² = ?')+(()=>{let d='';for(let r=0;r<7;r++)for(let c=0;c<7;c++)d+=`<rect x="${4+c*26}" y="${4+r*26}" width="22" height="22" rx="3" fill="#e9b855"/>`;return `<svg viewBox="0 0 190 190" width="190" role="img" aria-label="Carré de 7 sur 7" id="sq" class="f">${d}</svg>`})()+LN('l1','7² = 7 × 7')+RES('= 49'),
 s:[{c:'7² se lit « 7 au carré ».'},
  {c:'C’est l’aire d’un carré de côté 7 : <mark>7 × 7</mark>.',on:['#sq','#l1']},
  {c:'On compte 7 rangées de 7 : <mark>49</mark>. Et surtout pas 7 × 2 = 14 !',on:['#rr']},
  {c:'Avec un décimal, la calculatrice aide : <mark>2,5² = 2,5 × 2,5 = 6,25</mark>.',q:'2,5² = ?',off:['#sq'],set:[['#l1','2,5² = 2,5 × 2,5'],['#rr','= 6,25']]}]},

moyenne:{t:'Calcul de moyenne',r:'<b>Moyenne = somme des valeurs ÷ nombre de valeurs.</b>',
 b:Q('16 ; 18 ; 13 ; 12 ; 11')+(()=>{const v=[16,18,13,12,11];return `<svg viewBox="0 0 300 140" width="300" role="img" aria-label="Diagramme en barres">${v.map((x,i)=>`<rect x="${20+i*56}" y="${130-x*6}" width="40" height="${x*6}" fill="#5aa2ff"/><text x="${40+i*56}" y="${124-x*6}" fill="#fff" font-size="14" text-anchor="middle">${x}</text>`).join('')}<line id="mo" class="draw" pathLength="1" x1="8" y1="${130-14*6}" x2="292" y2="${130-14*6}" stroke="#ffe08a" stroke-width="4" stroke-dasharray="1"/></svg>`})()
  +LN('l1','Somme : 16 + 18 + 13 + 12 + 11 = <mark>70</mark>')+LN('l2','Nombre de valeurs : <mark>5</mark>')+RES('Moyenne : 70 ÷ 5 = 14'),
 s:[{c:'La moyenne, c’est la valeur qu’auraient toutes les barres si on les égalisait.'},
  {c:'On additionne toutes les valeurs : <mark>70</mark>.',on:['#l1']},
  {c:'On compte les valeurs : il y en a <mark>5</mark>.',on:['#l2']},
  {c:'70 ÷ 5 = <mark>14</mark>. La ligne dorée montre la moyenne.',on:['#rr','#mo']}]},

conversions2:{t:'Conversions masses, volumes, aires',r:'<b>Masses</b> : 1 kg = 1 000 g. <b>Volumes</b> : 1 L = 10 dL = 100 cL = 1 000 mL, et 1 dm³ = 1 L. <b>Aires</b> : 2 chiffres par unité, 1 m² = 100 dm² = 10 000 cm².',
 b:Q('3,5 kg → g')+`<div class="ladder" id="lad"><b>kg</b><b>hg</b><b>dag</b><b>g</b></div>`+LN('l1','kg → g : 3 rangs → × 1 000')+RES('3,5 kg = 3 500 g'),
 s:[{c:'Pour passer de kg à g, on descend de 3 unités : <mark>× 1 000</mark>.',add:[['#lad b','hot']],on:['#l1']},
  {c:'3,5 × 1 000 = <mark>3 500 g</mark>. Dans l’autre sens, on divise : 2 400 g = 2,4 kg.',on:['#rr']},
  {c:'Volumes : du L au mL, 3 rangs → × 1 000. <mark>2,5 L = 2 500 mL</mark> ; et 45 cL = 0,45 L.',q:'2,5 L → mL',off:['#rr'],set:[['#lad','<b>kL</b><b>hL</b><b>daL</b><b class="hot">L</b><b class="hot">dL</b><b class="hot">cL</b><b class="hot">mL</b>'],['#l1','L → mL : 3 rangs → × 1 000'],['#rr','2,5 L = 2 500 mL']]},
  {c:'',on:['#rr'],cap:'2,5 × 1 000 = <mark>2 500 mL</mark>. À retenir aussi : <mark>1 dm³ = 1 L</mark>.'},
  {c:'Aires : <mark>2 chiffres par unité</mark>. 1 m² = 100 dm² = 10 000 cm². Donc 4 m² = <mark>40 000 cm²</mark>.',q:'4 m² → cm²',set:[['#lad','<b class="hot">m²</b><b class="hot">dm²</b><b class="hot">cm²</b>'],['#l1','m² → cm² : 2 rangs × 2 chiffres → × 10 000'],['#rr','4 m² = 40 000 cm²']]}]},

angles:{t:'Angles dans un triangle',r:'<b>La somme des trois angles d’un triangle vaut 180°.</b>',
 b:Q('Angles : 90° et 40° → 3ᵉ ?')+`<svg viewBox="0 0 320 190" width="320" role="img" aria-label="Triangle"><path d="M30 170 L30 30 L290 170 Z" fill="#5aa2ff22" stroke="#fff3cf" stroke-width="3"/><path d="M30 148 h22 v22" fill="none" stroke="#ffe08a" stroke-width="3"/><text x="58" y="158" fill="#ffe08a" font-size="18">90°</text><path d="M30 62 A32 32 0 0 0 58 45" fill="none" stroke="#7fb6ff" stroke-width="3"/><text x="40" y="88" fill="#7fb6ff" font-size="18">40°</text><path d="M246 170 A44 44 0 0 1 252 150" fill="none" stroke="#5fd08a" stroke-width="3"/><text x="200" y="160" fill="#5fd08a" font-size="18" id="ang">?</text></svg>`
  +LN('l1','90 + 40 = 130')+LN('l2','180 − 130 = 50')+RES('3ᵉ angle : 50°'),
 s:[{c:'Les trois angles font toujours <mark>180°</mark> en tout.'},
  {c:'On additionne les deux angles connus : <mark>90 + 40 = 130</mark>.',on:['#l1']},
  {c:'Il manque : <mark>180 − 130 = 50</mark>.',on:['#l2']},
  {c:'Le troisième angle mesure <mark>50°</mark>.',set:[['#ang','50°']],on:['#rr']}]},

tableau_prop2:{t:'Tableaux — Niveau 2',r:'Le coefficient peut être <b>décimal</b> : on le trouve avec la calculatrice, <b>nombre du bas ÷ nombre du haut</b>, dans une colonne complète.',
 b:Q('Complète le tableau')+TAB('Quantité','Masse (kg)',[2,4],[3,'<span id="ans">?</span>'],['↓ × 1,5','↓ × 1,5'])+LN('l1','Coefficient : 3 ÷ 2 = <mark>1,5</mark>')+RES('4 × 1,5 = 6 kg'),
 s:[{c:'La colonne complète : 2 → 3.',add:[['#u0','hot'],['#v0','hot']]},
  {c:'Coefficient : <mark>3 ÷ 2 = 1,5</mark>. Ce n’est pas un entier, ce n’est pas grave !',on:['#k0','#l1']},
  {c:'On applique le même coefficient à l’autre colonne.',on:['#k1'],add:[['#u1','hot']]},
  {c:'4 × 1,5 = <mark>6</mark>. Virgule ou point sont acceptés dans la réponse.',set:[['#ans','6']],add:[['#v1','hot']],on:['#rr']}]},

pct_variation:{t:'Augmentation / diminution en %',r:'On calcule d’abord le <b>pourcentage de la valeur</b>, puis on l’<b>ajoute</b> (augmentation) ou on le <b>retire</b> (diminution).',
 b:Q('200 € augmenté de 10 %')+`<svg viewBox="0 0 440 60" width="440" role="img" aria-label="Barre"><rect x="0" y="10" width="360" height="40" fill="#5aa2ff"/><text x="180" y="37" fill="#fff" font-size="18" text-anchor="middle">200 €</text><g id="plus" class="f"><rect x="362" y="10" width="36" height="40" fill="#5fd08a"/><text x="380" y="37" fill="#071b39" font-size="15" text-anchor="middle">20</text></g></svg>`
  +LN('l1','10 % de 200 = 200 ÷ 10 = <mark>20</mark>')+LN('l2','Augmentation : 200 + 20')+RES('= 220 €'),
 s:[{c:'D’abord, combien valent <mark>10 %</mark> de 200 € ?'},
  {c:'10 %, c’est diviser par 10 : <mark>20 €</mark>.',on:['#l1','#plus']},
  {c:'« Augmenté » : on <mark>ajoute</mark> les 20 €.',on:['#l2']},
  {c:'Résultat : <mark>220 €</mark>.',on:['#rr']},
  {c:'« Diminué de 25 % » : 25 % de 80 = 80 ÷ 4 = 20, puis on retire : 80 − 20 = <mark>60 kg</mark>.',q:'80 kg diminué de 25 %',off:['#plus'],set:[['#l1','25 % de 80 = 80 ÷ 4 = <mark>20</mark>'],['#l2','Diminution : 80 − 20'],['#rr','= 60 kg']]}]},

probas_des:{t:'Probabilités — Niveau 2',r:'Un dé a <b>6 issues</b>. Avec deux dés, il y a <b>6 × 6 = 36 issues</b>. Probabilité = favorables ÷ total. Impossible : <b>0</b> ; certain : <b>1</b>.',
 b:Q('1 dé : obtenir un nombre pair')+`<div class="die">${[1,2,3,4,5,6].map(n=>`<b class="${n%2?'':'ev'}">${n}</b>`).join('')}</div>`
  +`<div class="dice f" id="dg"><span class="h">+</span>${[1,2,3,4,5,6].map(n=>`<span class="h">${n}</span>`).join('')}${[1,2,3,4,5,6].map(a=>`<span class="h">${a}</span>`+[1,2,3,4,5,6].map(b=>`<span class="${a+b===7?'s7':''}">${a+b}</span>`).join('')).join('')}</div>`
  +RES(`P = ${F(3,6)} = ${F(1,2)}`),
 s:[{c:'Un dé a 6 faces : <mark>6 issues</mark> possibles.'},
  {c:'Les nombres pairs : 2, 4 et 6 → <mark>3 issues favorables</mark>.',add:[['.die .ev','hot']]},
  {c:'P = 3/6, qu’on simplifie : <mark>1/2</mark>.',on:['#rr']},
  {c:'Avec <mark>2 dés</mark>, on fait le tableau des sommes : 36 cases.',q:'2 dés : somme = 7',off:['#rr'],set:[['.die','']],on:['#dg']},
  {c:'La somme 7 apparaît <mark>6 fois</mark> : P = 6/36 = <mark>1/6</mark>.',add:[['.s7','hot']],set:[['#rr',`P = ${F(6,36)} = ${F(1,6)}`]],on:['#rr']}]},

reductions:{t:'Réductions d’expressions',r:'On regroupe seulement les termes de la <b>même famille</b> : les x² ensemble, les x ensemble, les nombres ensemble. <b>x² et x ne se mélangent pas.</b>',
 b:Q('<span id="a">3x²</span> + <span id="b">x</span> + <span id="c">x²</span> + <span id="d">5x</span> + <span id="e">8</span>')+LN('l1','<span class="t1">3x² + x² = 4x²</span>')+LN('l2','<span class="t2">x + 5x = 6x</span>')+LN('l3','<span class="t3">8 reste 8</span>')+RES('4x² + 6x + 8'),
 s:[{c:'On repère les familles de termes.'},
  {c:'Famille des <mark>x²</mark> : 3x² + 1x² = 4x².',add:[['#a','hot'],['#c','hot']],on:['#l1']},
  {c:'Famille des <mark>x</mark> : 1x + 5x = 6x.',add:[['#b','cold'],['#d','cold']],on:['#l2']},
  {c:'Les nombres seuls : <mark>8</mark>.',on:['#l3']},
  {c:'Résultat : <mark>4x² + 6x + 8</mark>. Pour taper ², utilise Alt + 2 ou écris x^2.',on:['#rr']}]},

eq_niv2:{t:'Équations — Niveau 2',r:'Si x est <b>multiplié</b> par un nombre, on <b>divise les deux côtés</b> par ce nombre.',
 b:Q('3x = 12')+`<div class="bal"><div class="pan"><span class="tk x">x</span><span class="tk x">x</span><span class="tk x">x</span></div><div class="eqs">=</div><div class="pan" id="R"><span class="grp" id="g1">${TK(4)}</span><span class="grp" id="g2">${TK(4)}</span><span class="grp" id="g3">${TK(4)}</span></div></div>`+LN('l1','÷ 3 des deux côtés','ln small')+RES('x = 4'),
 s:[{c:'3x, c’est <mark>3 fois x</mark>. Trois x pèsent autant que 12 jetons.'},
  {c:'On partage chaque côté en <mark>3 parts égales</mark>.',on:['#g1','#g2','#g3','#l1']},
  {c:'Un x pèse 4 jetons : <mark>x = 12 ÷ 3 = 4</mark>.',on:['#rr']},
  {c:'Avec un négatif : 3x = −12 donne x = −12 ÷ 3 = <mark>−4</mark>. Vérification : 3 × (−4) = −12 ✓',add:[['.bal','dim'],['#l1','dim']],q:'3x = −12',set:[['#rr','x = −4']]}]},

eq_niv7:{t:'Équations — Niveau 7',r:'On défait les opérations <b>dans l’ordre inverse</b> : d’abord le + ou le −, ensuite la division (on multiplie).',
 b:Q('x / 4 + 3 = 5')+LN('l1','− 3 des deux côtés : &nbsp;<mark>x / 4 = 2</mark>')+LN('l2','× 4 des deux côtés : &nbsp;<mark>x = 8</mark>')+RES('x = 8')+LN('l3','Vérification : 8 / 4 + 3 = 2 + 3 = 5 ✓','ln small'),
 s:[{c:'x est d’abord divisé par 4, puis on ajoute 3. On défait <mark>à l’envers</mark>.'},
  {c:'On enlève le +3 : <mark>− 3</mark> des deux côtés. 5 − 3 = 2.',on:['#l1']},
  {c:'On enlève le ÷ 4 : <mark>× 4</mark> des deux côtés. 2 × 4 = 8.',on:['#l2']},
  {c:'Solution : <mark>x = 8</mark>.',on:['#rr']},
  {c:'On vérifie toujours en remplaçant x par la solution.',on:['#l3']}]},

div10:{t:'Diviser par 10, 100, 1 000',r:'<b>÷ 10, ÷ 100, ÷ 1 000</b> : chaque chiffre recule de <b>1, 2 ou 3 rangs</b> vers la droite. On complète avec des 0 si besoin.',
 b:Q('3 750 ÷ 100 = ?')+PV(PV_ENT,4)+LN('l1','÷ 100 → 2 rangs vers la droite ➜➜','ln small')+RES('3 750 ÷ 100 = 37,5'),
 s:[{c:'On place 3 750 : le chiffre des unités (0) va dans la colonne <mark>Unités</mark>, juste avant la virgule ●.',digits:[['3','7','5','0'],0]},
  {c:'÷ 100 : chaque chiffre recule de <mark>2 rangs</mark> vers la droite. La virgule ● ne bouge pas.',on:['#l1'],move:2},
  {c:'On lit 37,50. Le 0 à la fin ne sert à rien : <mark>37,5</mark>.',add:[['#pv .dg:last-child','dim']],on:['#rr']},
  {c:'Autre exemple : <mark>72 ÷ 100</mark>. Le 2 va dans la colonne Unités.',q:'72 ÷ 100 = ?',off:['#l1','#rr'],digits:[['7','2'],2]},
  {c:'2 rangs vers la droite. La colonne des unités est vide : on écrit <mark>0</mark>. Résultat : <mark>0,72</mark>.',on:['#l1','#rr'],move:2,zeros:[3],set:[['#rr','72 ÷ 100 = 0,72']]}]},

sub_rel:{t:'Soustraction de relatifs',r:'<b>Soustraire un nombre, c’est ajouter son opposé.</b> a − b = a + (opposé de b).',
 b:Q('(−4) − 6 = ?')+LN('l1','= (−4) + (−6)')+NL(-12,4,[[0,-4,'#e0605a','−4',40],[-4,-10,'#5aa2ff','−6',70]],[-4,-10],-10)+RES('= −10'),
 s:[{c:'On transforme la soustraction : <mark>− 6</mark> devient <mark>+ (−6)</mark>.',on:['#l1']},
  {c:'On part de 0 et on recule de 4.',on:['#a1','#t1']},
  {c:'On ajoute −6 : on recule encore de 6.',on:['#a2','#t2']},
  {c:'On arrive à <mark>−10</mark>.',on:['#pt','#rr']},
  {c:'Attention aux deux moins : 5 − (−3) = 5 + 3 = <mark>8</mark>.',add:[['svg','dim']],q:'5 − (−3) = ?',set:[['#l1','= 5 + (+3)'],['#rr','= 8']]}]},

add_frac:{t:'Addition de fractions',r:'On additionne les numérateurs <b>seulement si les dénominateurs sont égaux</b>. Sinon, on met d’abord les fractions <b>au même dénominateur</b>.',
 b:Q(`${F(1,5)} + ${F(1,5)} = ?`)+`<svg viewBox="0 0 560 64" width="560" id="fb">${FB(5,2,8,'2/5')}</svg>`+LN('l1','')+LN('l2','')+RES(`= ${F(2,5)}`),
 s:[{c:'Même dénominateur : on additionne les numérateurs. 1 cinquième + 1 cinquième = <mark>2 cinquièmes</mark>.',on:['#rr']},
  {c:'Dénominateurs différents : 1/5 + 1/3. On cherche un dénominateur commun : <mark>5 × 3 = 15</mark>.',q:`${F(1,5)} + ${F(1,3)} = ?`,off:['#rr'],set:[['#fb',''],['#l1',`${F(1,5)} = ${F(3,15)} &nbsp;&nbsp; ${F(1,3)} = ${F(5,15)}`]],on:['#l1']},
  {c:'Maintenant on peut additionner : 3/15 + 5/15 = <mark>8/15</mark>.',set:[['#l2',`${F(3,15)} + ${F(5,15)}`],['#rr',`= ${F(8,15)}`]],on:['#l2','#rr']},
  {c:'Avec un entier : 7 = 28/4. Donc 7 + 1/4 = 28/4 + 1/4 = <mark>29/4</mark>. Écris ta réponse comme 29/4.',q:`7 + ${F(1,4)} = ?`,set:[['#l1',`7 = ${F(28,4)}`],['#l2',`${F(28,4)} + ${F(1,4)}`],['#rr',`= ${F(29,4)}`]]}]},

mediane:{t:'Médiane d’une série',r:'On <b>range les valeurs dans l’ordre</b>. La médiane est la valeur <b>du milieu</b>. Si le nombre de valeurs est pair : la moyenne des deux valeurs du milieu.',
 b:Q('{3 ; 7 ; 5 ; 1 ; 9}')+CHIPS('m',[3,7,5,1,9])+`<div class="f up" id="l1">${CHIPS('s',[1,3,5,7,9])}</div>`+RES('Médiane = 5'),
 s:[{c:'Les valeurs ne sont pas rangées.'},
  {c:'On les <mark>range dans l’ordre croissant</mark>.',add:[['#m b','dim']],on:['#l1']},
  {c:'5 valeurs : celle du milieu est la 3ᵉ → <mark>5</mark>. Il y a 2 valeurs de chaque côté.',add:[['#s2','hot']],on:['#rr']},
  {c:'6 valeurs : deux valeurs au milieu, 6 et 8. Médiane = (6 + 8) ÷ 2 = <mark>7</mark>.',q:'{2 ; 6 ; 4 ; 8 ; 10 ; 12}',set:[['#m',[2,6,4,8,10,12].map(v=>`<b class="dim">${v}</b>`).join('')],['#l1',CHIPS('t',[2,4,6,8,10,12])],['#rr','Médiane = (6 + 8) ÷ 2 = 7']],add:[['#t2','hot'],['#t3','hot']]}]},

geo_aire:{t:'Géométrie — Niveau 3',r:'<b>Aire d’un triangle = base × hauteur ÷ 2.</b> Le triangle est la moitié d’un rectangle.',
 b:Q('Triangle : base 6 cm, hauteur 4 cm')+(()=>{let g='';for(let c=0;c<=6;c++)g+=`<line x1="${20+c*44}" y1="10" x2="${20+c*44}" y2="186" stroke="#ffffff22"/>`;for(let r=0;r<=4;r++)g+=`<line x1="20" y1="${10+r*44}" x2="284" y2="${10+r*44}" stroke="#ffffff22"/>`;
  return `<svg viewBox="0 0 310 220" width="310" role="img" aria-label="Triangle dans un rectangle">${g}<rect id="rect" class="f" x="20" y="10" width="264" height="176" fill="#5aa2ff22" stroke="#7fb6ff" stroke-width="3" stroke-dasharray="8 6"/><path d="M20 186 L152 10 L284 186 Z" fill="#e9b85566" stroke="#ffe08a" stroke-width="3"/><line x1="152" y1="10" x2="152" y2="186" stroke="#5fd08a" stroke-width="3" stroke-dasharray="6 5"/><text x="152" y="210" fill="#fff" font-size="16" text-anchor="middle">base 6 cm</text><text x="160" y="110" fill="#5fd08a" font-size="16">h = 4</text></svg>`})()
  +LN('l1','Rectangle : 6 × 4 = 24 cm²')+RES('Triangle : 24 ÷ 2 = 12 cm²'),
 s:[{c:'La hauteur part du sommet et tombe à angle droit sur la base.'},
  {c:'Le triangle tient dans un rectangle de 6 sur 4.',on:['#rect']},
  {c:'Aire du rectangle : <mark>6 × 4 = 24 cm²</mark>.',on:['#l1']},
  {c:'Le triangle en occupe exactement <mark>la moitié</mark> : 24 ÷ 2 = <mark>12 cm²</mark>.',on:['#rr']}]},

pct_simples:{t:'Pourcentages simples',r:'<b>50 %</b> = la moitié (÷ 2) · <b>25 %</b> = le quart (÷ 4) · <b>10 %</b> = ÷ 10 · <b>1 %</b> = ÷ 100.',
 b:Q('25 % de 60')+`<svg viewBox="0 0 440 70" width="440" role="img" aria-label="Barre en quatre quarts">${[0,1,2,3].map(i=>`<rect id="p${i}" x="${i*110}" y="10" width="110" height="44" fill="#0b2a52" stroke="#fff3cf" stroke-width="2" style="transition:.5s"/>`).join('')}<text x="220" y="39" fill="#fff" font-size="18" text-anchor="middle">60</text></svg>`
  +LN('l1','25 % = un quart → 60 ÷ 4')+RES('= 15'),
 s:[{c:'25 %, c’est <mark>un quart</mark> : on partage en 4.'},
  {c:'Un quart de 60 : <mark>60 ÷ 4 = 15</mark>.',set:[['#p0','']],add:[['#p0','fq']],on:['#l1','#rr']},
  {c:'Pour 30 % : 10 % de 90 = 9, donc 30 % = 3 × 9 = <mark>27</mark>.',q:'30 % de 90',rm:[['#p0','fq']],set:[['#l1','10 % de 90 = 9 → 30 % = 3 × 9'],['#rr','= 27']]},
  {c:'Pour 75 % : 3 quarts. 75 % de 80 = 3 × 20 = <mark>60</mark>. Et 5 % = la moitié de 10 %.',q:'75 % de 80',add:[['#p0','fq'],['#p1','fq'],['#p2','fq']],set:[['#l1','25 % de 80 = 20 → 75 % = 3 × 20'],['#rr','= 60']]}]},

dev_simple:{t:'Développement simple',r:'<b>k(a + b) = k × a + k × b</b> : on multiplie <b>chaque terme</b> de la parenthèse par le facteur devant.',
 b:Q('<span class="t1">3</span>(x + 2)')+LN('l1','<span class="t1">3</span> × x + <span class="t1">3</span> × 2')+RES('= 3x + 6'),
 s:[{c:'Le 3 devant la parenthèse multiplie <mark>tout</mark> ce qu’il y a dedans.'},
  {c:'3 multiplie x, <mark>et</mark> 3 multiplie 2.',on:['#l1']},
  {c:'On calcule : <mark>3x + 6</mark>.',on:['#rr']},
  {c:'Avec un facteur négatif, attention aux signes : −2 × 3 = −6, donc <mark>−2x − 6</mark>.',q:'<span class="t1">−2</span>(x + 3)',set:[['#l1','<span class="t1">−2</span> × x + (<span class="t1">−2</span>) × 3'],['#rr','= −2x − 6']]},
  {c:'Avec x devant : 2x × x = 2x². Donc <mark>2x² − 10x</mark> (tape 2x^2-10x ou 2x²-10x).',q:'<span class="t1">2x</span>(x − 5)',set:[['#l1','<span class="t1">2x</span> × x − <span class="t1">2x</span> × 5'],['#rr','= 2x² − 10x']]}]},

divisibilite:{t:'Critères de divisibilité',r:'Par <b>2</b> : dernier chiffre pair · par <b>5</b> : finit par 0 ou 5 · par <b>3</b> : somme des chiffres dans la table de 3 · par <b>9</b> : somme dans la table de 9 · par <b>4</b> : les deux derniers chiffres forment un multiple de 4.',
 b:Q('348 est divisible par 3 ?')+LN('l1','3 + 4 + 8 = <mark>15</mark>')+LN('l2','15 = 3 × 5 → dans la table de 3')+RES('Oui'),
 s:[{c:'Pour 3, on <mark>additionne les chiffres</mark> du nombre.',on:['#l1']},
  {c:'15 est dans la table de 3.',on:['#l2']},
  {c:'Donc 348 est divisible par 3 : réponds <mark>oui</mark>.',on:['#rr']},
  {c:'847 par 3 ? 8 + 4 + 7 = 19, pas dans la table de 3 : <mark>non</mark>.',q:'847 est divisible par 3 ?',set:[['#l1','8 + 4 + 7 = <mark>19</mark>'],['#l2','19 n’est pas dans la table de 3'],['#rr','Non']]},
  {c:'Par 4, on regarde les deux derniers chiffres : 72 = 4 × 18 → <mark>oui</mark>.',q:'572 est divisible par 4 ?',set:[['#l1','Les deux derniers chiffres : <mark>72</mark>'],['#l2','72 = 4 × 18'],['#rr','Oui']]}]},

problemes_conv:{t:'Problèmes de conversion',r:'Repère l’<b>unité de départ</b> et l’<b>unité demandée</b>. Vers une unité plus petite, le nombre <b>grandit</b> (×) ; vers une plus grande, il <b>diminue</b> (÷).',
 b:Q('Une planche mesure 2,5 m. Longueur en cm ?')+`<div class="ladder" id="lad"><b>km</b><b>hm</b><b>dam</b><b id="la">m</b><b id="lb">dm</b><b id="lc">cm</b><b>mm</b></div>`+LN('l1','m → cm : 2 rangs → × 100')+RES('2,5 × 100 = 250 cm'),
 s:[{c:'Départ : <mark>m</mark>. Demandé : <mark>cm</mark>.',add:[['#la','hot'],['#lc','hot']]},
  {c:'De m à cm, on descend de 2 rangs : <mark>× 100</mark>.',add:[['#lb','hot']],on:['#l1']},
  {c:'2,5 × 100 = <mark>250 cm</mark>. Plus petite unité → plus grand nombre.',on:['#rr']},
  {c:'750 g en kg : on monte de 3 rangs, donc ÷ 1 000 : <mark>0,75 kg</mark>.',q:'Un colis pèse 750 g. Masse en kg ?',set:[['#lad','<b class="hot">kg</b><b class="hot">hg</b><b class="hot">dag</b><b class="hot">g</b>'],['#l1','g → kg : 3 rangs → ÷ 1 000'],['#rr','750 ÷ 1 000 = 0,75 kg']]}]},

perimetres:{t:'Périmètres de figures',r:'Le <b>périmètre</b> est la longueur du tour. Rectangle : <b>2 × (L + l)</b> · carré : <b>4 × côté</b>.',
 b:Q('Rectangle : L = 8 cm, l = 3 cm')+`<div id="fig"><svg viewBox="0 0 320 150" width="320" role="img" aria-label="Rectangle"><rect x="30" y="20" width="256" height="96" fill="#5aa2ff22" stroke="#fff3cf33" stroke-width="2"/><path id="tour" class="draw" pathLength="1" d="M30 20 H286 V116 H30 Z" fill="none" stroke="#ffe08a" stroke-width="5"/><text x="158" y="14" fill="#fff" font-size="16" text-anchor="middle">8 cm</text><text x="158" y="138" fill="#fff" font-size="16" text-anchor="middle">8 cm</text><text x="292" y="73" fill="#fff" font-size="16">3 cm</text><text x="24" y="73" fill="#fff" font-size="16" text-anchor="end">3</text></svg></div>`
  +LN('l1','8 + 3 + 8 + 3 = 22')+LN('l2','ou 2 × (8 + 3) = 2 × 11 = 22','ln small')+RES('P = 22 cm'),
 s:[{c:'Le périmètre, c’est le <mark>tour complet</mark> de la figure.'},
  {c:'On fait le tour : 8 + 3 + 8 + 3.',on:['#tour','#l1']},
  {c:'Plus rapide : <mark>2 × (L + l)</mark> = 2 × 11.',on:['#l2']},
  {c:'Le périmètre vaut <mark>22 cm</mark>.',on:['#rr']},
  {c:'Pour un carré, les 4 côtés sont égaux : côté 4 cm → P = 4 × 4 = <mark>16 cm</mark>.',q:'Carré : côté = 4 cm',set:[['#fig','<svg viewBox="0 0 320 150" width="320" role="img" aria-label="Carré"><rect x="105" y="15" width="110" height="110" fill="#5aa2ff22" stroke="#ffe08a" stroke-width="5"/><text x="160" y="10" fill="#fff" font-size="16" text-anchor="middle">4 cm</text><text x="160" y="145" fill="#fff" font-size="16" text-anchor="middle">4 cm</text><text x="222" y="75" fill="#fff" font-size="16">4 cm</text><text x="98" y="75" fill="#fff" font-size="16" text-anchor="end">4 cm</text></svg>'],['#l1','4 + 4 + 4 + 4 = 16'],['#l2','ou 4 × 4 = 16'],['#rr','P = 16 cm']]}]},

effectif_total:{t:'Effectif total',r:'L’<b>effectif total</b> est la <b>somme des effectifs</b> (combien de personnes ou d’objets en tout). On n’additionne pas les valeurs !',
 b:Q('Effectif total ?')+TAB('Notes','Effectifs',[8,10,12],[3,5,2],['','',''])+LN('l1','3 + 5 + 2')+RES('Effectif total = 10'),
 s:[{c:'La 1ʳᵉ ligne donne les <mark>valeurs</mark> (les notes), la 2ᵉ les <mark>effectifs</mark> (combien d’élèves).'},
  {c:'On ne s’occupe que de la ligne des effectifs.',add:[['#u0','dim'],['#u1','dim'],['#u2','dim'],['#v0','hot'],['#v1','hot'],['#v2','hot']]},
  {c:'On additionne : 3 + 5 + 2.',on:['#l1']},
  {c:'Il y a <mark>10</mark> élèves en tout.',on:['#rr']}]},

tableau_prop3:{t:'Tableaux — Niveau 3',r:'<b>Passage à l’unité</b> : on calcule le prix d’un objet, puis on multiplie. <b>Produit en croix</b> : ? = (les deux nombres en diagonale multipliés) ÷ le 3ᵉ.',
 b:Q('Complète le tableau')+TAB('Quantité','Prix (€)',[3,7],[12,'<span id="ans">?</span>'],['',''])+LN('l1','1 objet : 12 ÷ 3 = <mark>4 €</mark>')+LN('l2','7 objets : 7 × 4 = <mark>28 €</mark>')+LN('l3','Produit en croix : 7 × 12 ÷ 3 = 28','ln small')+RES('? = 28'),
 s:[{c:'3 objets coûtent 12 €. Combien coûtent 7 objets ?',add:[['#u0','hot'],['#v0','hot']]},
  {c:'Passage à l’unité : <mark>1 objet coûte 12 ÷ 3 = 4 €</mark>.',on:['#l1']},
  {c:'Donc 7 objets : <mark>7 × 4 = 28 €</mark>.',on:['#l2'],set:[['#ans','28']],add:[['#v1','hot']]},
  {c:'Autre méthode, le produit en croix : 7 × 12 ÷ 3 = <mark>28</mark>. Même résultat !',on:['#l3','#rr']}]},
frac_nombre:{t:'Fraction d’un nombre',r:'Divise par le dénominateur, puis multiplie par le numérateur.',
 b:Q('Les deux tiers de 18')+LN('l1','18 ÷ 3 = 6')+LN('l2','6 × 2 = 12')+RES('12'),
 s:[{c:'Trouve la valeur d’un tiers.',on:['#l1']},{c:'Prends deux parts.',on:['#l2']},{c:'Résultat <mark>12</mark>',on:['#rr']}]},
mult_frac:{t:'Multiplication de fractions',r:'Multiplie les numérateurs entre eux et les dénominateurs entre eux.',
 b:Q('1/2 × 3/4')+LN('l1','1 × 3 = 3')+LN('l2','2 × 4 = 8')+RES('3/8'),
 s:[{c:'Calcule le numérateur.',on:['#l1']},{c:'Calcule le dénominateur.',on:['#l2']},{c:'Résultat <mark>3/8</mark>',on:['#rr']}]},
aires:{t:'Aires de figures',r:'Pour un rectangle, multiplie longueur et largeur. Pour un triangle, calcule (base × hauteur) ÷ 2. Pour un disque, calcule π × rayon².',
 b:Q('Triangle de base 8 cm et de hauteur 5 cm')+LN('l1','8 × 5 = 40')+LN('l2','40 ÷ 2 = 20')+RES('20 cm²'),
 s:[{c:'Calcule l’aire du rectangle de mêmes dimensions.',on:['#l1']},{c:'Le triangle occupe la moitié de cette aire.',on:['#l2']},{c:'Résultat <mark>20 cm²</mark>',on:['#rr']}]},
geo_angles:{t:'Angles associés',r:'Deux angles complémentaires font 90° au total. Deux angles supplémentaires font 180°.',
 b:Q('Quel est le complément de 35° ?')+LN('l1','35° + ? = 90°')+LN('l2','90° − 35° = 55°')+RES('55°'),
 s:[{c:'Cherche le total à atteindre.',on:['#l1']},{c:'Soustrais l’angle connu.',on:['#l2']},{c:'Résultat <mark>55°</mark>',on:['#rr']}]},
chaine_rel:{t:'Enchaînements de relatifs',r:'Soustraire un nombre revient à ajouter son opposé.',
 b:Q('−8 + 5 − (−3)')+LN('l1','−8 + 5 + 3')+LN('l2','−3 + 3 = 0')+RES('0'),
 s:[{c:'Remplace la soustraction par une addition.',on:['#l1']},{c:'Calcule de gauche à droite.',on:['#l2']},{c:'Résultat <mark>0</mark>',on:['#rr']}]}
};
// Alias : la Cour des Savoirs et la Cité des Nuages utilisent les mêmes clés que le catalogue.
L.add_rel=L.relatifs;L.frac_equiv=L.fractions;L.mult=L.tables;

/* ---------- Lecteur ---------- */
let root,cur,idx=0,opener=null,pend=[];
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll('.board '+s)];
function build(){
 root=document.createElement('div');root.id='mqAide';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','mqaTitle');
 root.innerHTML=`<div class="card"><div class="top"><div style="font-size:30px" aria-hidden="true">📜</div><h3 id="mqaTitle"></h3><button type="button" class="x" data-a="close" aria-label="Fermer l’aide">✕</button></div>
 <div class="rule"></div><div class="stage"><button type="button" class="side sp" data-a="prev" aria-label="Diapo précédente">❮</button><div class="board" aria-live="polite"></div><button type="button" class="side sn" data-a="next" aria-label="Diapo suivante">❯</button></div>
 <div class="cap" aria-live="polite"></div><div class="bar"><button type="button" data-a="prev" class="bp">◀ Précédent</button><button type="button" data-a="next" class="bn">Suivant ▶</button><div class="dots" role="group" aria-label="Aller à une diapo"></div><button type="button" data-a="again">↻ Revoir</button><button type="button" class="go" data-a="close">⚔ J’ai compris</button></div></div>`;
 root.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;
  if(e.target===root||a==='close')close();else if(a==='prev')go(idx-1);else if(a==='next')go(idx+1);else if(a==='again')go(0,true);
  const dots=$('.dots');if(e.target.parentNode===dots)go([...dots.children].indexOf(e.target));});
 root.addEventListener('keydown',e=>{e.stopPropagation();
  if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowRight')go(idx+1);else if(e.key==='ArrowLeft')go(idx-1);
  else if(e.key==='Tab'){const f=[...root.querySelectorAll('button:not(:disabled)')];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
 root.addEventListener('keyup',e=>e.stopPropagation());root.addEventListener('keypress',e=>e.stopPropagation());
 let sx=null;const bd=$('.board');
 bd.addEventListener('pointerdown',e=>{sx=e.clientX});
 bd.addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(d<-40)go(idx+1);else if(d>40)go(idx-1)});
}
function apply(s,instant){
 const later=(f,ms)=>instant?f():pend.push(setTimeout(f,ms));
 if(s.q!==undefined)$('#qq').innerHTML=s.q;
 if(s.digits){$$('.dg').forEach(e=>e.remove());const [ds,st]=s.digits;ds.forEach((d,i)=>{const e=document.createElement('div');e.className='dg';e.textContent=d;e.dataset.c=st+i;e.style.setProperty('--c',st+i);$('#pv').append(e)})}
 if(s.move)$$('.dg:not(.z)').forEach(e=>{const c=+e.dataset.c+s.move;e.dataset.c=c;e.style.setProperty('--c',c)});
 (s.set||[]).forEach(([sel,h])=>$$(sel).forEach(e=>e.innerHTML=h));
 (s.off||[]).forEach(sel=>$$(sel).forEach(e=>e.classList.remove('on')));
 (s.rm||[]).forEach(([sel,c])=>$$(sel).forEach(e=>e.classList.remove(c)));
 (s.add||[]).forEach(([sel,c])=>$$(sel).forEach(e=>e.classList.add(c)));
 if(s.zeros)s.zeros.forEach(c=>{const z=document.createElement('div');z.className='dg z';z.textContent='0';z.style.setProperty('--c',c);$('#pv').append(z);later(()=>z.classList.add('on'),s.move?1000:200)});
 const ons=(s.on||[]).flatMap(sel=>$$(sel));
 if(s.move&&!instant)later(()=>ons.forEach(e=>e.classList.add('on')),1000);else ons.forEach(e=>e.classList.add('on'));
 return s.cap||s.c;
}
function render(n){
 pend.forEach(clearTimeout);pend=[];
 const bd=$('.board');bd.classList.add('instant');bd.innerHTML=cur.b;
 for(let i=0;i<n;i++)apply(cur.s[i],true);
 bd.offsetWidth;bd.classList.remove('instant');
 requestAnimationFrame(()=>{$('.cap').innerHTML=apply(cur.s[n],false)});
}
function go(n,force){
 if(!cur||n<0||n>=cur.s.length||(n===idx&&!force))return;
 if(n===idx+1&&!force){$('.cap').innerHTML=apply(cur.s[n],false)}else render(n);
 idx=n;
 $('.dots').innerHTML=cur.s.map((_,i)=>`<i class="${i===n?'on':''}" title="Diapo ${i+1}"></i>`).join('');
 const a=n===0,z=n===cur.s.length-1;
 root.querySelectorAll('[data-a=prev]').forEach(b=>b.disabled=a);root.querySelectorAll('[data-a=next]').forEach(b=>b.disabled=z);
}
function currentKey(){try{return window.MQAide?.key?.()||window.MQAideKey||null}catch(e){return null}}
function open(btn){
 const lesson=L[currentKey()];if(!lesson)return;
 if(!root)build();
 (document.fullscreenElement&&document.fullscreenElement!==document.documentElement?document.fullscreenElement:document.body).append(root);
 cur=lesson;opener=btn||document.activeElement;
 $('#mqaTitle').innerHTML=`<small>Rappel de cours</small>${lesson.t}`;$('.rule').innerHTML=lesson.r;
 root.hidden=false;idx=-1;go(0,true);$('.x').focus();
}
function close(){pend.forEach(clearTimeout);pend=[];if(root)root.hidden=true;opener?.focus?.({preventScroll:true})}

/* ---------- Boutons « Aide » ---------- */
function addButton(after,cls,box){
 if(!after||(box?box.querySelector(':scope>.mq-aide-float'):after.parentNode.querySelector(':scope>.mq-aide-btn')))return;
 const b=document.createElement('button');b.type='button';b.className='mq-aide-btn '+(cls||after.className||'');
 b.classList.remove('transition-start','transition-hit');
 b.textContent='📜 Aide';b.title='Rappel de cours pour cette épreuve';b.setAttribute('aria-haspopup','dialog');
 b.addEventListener('click',e=>{e.stopPropagation();open(b)});
 if(box)box.append(b);else after.after(b);
 // Le bouton suit l'état caché du bouton « Commencer ».
 const sync=()=>{b.hidden=after.hidden};
 new MutationObserver(sync).observe(after,{attributes:true,attributeFilter:['hidden']});sync();
}
function setup(){
 const st=document.createElement('style');st.id='mqAideStyle';st.textContent=css;document.head.append(st);
 if(document.getElementById('help'))return;
 ['courtTrialStart','relativeStart','begin'].forEach(id=>addButton(document.getElementById(id)));
 // Niveau 1 : le bouton « Commencer » est dessiné dans l'image ; l'aide se place juste sous le panneau.
 addButton(document.getElementById('transitionStart'),'mq-aide-float',document.getElementById('transitionViewport'));
}
window.MQAideOpen=open;window.MQAideLessons=L;window.MQAideVersion=VERSION;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
