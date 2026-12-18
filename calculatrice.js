(()=>{
 const quizScreen=document.getElementById('quiz'),answer=document.getElementById('quizAnswer'),den=document.getElementById('den');
 let qInput=answer,quizActive=false,completed=true;
 for(const field of [answer,den])field?.addEventListener('focus',()=>{qInput=field});
    const calcDrawer=document.getElementById('calculatorDrawer');
    const calcToggle=document.getElementById('calculatorToggle');
    const calcDisplay=document.getElementById('calculatorDisplay');
    const calcCopy=document.getElementById('calculatorCopy');
    let calcExpression='',calcEvaluated=false,calcResult=null;
    function calculateExpression(source){
      const s=source.replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s/g,'');
      if(!s||s.length>120||/[^\d.+*/()\-]/.test(s))throw Error('Calcul incomplet');
      let i=0;
      function atom(){
        if(s[i]==='+'){i++;return atom()}
        if(s[i]==='-'){i++;return -atom()}
        if(s[i]==='('){i++;const value=sum();if(s[i++]!==')')throw Error('Parenthèse manquante');return value}
        const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);if(!m)throw Error('Calcul incomplet');i+=m[0].length;return Number(m[0]);
      }
      function product(){let v=atom();while(s[i]==='*'||s[i]==='/'){const op=s[i++],n=atom();if(op==='/'&&n===0)throw Error('Division par zéro');v=op==='*'?v*n:v/n}return v}
      function sum(){let v=product();while(s[i]==='+'||s[i]==='-'){const op=s[i++],n=product();v=op==='+'?v+n:v-n}return v}
      const value=sum();if(i!==s.length)throw Error('Calcul incomplet');if(!Number.isFinite(value)||Math.abs(value)>1e15)throw Error('Résultat trop grand');return Number(value.toPrecision(12));
    }
    function resetCalculator(){calcExpression='';calcEvaluated=false;calcResult=null;calcDisplay.value='0';calcCopy.disabled=true;document.getElementById('calculatorStatus').textContent='';}
    function closeCalculator(focus=false){calcDrawer.hidden=true;quizScreen.classList.remove('calculator-open');calcToggle.setAttribute('aria-expanded','false');if(focus)calcToggle.focus({preventScroll:true})}
    function calculatorKey(key){
      if(calcDrawer.hidden||!quizActive)return;
      document.getElementById('calculatorStatus').textContent='';
      if(key==='C'){resetCalculator();return}
      if(['=','√','x²'].includes(key)){
        try{
          const n=calculateExpression(calcExpression);
          if(key==='√'&&n<0)throw Error('Racine impossible pour un nombre négatif');
          calcResult=key==='√'?Math.sqrt(n):key==='x²'?n*n:n;
          if(Math.abs(calcResult)>1e15)throw Error('Résultat trop grand');
          calcExpression=calcResult.toLocaleString('en-US',{useGrouping:false,maximumSignificantDigits:12});calcEvaluated=true;calcDisplay.value=calcExpression.replace('.',',');calcCopy.disabled=completed||qInput.disabled||qInput.hidden;}
        catch(e){document.getElementById('calculatorStatus').textContent=e.message;calcResult=null;calcCopy.disabled=true}return;
      }
      if(key==='Backspace'){calcExpression=calcExpression.slice(0,-1)}
      else if(/^[\d.,+*/()\-]$/.test(key)){
        if(calcEvaluated&&/[\d.,(]/.test(key))calcExpression='';
        if(calcExpression.length>=120)return;calcExpression+=key.replace(',','.');
      }else return;
      calcEvaluated=false;calcResult=null;calcCopy.disabled=true;calcDisplay.value=(calcExpression||'0').replace(/\./g,',').replace(/\*/g,'×').replace(/\//g,'÷');
    }
    calcToggle.addEventListener('click',()=>{
      if(!quizActive)return;
      if(!calcDrawer.hidden){closeCalculator(true);return}
      calcDrawer.hidden=false;quizScreen.classList.add('calculator-open');calcToggle.setAttribute('aria-expanded','true');calcDisplay.focus({preventScroll:true});positionCalculator();
    });
    document.getElementById('calculatorClose').addEventListener('click',()=>closeCalculator(true));
    const calculatorKeys=['C','Backspace','(',')','7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','√','x²'];
    calculatorKeys.forEach((key,i)=>document.getElementById('calculatorKey'+i).addEventListener('click',()=>calculatorKey(key)));
    calcDrawer.addEventListener('keydown',event=>{
      if(event.ctrlKey||event.metaKey||event.altKey)return;
      if(event.key==='Escape'){event.preventDefault();closeCalculator(true);return}
      if(event.key==='Enter'&&['calculatorCopy','calculatorClose'].includes(event.target?.id))return;
      const key=event.key==='Enter'?'=':event.key==='Delete'?'C':event.key;
      if(key==='='||key==='C'||key==='Backspace'||/^[\d.,+*/()\-]$/.test(key)){event.preventDefault();calculatorKey(key)}
    });
    calcCopy.addEventListener('click',()=>{
      if(!quizActive||completed||qInput.disabled||qInput.hidden||!calcEvaluated||calcResult===null)return;
      qInput.value=qInput.type==='number'?calcExpression:calcExpression.replace('.',',');qInput.focus({preventScroll:true});document.getElementById('calculatorStatus').textContent='Résultat reporté. Clique sur Valider pour répondre.';
    });

    // Center the calculator in the actual free space beside the exercise.
    function positionCalculator(){
      if(calcDrawer.hidden)return;
      const toggleBounds=calcToggle.getBoundingClientRect();
      const cardBounds=document.getElementById('quizCard').getBoundingClientRect();
      const top=Math.max(8,toggleBounds.top);
      calcDrawer.style.top=top+'px';
      calcDrawer.style.bottom='auto';
      calcDrawer.style.maxHeight=Math.max(0,window.innerHeight-top-12)+'px';
      calcDrawer.style.height=window.innerWidth>=960?Math.max(0,Math.min(cardBounds.bottom-top,window.innerHeight-top-12))+'px':'';
      if(window.innerWidth<960){calcDrawer.style.right='10px';return}
      const edge=document.querySelector('.quiz-content').getBoundingClientRect().right;
      const width=calcDrawer.getBoundingClientRect().width;
      calcDrawer.style.right=Math.max(12,(window.innerWidth-edge-width)/2)+'px';
    }
    new ResizeObserver(positionCalculator).observe(document.querySelector('.quiz-content'));
    window.addEventListener('resize',positionCalculator);

 window.MQCalc={
  start(){qInput=answer;quizActive=true;completed=false;closeCalculator();resetCalculator();calcToggle.hidden=false},
  stop(){quizActive=false;completed=true;closeCalculator();calcToggle.hidden=true}
 };
})();
