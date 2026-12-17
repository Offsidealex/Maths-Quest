// Vérifie que chaque épreuve du jeu (niveaux 1 à 7) a son rappel de cours dans aide-cours.js.
const fs=require('fs'),assert=require('assert');
const aide=fs.readFileSync('aide-cours.js','utf8'),game=fs.readFileSync('index.html','utf8'),port=fs.readFileSync('niveau6/ateliers.js','utf8');
const lessons=new Set([...aide.matchAll(/^([a-z_0-9]+):\{t:'/gm)].map(m=>m[1]));
const keys=new Set(['tables','relatifs','fractions']);
for(const m of game.matchAll(/(?:courtModules=|cloudModules=|modules:)\[([^\]]*)\]/g))for(const k of m[1].matchAll(/['"]([a-z_0-9]+)['"]/g))keys.add(k[1]);
const am1=port+'\n'+fs.readFileSync('niveau7/sept/ateliers.js','utf8');
for(const m of am1.matchAll(/^\s{2}([a-z_0-9]+):\{group:/gm))keys.add(m[1]);
assert(fs.readFileSync('niveau7/index.html','utf8').includes('../aide-cours.js'));
assert(keys.size>=39);
const missing=[...keys].filter(k=>!lessons.has(k));
assert.deepStrictEqual(missing,[],'Rappels manquants : '+missing.join(', '));
assert(game.includes('<script src="aide-cours.js'),'aide-cours.js non chargé dans index.html');
assert(game.includes('window.MQAide={key:'),'crochet MQAide absent');
assert(fs.readFileSync('niveau6/index.html','utf8').includes('../aide-cours.js'),'aide-cours.js non chargé au niveau 6');
console.log('PASS aide : '+keys.size+' épreuves, chacune avec son rappel de cours ('+lessons.size+' rappels).');
