const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const src=html.split('<script>/* Maths Quest — compte')[1].split('</script>')[0].split('\n').slice(1).join('\n');
const titles=JSON.parse(fs.readFileSync('database/maths-quest-shared-progress.sql','utf8').match(/title := '(.*)'::jsonb/)[1].replaceAll("''","'"));
const rows=[],id='test',ok=data=>({ok:true,json:async()=>data});
function device(){
 const cache=new Map(),storage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)};
 const ctx={window:{addEventListener(){}},document:{getElementById(){},addEventListener(){}},localStorage:storage,sessionStorage:storage,crypto:require('node:crypto'),fetch:async(url,opt)=>{
   if(url.endsWith('/student-auth'))return ok({session:{expires_at:4e9},eleve:{id}});
   if(url.endsWith('/user'))return ok({id:'uid'});
   if(url.includes('/eleves?'))return ok([{id}]);
   if(url.includes('/sessions?'))return ok(rows.slice());
   assert(url.endsWith('/save_maths_quest_session'));
   const v=JSON.parse(opt.body);assert(titles[v.p_module]);assert.equal(v.p_answers.length,10);
   assert.equal(v.p_score,v.p_answers.filter(a=>a.correct).length);
   rows.push({exercice:titles[v.p_module],module_key:v.p_module,score:v.p_score,nb_questions:10});return ok(v.p_id)
 }};
 vm.runInNewContext(src,ctx);
 return {api:ctx.window.MQAccount,read:k=>JSON.parse(cache.get(k)||'[]')}
}
(async()=>{
 const a=device();await a.api.login();
 const mods=a.api.modules.slice(39);assert.equal(mods.length,15);
 const send=(m,n)=>a.api.record({account:id,challenge:m.id,score:n,duration:1000,answers:Array.from({length:10},(_,i)=>({html:'Test',given:'1',ok:i<n,elapsed:100}))});
 mods.forEach((m,i)=>send(m,6+i%5));await a.api.sync();
 assert.equal(rows.length,15);
 send(mods[9],2);await a.api.sync();
 const b=device();await b.api.login();
 const key=b.api.progressKey();
 for(const suffix of ['-niveau8','-niveau9.dev_double-pcx2','-niveau10'])assert.deepEqual(b.read(key+suffix),[6,7,8,9,10]);
 assert.deepEqual(b.read(key),Array.from(mods.filter((_,i)=>i%5>=2),m=>m.id));
 assert.equal(b.read('mq-am-outbox-v1-'+id).length,0);
 console.log('PASS 15 modules, deux appareils simulés, meilleur score et seuil de 8/10');
})().catch(err=>{console.error(err);process.exitCode=1});
