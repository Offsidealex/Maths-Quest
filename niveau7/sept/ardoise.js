// Exemples indépendants du tirage chronométré. Le tracé reste net en plein écran.
const ardoises=[
 ['Fraction d’un nombre','Un tiers de 18','Pour trouver un tiers, divise par 3. Pour deux tiers, multiplie ensuite le résultat par 2.', '⅓ × 18 = ?'],
 ['Multiplication de fractions','Un demi multiplié par trois quarts','Multiplie les deux numérateurs entre eux, puis les deux dénominateurs entre eux. Tu peux simplifier le résultat.', '½ × ¾ = ?'],
 ['Aires de figures','Aire d’un rectangle de 8 cm sur 5 cm','Rectangle : longueur × largeur. Triangle : base × hauteur ÷ 2. Disque : π × rayon². Utilise π ≈ 3,14.', 'rectangle'],
 ['Angles associés','Quel est le complément de 35 degrés ?','Deux angles complémentaires font ensemble 90°. Deux angles supplémentaires font ensemble 180°. Soustrais l’angle connu au total.', 'angle'],
 ['Nombres relatifs','Moins huit plus cinq moins moins trois','Soustraire un nombre revient à ajouter son opposé. Par exemple, soustraire −3 revient à ajouter 3.', '−8 + 5 − (−3)']
];
function tableau(i){
 const [titre,alt,aide,calcul]=ardoises[i];
 const fig=calcul==='rectangle'
 ? '<path d="M37 29L156 28L157 99L36 100Z"/><text x="97" y="21">8 cm</text><text x="188" y="70">5 cm</text><text x="96" y="73" font-size="26">A = ?</text>'
 : calcul==='angle'
 ? '<path d="M48 13L47 100H194M47 100L164 18M47 84H63V100 M91 100A44 44 0 0 0 83 75M47 49A51 51 0 0 1 89 71"/><text x="124" y="87">35°</text><text x="75" y="43" font-size="28">?</text>'
 : '<text x="110" y="70" font-size="'+(i===4?29:39)+'">'+calcul+'</text>';
 document.getElementById('place').textContent=titre;
 document.getElementById('boardExample').innerHTML='<svg role="img" aria-label="'+alt+'" viewBox="0 0 220 116"><g transform="rotate(-1 110 58)">'+fig+'</g></svg>';
 document.getElementById('hintTitle').textContent=titre;
 document.getElementById('hintText').textContent=aide;
}
