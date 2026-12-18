const ardoises=[["Priorités et relatifs", "7 + (−3) × 4", "Calcule les produits avant les additions et les soustractions."], ["Notation scientifique", "0,0062", "Écris le nombre sous la forme a × 10ⁿ avec 1 ≤ a < 10. Pour un nombre entre 0 et 1, l’exposant est négatif."], ["Proportions en %", "9 sur 12", "Divise la partie par le total puis multiplie par 100. Arrondis à l’unité si nécessaire."], ["Jeu de 32 cartes", "Tirer un cœur", "Le jeu compte quatre familles de huit cartes, du 7 à l’as. Divise le nombre de cas favorables par 32."], ["Équations", "3x + 5 = 17", "Dans ax + b = c, soustrais b aux deux membres puis divise par a si a est non nul."]];
function tableau(i){
 const [titre,calcul,aide]=ardoises[i];
 document.getElementById('place').textContent=titre;
 document.getElementById('boardExample').innerHTML='<svg role="img" aria-label="'+calcul+'" viewBox="0 0 220 116"><text x="110" y="69" font-size="'+(i===0?24:i===3?28:34)+'">'+calcul+'</text></svg>';
 document.getElementById('hintTitle').textContent=titre;
 document.getElementById('hintText').textContent=aide;
}