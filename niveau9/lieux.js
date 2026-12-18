const level=new URLSearchParams(location.search).get('niveau')==='10'?10:9;
const dir=level===9?'neuf':'dix';
const monde=level===9?'Les Jardins suspendus':'La Cité des Horloges';
const names=level===9?['Le marché aux fleurs','La serre','Le moulin','La fontaine aux lotus','L’arbre ancien']:['L’horlogerie','Le cheval mécanique','Le sablier','L’observatoire','La grande horloge'];
const skills=level===9?['Double développement','Moyenne avec effectifs','Produit en croix décimal','Événement contraire','Équations a(x + b) = c']:['Échelles et agrandissements','Pourcentages arrondis','Racines carrées','Théorème de Pythagore','Équations ax + b = cx + d'];
const instructions=level===9?['Développe et réduis. Pour x², écris x² ou x^2.','Calcule la moyenne de cette série.','Trouve la valeur manquante. Arrondis au dixième si nécessaire.','Donne la probabilité sous forme de fraction.','Quelle est la valeur de x ?']:['Donne la longueur en cm.','En % · Arrondis au centième, sans le symbole.','Arrondis au dixième.','Le triangle ABC est-il rectangle en A ?','Quelle est la valeur de x ?'];
const cloudRoutes=level===9?[
 [[392,904],[488,862],[515,831],[508,803],[463,771],[446,743],[421,724],[387,696]],
 [[387,696],[421,724],[446,743],[514,747],[616,712],[687,673],[697,643],[679,610],[721,592],[815,586]],
 [[815,586],[721,592],[679,610],[627,579],[531,546],[468,519],[455,495],[485,468],[424,461],[371,445],[305,435]],
 [[305,435],[371,445],[424,461],[485,468],[562,447],[703,421],[774,394],[793,372],[776,347],[751,329]],
 [[751,329],[645,313],[519,291],[467,271],[459,254],[488,236],[542,215],[536,193]]
]:[
 [[416,817],[420,778],[439,750],[420,727],[367,696],[348,675]],
 [[348,675],[367,696],[420,727],[439,750],[501,730],[621,692],[704,652],[730,618],[721,586],[768,571],[865,560]],
 [[865,560],[768,571],[721,586],[652,554],[556,524],[524,493],[540,469],[608,442],[675,420],[696,394],[674,377],[608,357],[550,338],[483,365],[408,381]],
 [[408,381],[483,365],[550,338],[524,316],[538,301],[596,287],[657,272],[704,279],[772,288]],
 [[772,288],[704,279],[657,272],[656,251],[614,235],[552,222]]
];
function tableau(i){
 const lesson=window.MQAideLessons[Object.keys(AM1)[i]];
 const sum=level===9?['(x + 3)(x + 2)','2, 2, 5','⅜ = ? / 4','1 − ¼ = ?','3(x + 2) = 21']:['6 cm × 4','7 sur 12','√50 ≈ ?','3² + 4² = 5² ?','5x + 2 = 2x + 14'];
 document.getElementById('place').textContent=skills[i];
 document.getElementById('boardExample').innerHTML='<svg role="img" aria-label="'+sum[i]+'" viewBox="0 0 220 116"><text x="110" y="69" font-size="'+Math.min(39,354/sum[i].length)+'">'+sum[i]+'</text></svg>';
 document.getElementById('hintTitle').textContent=lesson.t;
 document.getElementById('hintText').textContent=lesson.r
}
function bridges(){
 const legs=level===10?[[460,374,552,338],[658,272,757,286]]:[[384,448,469,464]];
 return legs.map(([x,y,u,v])=>{
 const l=Math.hypot(u-x,v-y),a=Math.atan2(v-y,u-x)*180/Math.PI;
 return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+
 '<rect y="-9" width="'+l+'" height="32" fill="#74412d" rx="3"/>'+
 '<rect y="-15" width="'+l+'" height="30" fill="#ffdda5"/>'+
 Array.from({length:Math.floor(l/12)},(_,j)=>'<path d="M'+(j*12+4)+' -14v28" stroke="#ad714c" stroke-width="1.6"/>').join('')+
 [-15,15].map(z=>'<path d="M0 '+z+'h'+l+'" stroke="#8f4e27" stroke-width="5"/><path d="M0 '+(z-1)+'h'+l+'" stroke="#ffe8a6" stroke-width="2"/>').join('')+'</g>'
 }).join('')
}
