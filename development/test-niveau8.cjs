const fs=require('fs'),vm=require('vm'),assert=require('assert');
const n='niveau8/';
const main=fs.readFileSync(n+'index.html','utf8');
new vm.Script([...main.matchAll(/<script(?: src="([^"]+)")?>([^]*?)<\/script>/g)].map(m=>m[1]?fs.readFileSync(n+m[1].split('?')[0],'utf8'):m[2]).join('\n;\n'));
const ctx={};vm.runInNewContext(fs.readFileSync(n+'huit/ateliers.js','utf8')+';this.mods=modulesPort',ctx);
for (const [i,m] of ctx.mods.entries()){
 for(let j=0;j<100;j++){
 let q=m.gen();assert.equal(q.length,10);
 for(let item of q){let a=item.ans;let v=typeof a==='object'?a.n+'/'+a.d:String(a).replace('.',',');assert(ctx.correctAM(m,a,v),v)}
 }
 console.log(m.title,ctx.tempsPort(i),m.gen()[0])
}
assert(ctx.correctAM(ctx.mods[1],'4.5e-3','4,5 × 10^-3'));assert(!ctx.correctAM(ctx.mods[1],'4.5e-3','45e-4'));
assert(ctx.correctAM(ctx.mods[3],{n:1,d:4},'8/32'));
