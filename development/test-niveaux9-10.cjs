const fs=require('fs'),vm=require('vm'),assert=require('assert'),file=f=>fs.readFileSync('niveau9/'+f,'utf8');
const main=file('index.html');
new vm.Script([...main.matchAll(/<script(?: src="([^"]+)")?>([^]*?)<\/script>/g)].map(m=>m[1]?file(m[1].split('?')[0]):m[2]).join('\n;\n'));
for(const level of [9,10]){
const ctx={level};vm.runInNewContext(file('modules.js')+';this.mods=modulesPort',ctx);
for (const [i,m] of ctx.mods.entries()){
 for(let j=0;j<100;j++){
 let q=m.gen();assert.equal(q.length,10);
 for(let item of q){let a=item.ans;let v=typeof a==='object'?a.n+'/'+a.d:String(a).replace('.',',');assert(ctx.correctAM(m,a,v),v);assert(!ctx.correctAM(m,a,'-99999'))}
 }
 console.log(level,m.title,ctx.tempsPort(i))
}
}
{
 const ctx={level:9};vm.runInNewContext(file('modules.js')+';this.mods=AM1',ctx);
 const {dev_double:d,pcx2:p}=ctx.mods;
 assert(ctx.correctAM(d,'x^2+5x+6','6 + 5x + x²'));
 assert(!ctx.correctAM(d,'x^2+5x+6','(x+2)(x+3)'));
 assert(!ctx.correctAM(d,'x^2+5x+6','x²+2x+3x+6'));
 const all=new Set(),products=new Set();
 for(let i=0;i<100;i++){
 const ds=d.gen(),ps=p.gen();assert.equal(new Set(ds.map(t=>t.ans)).size,10);
 for(const {html,ans} of ps){
 const [a,b,c,e]=[...html.matchAll(/>([0-9,?]+)</g)].map(t=>t[1]==='?'?ans:Number(t[1].replace(',','.')));
 assert(!Number.isInteger(ans),html);assert(Math.abs(a*e-b*c)/Math.max(a,b,c,e)<0.051);all.add(html);
 }
 for(const {html,ans} of ds){
 const pairs=[...html.replaceAll('−','-').matchAll(/\((\d*)x([+-]\d+)\)/g)];
 const [[a,b],[c,e]]=pairs.map(t=>[Number(t[1]||1),Number(t[2])]);
 assert.equal(ctx.reducedTerms(ans),JSON.stringify([b*e,a*e+b*c||null,a*c]));
 products.add(html)
 }
 }
 console.log(products.size,all.size)
}
