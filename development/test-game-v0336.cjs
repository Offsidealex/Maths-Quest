const fs=require('fs'),vm=require('vm'),assert=require('assert');
const raw=fs.readFileSync('index.html','utf8').split('<script>').at(-1).split('</script>')[0];
const catalog=JSON.parse(fs.readFileSync('index.html','utf8').match(/const MODULES = (.*);/)[1]);
function app(saved={},motion=false,classe=null){
 let now=0,id=0;const timers=new Map(),els=new Map(),store=new Map(Object.entries(saved));
 class El{
  constructor(name=''){this.name=name;this.hidden=['oath','arrival','trialTransition','quizScreen','quizResults','levelTwoScreen','levelTwoReplay','courtScreen','courtTrial','courtComplete','courtEnter','calculatorDrawer','calculatorToggle','observatoryEntrance','observatoryEnter','observatoryEntranceSkip'].includes(name);this.style={};this.dataset={};this.attrs={};this.children=[];this.textContent='';this.value='';this.disabled=false;this.src=name;this.events={};this.classSet=new Set();this.classList={add:(...v)=>v.forEach(x=>this.classSet.add(x)),remove:(...v)=>v.forEach(x=>this.classSet.delete(x)),contains:x=>this.classSet.has(x),toggle:(x,v)=>{const show=v===undefined?!this.classSet.has(x):v;if(show)this.classSet.add(x);else this.classSet.delete(x);return show}};this.content=this;this.clientWidth=1000;this.clientHeight=700;this.offsetWidth=300;this.offsetHeight=300;}
  animate(path,{duration}){let resolve,reject;const start=now;const finished=new Promise((a,b)=>{resolve=a;reject=b});const handle=timer(resolve,duration);let done=false;return{finished,get currentTime(){return now-start},cancel(){timers.delete(handle);reject(new Error('cancelled'))}}}
  setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]||null}
  addEventListener(k,f){this.events[k]=f}focus(){document.activeElement=this}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=[...x]}
  closest(k){return get(this.name+' '+k)}
  querySelector(k){return get(this.name+' '+k)}querySelectorAll(k){if(k==='img')return Array.from({length:this.name==='heroIdle'?8:32},(_,i)=>({src:this.name+'-'+i}));return []}
  getBoundingClientRect(){return {x:0,y:100,left:0,top:100,width:1000,height:600,right:1000,bottom:700}}
 }
 function get(k){if(!els.has(k))els.set(k,new El(k));return els.get(k)}
 const document={getElementById:get,querySelector:get,querySelectorAll:k=>k==='.quest-progress'?[get('barMap'),get('barTransition')]:[],createElement:k=>new El(k),addEventListener(){},body:get('body'),fullscreenElement:null,documentElement:get('html')};
 document.documentElement.requestFullscreen=async()=>{document.fullscreenElement=document.documentElement};document.exitFullscreen=async()=>{document.fullscreenElement=null};
 function timer(f,ms,interval=false){timers.set(++id,{f,at:now+ms,ms,interval});return id}
 const ctx={document,console,Image:class{},ResizeObserver:class{observe(){}},getComputedStyle:()=>({paddingLeft:'0',paddingRight:'0',paddingTop:'0',paddingBottom:'0'}),performance:{now:()=>now},setTimeout:(f,t)=>timer(f,t),clearTimeout:i=>timers.delete(i),setInterval:(f,t)=>timer(f,t,true),clearInterval:i=>timers.delete(i),requestAnimationFrame:f=>timer(()=>f(now),16),cancelAnimationFrame:i=>timers.delete(i),localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
 ctx.window={matchMedia:q=>({matches:q.includes('prefers-reduced-motion')&&!motion}),addEventListener(){},innerHeight:790,innerWidth:1366};
 ctx.window.MQAccount={record(){},modules:catalog,progressKey:()=>'maths-quest-completed-challenges-v1',className:()=>classe,accountId:()=>null,attach(){}};
 let source=raw.replace('  })();',`window.test={portModules,chooseResumeStage,showFlight,start,continueQuest,showTransition,returnFromTransition,showQuiz,gradeAnswer,closeQuiz,continueToSecond,continueToThird,continueToBridge,returnFromBridge,backToStart,skipCompletedChallenge,isChallengeCompleted,generateEquivalentFractions,showLevelTwoEntrance,returnToBridge,playLevelTwoEntrance,finishLevelTwoEntrance,get world(){return courtWorld},get moduleKeys(){return courtModules},polynomialEqual,calculatorAvailable,showObservatoryEntrance,hideObservatoryEntrance,finishObservatoryEntrance,setCourtWorld,LEVEL_THREE_MODULES,startVictory,finishVictory,cancelVictory,positionCalculator,calculateExpression,calculatorKey,enterCourt,leaveCourt,moveCourt,showCourtTrial,courtArrival,acceptsAnswer,courtModule,LEVEL_TWO_MODULES,get courtAt(){return courtAt},get stage(){return currentStage},get questions(){return questions},get index(){return questionIndex},get correct(){return correct},get limit(){return questionTime}};\n  })();`);
 vm.createContext(ctx);vm.runInContext(source,ctx);
 async function flush(){for(let i=0;i<8;i++)await Promise.resolve()}
 async function advance(ms){const until=now+ms;let count=0;await flush();while(true){let first=null;for(const [i,t]of timers)if(t.at<=until&&(!first||t.at<first[1].at))first=[i,t];if(!first)break;if(++count>20000)throw Error('timer loop');const [i,t]=first;now=t.at;if(t.interval)t.at+=t.ms;else timers.delete(i);t.f();await flush()}now=until;await flush()}
 return{win:ctx.window,t:ctx.window.test,get,advance,store,document};
}
(async()=>{
 const port=app();
 assert.equal(port.t.portModules.length,5);
 const done=new Set(Array.from({length:31},(_,i)=>i+1));
 assert.equal(port.t.chooseResumeStage(done,31).stage,32);
 done.add(32);done.add(33);
 assert.equal(port.t.chooseResumeStage(done,33).stage,34);
 port.t.showFlight(true);
 assert.equal(port.document.body.children.at(-1).src,'niveau6/index.html');
 assert.deepEqual(Array.from(port.win.questPort.passed()),[false,false,false,false,false]);
 port.win.questPort.land();
 assert.equal(port.win.questPort.world,6);
 port.document.body.children.at(-1).remove=()=>{};
 for(let i=0;i<5;i++)port.win.questPort.record(i,8,Array.from({length:10},()=>({elapsed:100})));
 port.win.questPort.land();
 assert.equal(port.document.body.children.at(-1).src,'niveau7/index.html');
 const seven={};
 vm.runInNewContext(fs.readFileSync('niveau7/sept/ateliers.js','utf8')+';this.list=AM1',seven);
 // Examiner les deux banques complètes avant le tirage des dix questions.
 function pool(m){
   let questions;
   vm.runInNewContext('({'+m.gen.toString()+'}).gen()',{shuffle(p){questions=Array.from(p)}});
   return questions;
 }
 const triangles5=new Set(pool(port.t.LEVEL_THREE_MODULES.geo_aire).map(q=>q.html.match(/\d+/g).slice(0,2).map(Number).sort((a,b)=>a-b).join('x')));
 const triangles7=pool(seven.list.aires).filter(q=>q.html.startsWith('Triangle'));
 assert.equal(triangles7.length,5);
 for(const q of triangles7){
   const [b,h]=q.html.match(/\d+/g).map(Number);
   assert(!triangles5.has([b,h].sort((a,b)=>a-b).join('x')),q.html);
   assert.equal(q.ans,b*h/2);
 }
 for(let i=0;i<100;i++){
   const products=port.t.LEVEL_THREE_MODULES.mult_rel.gen();
   assert.equal(new Set(products.map(q=>q.html)).size,10);
   for(const q of products){
     const [a,b]=q.html.replace(/[()]/g,'').replace(/−/g,'-').split(' × ').map(Number);
     assert(a<0||b<0,q.html);
     assert.equal(a*b,q.ans);
   }
 }
 console.log('PASS 1 000 produits avec facteur négatif et aires de triangles distinctes.');
 const modules7=catalog.filter(m=>m.id.startsWith('niveau7-'));
 assert.equal(modules7.length,5);
 assert.deepEqual(Object.keys(seven.list),modules7.map(m=>m.module));
 for(const m of modules7){
   assert.equal(seven.list[m.module].title,m.title);
   assert.equal(seven.list[m.module].gen().length,10);
 }
 for(let i=34;i<=38;i++)done.add(i);
 assert.equal(port.t.chooseResumeStage(done,38).stage,39);
 assert.equal(new Set(catalog.map(m=>m.module)).size,54);
 for(let world=7;world<10;world++){
   const link=port.win.questPort;
   link.land();assert.equal(port.win.questPort.world,world);
   port.document.body.children.at(-1).remove=()=>{};
   for(let i=0;i<5;i++)link.record(i,8,Array.from({length:10},()=>({elapsed:100})));
   link.land();assert.equal(port.win.questPort.world,world+1);
   const env={level:world+1};
   vm.runInNewContext(fs.readFileSync(world===7?'niveau8/huit/ateliers.js':'niveau9/modules.js','utf8')+';this.keys=Object.keys(AM1)',env);
   assert.deepEqual(Array.from(env.keys),catalog.filter(m=>m.id.startsWith('niveau'+(world+1)+'-')).map(m=>m.module));
   const lessons=fs.readFileSync(world===7?'niveau8/aide-cours.js':'niveau9/aide-cours.js','utf8');
   for(const k of env.keys)assert(lessons.includes(k+':{t:'),k);
 }
 assert.equal(port.document.body.children.at(-1).src,'niveau9/index.html?niveau=10');
 assert.equal(port.t.chooseResumeStage(new Set([47,48]),47).stage,49);
 console.log('PASS niveaux 7 à 10 et 54 modules distincts');
 console.log('PASS niveau 7, traversée, reprise et cinq ateliers.');
 const am={};vm.runInNewContext(fs.readFileSync('niveau6/ateliers.js','utf8')+';this.list=AM1',am);
 for(const m of port.t.portModules){
   assert.equal(am.list[m.module].title,m.title);
   assert.equal(am.list[m.module].gen().length,10);
 }
 console.log('PASS niveau 6 : dirigeable, reprise, cinq séries Activités mentales de dix questions.');
 for(const [classe,seconds] of [['3PM',20],['UPE2A',20],['UE',20],['2TNE1',20],['2TNE2',20],['2TNE3',20],['2REMI1',20],['2REMI2',20],['1CAP',20],[null,20]]){
  const timed=app({},false,classe);
  timed.t.showTransition();
  assert.equal(timed.get('transitionQuestionTime').hidden,seconds===10);
  assert.equal(timed.get('transitionQuestionTime').textContent,seconds+' secondes chacune');
  timed.get('transitionStart').events.click();
  assert.equal(timed.get('quizTimerNumber').textContent,String(seconds));
  await timed.advance(seconds*1000-100);
  assert.equal(timed.get('quizAnswer').disabled,false);
  await timed.advance(100);
  assert.equal(timed.get('quizAnswer').disabled,true);
  assert(timed.get('quizFeedback').textContent.includes('Temps écoulé'));
 }
 const timedCourt=app({},false,'UE');
 timedCourt.get('skipLevelOne').events.click();
 timedCourt.t.moveCourt(1);await timedCourt.advance(650);
 const doubledTime=2*timedCourt.t.courtModule().time;
 assert.equal(timedCourt.get('courtTrialTime').textContent,'⌛ '+doubledTime+' secondes chacune');
 timedCourt.t.showQuiz();
 assert.equal(timedCourt.get('quizTimerNumber').textContent,String(doubledTime));

 const partial=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','niveau2-etendue','niveau3-moyenne'])});assert.equal(partial.get('mapQuestCount0').textContent,'1 / 2');assert.equal(partial.get('transitionQuestCount1').textContent,'0 / 1');partial.get('skipLevelOne').events.click();assert.equal(partial.get('trialGroupCount1').textContent,'1 / 2');assert.equal(partial.get('worldMapGroupCount1').textContent,'1 / 2');partial.get('skipLevelTwo').events.click();partial.get('observatoryEnter').events.click();assert.equal(partial.get('trialGroupCount1').textContent,'1 / 2');assert.equal(partial.get('worldMapGroupCount0').textContent,'0 / 2');
 const a=app();a.t.showLevelTwoEntrance();assert(a.get('levelTwoScreen').hidden);await a.get('fullscreen').events.click();assert.equal(a.document.fullscreenElement,a.document.documentElement);a.t.start();await a.advance(650);assert(!a.get('oath').hidden);a.t.continueQuest();await a.advance(650);assert(!a.get('trialTransition').hidden);
 async function solve(app,score){const t=app.t;for(let i=0;i<10;i++){const q=t.questions[t.index];app.get('quizAnswer').value=String(i<score?q.answer:9999);t.gradeAnswer(false);await app.advance(1400)}assert.equal(t.correct,score);assert(!app.get('quizResults').hidden)}
 a.t.showQuiz();assert(a.get('quizScreen').style.backgroundImage.includes('.transition-image'));assert.equal(a.t.limit,20000);await solve(a,8);assert(a.t.isChallengeCompleted(1));a.t.closeQuiz(true);await a.advance(650);assert.equal(a.t.stage,2);assert(!a.get('trialTransition').hidden);
 a.t.showQuiz();await solve(a,7);assert(!a.t.isChallengeCompleted(2));a.t.closeQuiz(true);await a.advance(650);assert.equal(a.t.stage,2);
 a.t.showQuiz();await solve(a,8);a.t.closeQuiz(true);await a.advance(650);assert.equal(a.t.stage,3);assert(!a.get('trialTransition').hidden);assert.equal(a.get('.transition-image').src,'fractionArt img');
 assert.equal(a.document.fullscreenElement,a.document.documentElement);a.t.showQuiz();assert.equal(a.document.fullscreenElement,a.document.documentElement);assert(a.get('quizScreen').style.backgroundImage.includes('fractionArt img'));assert.equal(a.t.limit,60000);assert.equal(a.get('quizTimerNumber').textContent,'60');assert(a.get('quizOperation').innerHTML.includes('class="fr"'));await solve(a,7);assert(!a.t.isChallengeCompleted(3));a.t.closeQuiz(true);a.t.continueToBridge();assert.equal(a.t.stage,3);
 a.document.fullscreenElement=a.get('trialTransition');a.t.showQuiz();await a.advance(0);assert.equal(a.document.fullscreenElement,null);assert(!a.get('quizAnswer').disabled);assert.equal(a.get('quizAnswer').readOnly,false);assert.equal(a.document.activeElement,a.get('quizAnswer'));a.get('quizAnswer').value=String(a.t.questions[0].answer);a.get('quizForm').events.submit({preventDefault(){}});assert.equal(a.t.correct,1);assert(a.get('quizFeedback').textContent.includes('Bravo'));a.t.closeQuiz();await a.get('transitionFullscreen').events.click();assert.equal(a.document.fullscreenElement,a.document.documentElement);
 a.t.showQuiz();await a.advance(60001);assert(a.get('quizFeedback').textContent.includes('Temps écoulé'));assert.equal(a.t.correct,0);await a.advance(1400);assert.equal(a.t.index,1);a.t.closeQuiz();
 a.t.showQuiz();await solve(a,8);assert(a.t.isChallengeCompleted(3));assert(a.get('resultMessage').textContent.includes('pont'));a.t.closeQuiz(true);await a.advance(650);assert.equal(a.t.stage,4);assert.equal(a.get('mapCounter').textContent,'3 / 3 défis validés');assert.equal(a.get('questDone3').hidden,false);assert.equal(a.get('barMap').attrs['aria-valuenow'],'3');assert.equal(a.get('hero').dataset.facing,'sud-est');assert(Math.abs((parseFloat(a.get('hero').style.left)+2.17)*16.6-1290)<.1);assert(Math.abs((parseFloat(a.get('hero').style.top)+12.15)*9.47-804)<.1);
 assert(!a.get('levelTwoScreen').hidden);assert(a.get('levelTwoScene').classList.contains('arrived'));assert.equal(a.get('levelTwoHero').src,'heroIdle-6');a.t.returnToBridge();assert(a.get('levelTwoScreen').hidden);assert.equal(a.get('startTrial').disabled,false);a.t.showLevelTwoEntrance();a.t.returnFromBridge();await a.advance(650);assert.equal(a.t.stage,3);assert(!a.get('trialTransition').hidden);assert(!a.get('skipCompletedTrial').hidden);assert.equal(a.get('transitionStart').textContent,'Rejouer');a.t.skipCompletedChallenge();await a.advance(650);assert.equal(a.t.stage,4);
 const resumed=app(Object.fromEntries(a.store));assert(resumed.t.isChallengeCompleted(3));assert.equal(resumed.get('mapCounter').textContent,'3 / 3 défis validés');
 for(let i=0;i<100;i++){const qs=a.t.generateEquivalentFractions();assert.equal(qs.length,10);assert.equal(new Set(qs.map(q=>q.text)).size,10);for(const q of qs)assert.equal(q.n*q.target,q.answer*q.d)}
 a.t.backToStart();a.t.continueToSecond();a.t.backToStart();await a.advance(650);assert.equal(a.t.stage,1);assert(a.get('trialTransition').hidden);
 const m=app({'maths-quest-mult-v0.3':'passed','maths-quest-add-rel-v0.3':'passed','maths-quest-frac-equiv-v0.3':'passed'},true);m.t.continueToSecond();await m.advance(4000);m.t.continueToThird();await m.advance(5200);assert.equal(m.t.stage,3);m.t.skipCompletedChallenge();await m.advance(200);assert.equal(m.get('hero').dataset.facing,'sud-ouest');await m.advance(6300);assert.equal(m.t.stage,4);assert.equal(m.get('hero').src,'heroIdle-1');assert(!m.get('hero').classList.contains('walking'));await m.advance(200);assert(!m.get('levelTwoScreen').hidden);assert(m.get('levelTwoScene').classList.contains('playing'));assert(!m.get('levelTwoScene').classList.contains('gate-open'));await m.advance(3300);assert(m.get('levelTwoScene').classList.contains('gate-open'));await m.advance(4000);assert(m.get('levelTwoScene').classList.contains('arrived'));assert.equal(m.get('levelTwoHero').src,'heroIdle-6');m.t.playLevelTwoEntrance();await m.advance(100);assert(m.get('levelTwoScene').classList.contains('playing'));m.t.finishLevelTwoEntrance();assert(m.get('levelTwoScene').classList.contains('arrived'));m.t.playLevelTwoEntrance();await m.advance(100);m.t.returnToBridge();await m.advance(8000);assert(m.get('levelTwoScreen').hidden);assert(!m.get('levelTwoScene').classList.contains('gate-open'));m.t.returnFromBridge();await m.advance(200);m.t.backToStart();await m.advance(7000);assert.equal(m.t.stage,1);assert(m.get('trialTransition').hidden);

 const c=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','relatifs','fractions'])});
 c.t.enterCourt();assert(!c.get('courtScreen').hidden);assert.equal(c.t.courtAt,0);assert.equal(c.get('courtCount').textContent,'0 / 6 défis validés');
 c.t.moveCourt(2);assert.equal(c.t.courtAt,0);c.t.moveCourt(1);await c.advance(650);assert.equal(c.t.stage,5);assert(!c.get('courtTrial').hidden);
 const moduleKeys=['conv_long','tableau_prop1','etendue','probas_simples','expressions','eq_niv1'];
 for(let i=0;i<6;i++){
  const stage=5+i;assert.equal(c.t.stage,stage);c.t.showQuiz();assert.equal(c.t.questions.length,10);assert.equal(c.t.limit,[25,25,30,20,25,20][i]*2000);
  assert(c.get('quizScreen').style.backgroundImage.includes('courtArts-'+i));const mod=c.t.courtModule();
  if(i===0){assert(c.t.acceptsAnswer('0,0006',{answer:0.0006}));assert(!c.t.acceptsAnswer('',{answer:0}));assert(!c.t.acceptsAnswer('0,6foo',{answer:.6}));}
  if(i===3){assert(c.t.acceptsAnswer('6/10',{answer:{n:3,d:5}}));assert(!c.t.acceptsAnswer('3/0',{answer:{n:3,d:5}}));assert(!c.t.acceptsAnswer('0.6',{answer:{n:3,d:5}}));}
  if(i===5){assert(c.t.acceptsAnswer('-2,5',{answer:-2.5}));}
  for(let j=0;j<10;j++){
   const q=c.t.questions[c.t.index];c.get('quizAnswer').value=typeof q.answer==='object'?`${q.answer.n*2}/${q.answer.d*2}`:String(q.answer).replace('.',',');
   c.get('quizForm').events.submit({preventDefault(){}});await c.advance(1400);
  }
  assert.equal(c.t.correct,10);assert(c.t.isChallengeCompleted(stage));c.t.closeQuiz(true);await c.advance(650);
 }
 assert.equal(c.get('trialGroupCount0').textContent,'2 / 2');assert.equal(c.get('trialGroupCount1').textContent,'2 / 2');assert.equal(c.get('trialGroupCount2').textContent,'2 / 2');
 assert.equal(c.t.stage,11);assert.equal(c.t.courtAt,7);assert(!c.get('observatoryEntrance').hidden);assert.equal(c.get('courtCount').textContent,'6 / 6 défis validés');assert.equal(c.get('mapCounter').textContent,'3 / 3 défis validés');
 c.t.leaveCourt();assert(c.get('courtScreen').hidden);assert.equal(c.t.stage,4);c.t.enterCourt();c.t.moveCourt(1);await c.advance(650);assert(!c.get('courtTrialPass').hidden);assert.equal(c.get('courtTrialStart').textContent,'Rejouer');
 // A failed replay does not erase validation; 7/10 never advances automatically.
 c.t.showQuiz();await solve(c,7);assert(c.t.isChallengeCompleted(5));c.t.closeQuiz(true);assert.equal(c.t.courtAt,1);c.t.skipCompletedChallenge();await c.advance(650);assert.equal(c.t.courtAt,2);
 const d=app(Object.fromEntries(c.store),true);d.t.enterCourt();d.t.moveCourt(1);await d.advance(200);assert(d.get('courtHero').dataset.facing);d.t.leaveCourt();await d.advance(12000);assert(d.get('courtScreen').hidden);assert(d.get('courtTrial').hidden);assert.equal(d.t.stage,4);
 const locked=app();locked.t.enterCourt();assert(locked.get('courtScreen').hidden);
 // Original generators yield ten finite answers, including the decimal equation finale.
 for(const key of moduleKeys)for(let k=0;k<100;k++){const qs=c.t.LEVEL_TWO_MODULES[key].gen();assert.equal(qs.length,10);for(const q of qs)assert(typeof q.ans==='object'?q.ans.d!==0:Number.isFinite(q.ans));}

 const walk=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','relatifs','fractions',...moduleKeys.map(k=>'niveau2-'+k)])},true);walk.t.enterCourt();
 for(let n=1;n<=7;n++){walk.t.moveCourt(n);await walk.advance(10000);assert.equal(walk.t.courtAt,n);assert.equal(walk.get('courtHero').src,'heroIdle-'+[6,5,5,6,6,7,6,0][n]);assert.equal(walk.get('courtHero').style.transform,'');}
 const fail=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','relatifs','fractions'])});fail.t.enterCourt();fail.t.moveCourt(1);await fail.advance(650);fail.t.showQuiz();await solve(fail,7);assert(!fail.t.isChallengeCompleted(5));fail.t.closeQuiz(true);assert.equal(fail.t.courtAt,1);fail.t.moveCourt(2);await fail.advance(650);assert.equal(fail.t.courtAt,1);
 c.t.showQuiz();c.document.fullscreenElement=c.get('courtTrial');c.t.showQuiz();await c.advance(0);assert.equal(c.document.fullscreenElement,null);assert.equal(c.document.activeElement,c.get('quizAnswer'));assert(!c.get('quizAnswer').disabled);c.t.closeQuiz();

 const direct=app();direct.get('skipLevelOne').events.click();assert(!direct.get('courtScreen').hidden);assert.equal(direct.t.courtAt,0);assert(!direct.t.isChallengeCompleted(1));assert(!direct.t.isChallengeCompleted(2));assert(!direct.t.isChallengeCompleted(3));direct.t.moveCourt(1);await direct.advance(650);direct.t.showQuiz();assert(!direct.get('quizScreen').hidden);await solve(direct,8);direct.t.closeQuiz(true);await direct.advance(650);assert.equal(direct.t.stage,6);direct.t.leaveCourt();assert.equal(direct.t.stage,1);assert(direct.get('courtScreen').hidden);assert(!direct.t.isChallengeCompleted(3));
 console.log('PASS : accès direct sans réussite préalable, premier exercice jouable, avance après 8/10, retour au départ, aucune validation artificielle du niveau 1.');
 assert.equal(c.get('courtTrialProgressFill').style.width,'100%');assert.equal(c.get('courtTrialProgress').attrs['aria-valuenow'],'6');for(let i=0;i<6;i++)assert(c.get('courtTrialDone'+i).classList.contains('validated'));

 const calc=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','relatifs','fractions','niveau2-conv_long','niveau2-tableau_prop1'])});calc.t.enterCourt();for(let n=1;n<=3;n++){calc.t.moveCourt(n);await calc.advance(650)}calc.t.showQuiz();assert.equal(calc.t.stage,7);assert(!calc.get('calculatorToggle').hidden);assert(calc.get('calculatorDrawer').hidden);calc.get('calculatorToggle').events.click();assert(!calc.get('calculatorDrawer').hidden);assert.equal(calc.get('calculatorToggle').attrs['aria-expanded'],'true');
 for(const key of ['4','.','6','-','4','.','0','1','='])calc.t.calculatorKey(key);assert.equal(calc.get('calculatorDisplay').value,'0,59');calc.get('calculatorCopy').events.click();assert.equal(calc.get('quizAnswer').value,'0,59');assert.equal(calc.t.correct,0);assert.equal(calc.get('calculatorStatus').textContent.includes('Valider'),true);await calc.advance(1000);assert.equal(calc.get('quizTimerNumber').textContent,'59');
 for(const key of ['C','8','1','√'])calc.t.calculatorKey(key);assert.equal(calc.get('calculatorDisplay').value,'9');calc.t.calculatorKey('x²');assert.equal(calc.get('calculatorDisplay').value,'81');
 for(const [expression,value] of [['4,6-4,01',.59],['(8-2)*3/2',9],['-2+3*4',10],['0.1+0.2',.3],['2*(-3)',-6]])assert.equal(calc.t.calculateExpression(expression),value);
 for(const expression of ['1/0','2+','(3-1','2foo','1..2','2(3)',''])assert.throws(()=>calc.t.calculateExpression(expression));
 calc.t.calculatorKey('C');for(const key of ['1','/','0','='])calc.t.calculatorKey(key);assert.equal(calc.get('calculatorStatus').textContent,'Division par zéro');assert(calc.get('calculatorCopy').disabled);calc.get('calculatorClose').events.click();assert(calc.get('calculatorDrawer').hidden);assert(!calc.get('quizScreen').classList.contains('calculator-open'));calc.get('calculatorToggle').events.click();calc.get('quizAnswer').value=String(calc.t.questions[0].answer);calc.t.gradeAnswer(false);assert(calc.get('calculatorCopy').disabled);await calc.advance(1400);assert.equal(calc.get('calculatorDisplay').value,'0');calc.t.closeQuiz();assert(calc.get('calculatorDrawer').hidden);assert(calc.get('calculatorToggle').hidden);
 const other=app();other.get('skipLevelOne').events.click();other.t.moveCourt(1);await other.advance(650);other.t.showQuiz();assert(!other.get('calculatorToggle').hidden);other.get('calculatorToggle').events.click();assert(!other.get('calculatorDrawer').hidden);
 calc.get('.quiz-content').getBoundingClientRect=()=>({right:900});calc.get('calculatorDrawer').getBoundingClientRect=()=>({width:310});calc.t.positionCalculator();assert(calc.get('calculatorDrawer').hidden);calc.t.showQuiz();calc.get('calculatorToggle').events.click();assert.equal(calc.get('calculatorDrawer').style.right,'78px');
 console.log('PASS calculatrice : tous les niveaux, volet droite, clavier numérique, décimaux/parenthèses/priorités, erreurs, report sans validation, timer actif, remise à zéro et fermeture.');

 assert(!walk.get('observatoryEntrance').hidden);
 const directFour=app();directFour.get('skipLevelOne').events.click();directFour.get('skipLevelTwo').events.click();directFour.get('observatoryEnter').events.click();assert(!directFour.get('skipLevelThree').hidden);directFour.get('skipLevelThree').events.click();assert.equal(directFour.t.world,4);assert(directFour.get('skipLevelThree').hidden);directFour.t.moveCourt(1);await directFour.advance(650);directFour.t.showQuiz();assert(!directFour.get('quizScreen').hidden);assert.equal(directFour.t.stage,19);for(let stage=12;stage<=18;stage++)assert(!directFour.t.isChallengeCompleted(stage));
 console.log('PASS accès direct niveau 4 : première épreuve jouable sans valider le niveau 3.');
 console.log('PASS finale niveau 2 : accès à l’Observatoire après six réussites.');

 const obs=app();obs.get('skipLevelOne').events.click();obs.get('skipLevelTwo').events.click();assert(!obs.get('observatoryEntrance').hidden);assert(obs.get('observatoryEntranceScene').classList.contains('gate-open'));obs.get('observatoryEnter').events.click();assert.equal(obs.t.world,3);assert.equal(obs.t.stage,12);assert.equal(obs.t.moduleKeys.length,7);assert.equal(obs.get('observatorySevenMarkers').children.length,7);assert(obs.get('courtBackground').src.split('?')[0].endsWith('observatoire_niveau3_sans_parchemin.png'));assert.equal(obs.get('courtCount').textContent,'0 / 7 défis validés');assert(obs.get('courtDone0').hidden);assert(!obs.get('observatoryGroup0').hidden);assert(!obs.t.isChallengeCompleted(5));obs.t.moveCourt(1);await obs.advance(650);
 const levelThreeKeys=['mult10','mult_rel','arrondir','moyenne','probas_des','tableau_prop2','eq_niv2'];
 const levelFourKeys=['carre','conversions2','angles','pct_variation','reductions','eq_niv7'];
 const limits=[20,15,20,45,25,30,25,20,25,20,25,40,50];
 const artIndices=[0,1,2,4,9,7,11,3,5,6,8,10,12];
 for(let i=0;i<7;i++){
  assert.equal(obs.t.stage,i+12);obs.t.showQuiz();assert.equal(obs.t.limit,limits[i]*2000);assert.equal(obs.get('calculatorToggle').hidden,false);assert(obs.get('quizScreen').style.backgroundImage.includes('observatoryArts-'+artIndices[i]));assert(obs.get('.quiz-brand small').textContent.includes('3'));
  for(let j=0;j<10;j++){const q=obs.t.questions[obs.t.index];obs.get('quizAnswer').value=typeof q.answer==='object'?q.answer.n+'/'+q.answer.d:String(q.answer).replace('.',',');obs.t.gradeAnswer(false);await obs.advance(1400)}
  assert.equal(obs.t.correct,10);assert(obs.t.isChallengeCompleted(i+12));obs.t.closeQuiz(true);await obs.advance(i===6?18000:650);
 }
 assert.equal(obs.t.world,4);assert.equal(obs.t.stage,19);assert.equal(obs.t.courtAt,0);assert(obs.get('courtComplete').hidden);assert(!obs.get('harbourBoat').hidden);assert(!obs.get('courtHero').hidden);for(let i=12;i<=18;i++)assert(obs.t.isChallengeCompleted(i));
 assert(obs.t.polynomialEqual('8 + x','x+8'));assert(obs.t.polynomialEqual('(x+1)^2','x^2+2x+1'));assert(obs.t.polynomialEqual('2b - 1','2b-1'));assert(!obs.t.polynomialEqual('x+7','x+8'));assert(!obs.t.polynomialEqual('alert(1)','x+8'));assert(!obs.t.polynomialEqual('1/x','x'));
 assert.equal(obs.t.world,4);assert.equal(obs.t.stage,19);assert.equal(obs.get('courtCount').textContent,'0 / 6 défis validés');assert(obs.get('courtBackground').src.includes('forge-jardins-phenix-v0377.png'));assert.equal(obs.get('courtWorldTitle').textContent,'Niveau 4');
 obs.t.moveCourt(1);await obs.advance(650);
 for(let i=0;i<6;i++){
  assert.equal(obs.t.stage,i+19);obs.t.showQuiz();assert.equal(obs.t.limit,limits[i+7]*2000);assert.equal(obs.get('calculatorToggle').hidden,false);assert(obs.get('quizScreen').style.backgroundImage.includes('observatoryArts-'+artIndices[i+7]));assert(obs.get('.quiz-brand small').textContent.includes('4'));
  for(let j=0;j<10;j++){const q=obs.t.questions[obs.t.index];obs.get('quizAnswer').value=typeof q.answer==='object'?q.answer.n+'/'+q.answer.d:String(q.answer).replace('.',',');obs.t.gradeAnswer(false);await obs.advance(1400)}
  assert.equal(obs.t.correct,10);assert(obs.t.isChallengeCompleted(i+19));obs.t.closeQuiz(true);await obs.advance(i===5?18000:650);
 }
 assert.equal(obs.t.stage,25);assert.equal(obs.t.courtAt,7);assert.equal(obs.get('courtCount').textContent,'6 / 6 défis validés');assert.equal(obs.get('trialGroupCount0').textContent,'2 / 2');assert.equal(obs.get('trialGroupCount3').textContent,'1 / 1');assert(!obs.get('courtComplete').hidden);assert(obs.get('enterLevelFour').hidden);assert(obs.get('courtVictoryStatus').textContent.includes('Six'));
 obs.get('courtCompleteClose').events.click();obs.t.leaveCourt();assert.equal(obs.t.world,3);assert.equal(obs.t.stage,12);obs.t.leaveCourt();assert.equal(obs.t.world,2);assert.equal(obs.t.stage,5);assert.equal(obs.get('courtCount').textContent,'0 / 6 défis validés');obs.get('skipLevelTwo').events.click();obs.get('observatoryEnter').events.click();obs.t.moveCourt(1);await obs.advance(650);assert.equal(obs.get('courtTrialStart').textContent,'Rejouer');obs.t.skipCompletedChallenge();await obs.advance(650);assert.equal(obs.t.stage,13);
 const og=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','relatifs','fractions',...moduleKeys.map(k=>'niveau2-'+k)])},true);og.t.enterCourt();og.t.showObservatoryEntrance(false);assert(!og.get('observatoryEntrance').hidden);assert(og.get('observatoryEntranceScene').classList.contains('playing'));await og.advance(3300);assert(og.get('observatoryEntranceScene').classList.contains('gate-open'));await og.advance(4000);assert(og.get('observatoryEntranceScene').classList.contains('arrived'));assert.equal(og.get('observatoryEntranceHero').src,'heroIdle-6');og.get('observatoryEnter').events.click();assert.equal(og.t.world,3);og.t.moveCourt(1);await og.advance(15000);assert.equal(og.t.courtAt,1);assert(!og.get('courtTrial').hidden);og.t.leaveCourt();assert.equal(og.t.world,2);og.t.showObservatoryEntrance();await og.advance(100);og.t.hideObservatoryEntrance();await og.advance(8000);assert(og.get('observatoryEntrance').hidden);assert(!og.get('observatoryEntranceScene').classList.contains('gate-open'));
 const nolock=app();nolock.t.showObservatoryEntrance(false);assert(nolock.get('observatoryEntrance').hidden);nolock.t.enterCourt(3);assert(nolock.get('courtScreen').hidden);
 for(const key of ['mult10','mult_rel','arrondir','carre','moyenne','conversions2','angles','tableau_prop2','pct_variation','probas_des','reductions','eq_niv2','eq_niv7'])for(let z=0;z<25;z++){const qs=obs.t.LEVEL_THREE_MODULES[key].gen();assert.equal(qs.length,10);for(const q of qs)assert(typeof q.ans==='object'?q.ans.d!==0:typeof q.ans==='string'?q.ans.length>0:Number.isFinite(q.ans))}

 const full=app({'maths-quest-completed-challenges-v1':JSON.stringify(['tables','relatifs','fractions',...moduleKeys.map(k=>'niveau2-'+k),...Object.keys(obs.t.LEVEL_THREE_MODULES).map(k=>'niveau3-'+k)])},true);
 full.t.enterCourt(3);for(let n=1;n<=7;n++){full.t.moveCourt(n);await full.advance(18000);assert.equal(full.t.courtAt,n);assert.equal(full.get('courtHero').src,'heroIdle-6')}
 full.t.moveCourt(8);assert(full.get('courtScreen').classList.contains('harbour-departure'));await full.advance(11000);assert.equal(full.t.world,3);assert(!full.get('harbourPassenger').hidden);assert.equal(full.get('harbourGangplank').getAttribute('visibility'),'hidden');assert(full.get('courtHero').hidden);assert(!full.get('boatSkip').hidden);await full.advance(10000);assert.equal(full.t.world,4);assert.equal(full.t.courtAt,0);assert(full.get('boatSkip').hidden);assert(!full.get('courtHero').hidden);
 // Reset during sailing cancels navigation; skip reaches level four only once.
 for(const skip of [false,true]){
   full.t.enterCourt(3);for(let n=1;n<=7;n++){full.t.moveCourt(n);await full.advance(18000)}full.t.moveCourt(8);await full.advance(11000);
   if(skip)full.get('boatSkip').events.click();else full.get('courtReset').events.click();
   await full.advance(10000);assert.equal(full.t.world,skip?4:3);assert.equal(full.t.courtAt,0);assert(!full.get('courtHero').hidden);assert(full.get('boatSkip').hidden);assert(!full.get('courtScreen').classList.contains('harbour-departure'));
 }
 console.log('PASS bateau : quai dévoilé après sept épreuves, embarquement, traversée automatique, mouvements réduits, annulation au retour et passage rapide.');
 full.t.enterCourt(4);for(let n=1;n<=7;n++){full.t.moveCourt(n);await full.advance(18000);assert.equal(full.t.courtAt,n);assert.equal(full.get('courtHero').src,'heroIdle-6')}assert.equal(full.get('courtCount').textContent,'6 / 6 défis validés');assert(full.get('courtVictoryScene').classList.contains('finished'));full.t.leaveCourt();assert.equal(full.t.world,3);
 console.log('PASS niveaux 3 et 4 : 7+6 modules, calculatrice, polynômes, progression conservée, accès au niveau 4, carte de Forge, quêtes, sauvegarde/rejouer/passer et retours.');
 console.log('PASS niveau 2 : six modules originaux, durées, virgules, fractions équivalentes, verrouillage, parcours complet, 6/6, rejouer/passer, échec sans avance, sauvegarde et annulation de trajet.');
 console.log('PASS: entrée niveau 2 verrouillée avant validation, déclenchement au pont, marche de dos, porte ouverte à 3,2 s, fin à 7,2 s, revoir/passer/retour et annulation ; plein écran racine carte/transition/exercice, ancien plein écran partiel libéré, champ fractions actif et focus, saisie via formulaire acceptée ; parcours complet tables → relatifs → fractions → pont, 7/10 refusé, 8/10 validé, timer 30 s et expiration, 3 coches/3, sauvegarde, rejouer/passer, retour et annulation, 100 tirages du pool GitHub.');
})().catch(e=>{console.error(e);process.exit(1)});
