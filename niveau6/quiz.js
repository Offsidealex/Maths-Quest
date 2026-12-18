// Composant commun aux niveaux 6 à 12. Les exercices proviennent des modules AM1.
function lancerEpreuve({module,secondes,titre,niveau,monde,consigne,onRetour,onBilan,onSuite}){
 const el=id=>document.getElementById(id),dialog=el('quiz'),input=el('quizAnswer'),form=el('quizForm');
 const yn=module.ansType==='yesno',limit=secondes*1000;
 let questions,j,score,log,total,tickId,advance,done;
 function stop(){clearInterval(tickId);clearTimeout(advance)}
 function exit(){window.MQCalc.stop();stop();dialog.close();onRetour()}
 dialog.oncancel=e=>{e.preventDefault();exit()};
 el('quizBack').onclick=exit;
 dialog.querySelector('.quiz-brand small').textContent='L’Académie des Nombres · Niveau '+niveau;
 dialog.querySelector('.quiz-stage-label').firstChild.nodeValue=monde;
 dialog.querySelector('.quiz-title-wrap strong').textContent=titre;
 dialog.setAttribute('aria-label',titre);
 function format(x){return String(x).replace('.',',').toUpperCase()}
 function bilan(){window.MQCalc.stop();
  stop();
  const win=onBilan(score,log.map(({item,raw,ok,elapsed})=>({html:item.html,given:raw,ok,elapsed})));
  el('quizQuestions').hidden=true;el('quizResults').hidden=false;
  el('resultScore').textContent=score+' / 10';
  el('resultPercent').textContent=score*10+' % de bonnes réponses';
  el('resultMessage').textContent=win?'Le voilier t’attend au phare !':score>=8?'Épreuve réussie !':'Il faut 8 bonnes réponses pour valider cette épreuve.';
  el('quizTotalTime').textContent='Temps de réponse total · '+(total/1000).toLocaleString('fr-FR',{maximumFractionDigits:1})+' s';
  const recap=el('resultRecap');recap.replaceChildren();
  log.forEach(({item,raw,ok},k)=>{
   const row=document.createElement('div'),label=document.createElement('span'),res=document.createElement('strong');
   row.className='recap-row '+(ok?'good':'bad');
   label.textContent=(k+1)+'. '+item.html.replace(/<br>|<\/t[dh]>/gi,' · ').replace(/<[^>]+>/g,'').trim().replace(/ ·$/,'');
   res.textContent=(ok?'✓ ':'✗ ')+(raw||'Temps écoulé')+(ok?'':' → '+format(item.ans));
   res.style.color=ok?'#216134':'#932314';row.append(label,res);recap.append(row)
  });
  el('retryQuiz').onclick=start;
  el('finishQuiz').textContent=win?'Embarquer au phare':score>=8?'Continuer ›':'← Retour à la carte';
  el('finishQuiz').onclick=()=>{exit();if(win||score>=8)onSuite(win)};
  el('finishQuiz').focus()
 }
 function ask(){window.MQCalc.start();
  stop();done=false;
  const item=questions[j],feedback=el('quizFeedback');
  el('questionLabel').textContent='QUESTION '+(j+1)+' / 10';
  el('quizScore').textContent=score;
  el('quizProgressFill').style.width=(j*10)+'%';
  let html=item.html.includes("<")?item.html:item.html.replace(/(\d) (?=(?:kg|cm|mL|mm|cL|km|g|m|L)\b|\d{3}\b)/g,"$1 ");
  if(module===AM1.effectif_total){
   html='<table>'+html.split('<br>').map(r=>{
    const [label,vals]=r.split(':');
    return '<tr><th scope="row">'+label+'</th>'+vals.split('|').map(v=>'<td>'+v+'</td>').join('')+'</tr>'
   }).join('')+'</table>';
  }
  el('quizOperation').innerHTML=(consigne?'<span class="instruction">'+consigne+'</span>':'')+html;
  input.hidden=input.disabled=yn;input.value='';input.inputMode=module.ansType==='int'?'numeric':'decimal';
  el('quizSubmit').hidden=el('quizSubmit').disabled=yn;el('yesNo').hidden=!yn;
  feedback.textContent='';feedback.className='quiz-feedback';
  const begin=performance.now();
  function respond(raw){
   if(done||!dialog.open)return;
   const elapsed=performance.now()-begin,timeout=elapsed>=limit;
   if(!timeout&&!yn&&!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(raw.trim())){
    feedback.textContent='Saisis un nombre sans unité.';input.focus();return
   }
   done=true;window.MQCalc.stop();stop();total+=Math.min(elapsed,limit);
   const ok=!timeout&&correctAM(module,item.ans,raw);
   if(ok)score++;
   log.push({item,raw:timeout?'':raw.slice(0,1000),ok,elapsed:Math.round(Math.min(elapsed,limit))});
   input.disabled=el('quizSubmit').disabled=el('oui').disabled=el('non').disabled=true;
   if(yn){el(item.ans).classList.add('correct');if(!ok&&!timeout)el(raw).classList.add('incorrect')}
   feedback.className='quiz-feedback '+(ok?'good':'bad');
   feedback.textContent=ok?'✓ Bravo !':(timeout?'Temps écoulé':'Pas tout à fait')+' · Réponse attendue : '+format(item.ans);
   el('quizScore').textContent=score;
   el('quizProgressFill').style.width=((j+1)*10)+'%';
   advance=setTimeout(()=>{if(++j===10)bilan();else ask()},1400)
  }
  form.onsubmit=e=>{e.preventDefault();if(!yn)respond(input.value.trim())};
  for(const name of ['oui','non']){const b=el(name);b.disabled=false;b.className='quiz-submit';b.onclick=()=>respond(name)}
  function tick(){
   const f=Math.max(0,1-(performance.now()-begin)/limit),arc=el('quizTimerArc'),num=el('quizTimerNumber');
   arc.style.strokeDasharray=String(54*Math.PI);arc.style.strokeDashoffset=String(54*Math.PI*(1-f));
   arc.style.stroke=num.style.color=f>.4?'#2455ef':f>.2?'#ce7809':'#bd2719';
   num.textContent=Math.ceil(secondes*f);if(!f)respond('')
  }
  tickId=setInterval(tick,100);tick();
  (yn?el('oui'):input).focus()
 }
 function start(){
  questions=module.gen();j=score=total=0;log=[];
  el('quizResults').hidden=true;el('quizQuestions').hidden=false;
  if(!dialog.open)dialog.showModal();
  ask()
 }
 start()
}
