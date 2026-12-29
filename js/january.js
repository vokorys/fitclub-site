'use strict';
(() => {
  const find = id => document.getElementById(id);
  const picker = find('program-day'), tally = find('tally');
  const ribbon = document.querySelector('.january');
  // Не пролистываем все интерактивные сцены между стартом и регистрацией.
  document.querySelectorAll('a[href="#prices"],a[href="#signup"]').forEach(link => {
    link.addEventListener('click',e=>{
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const target = find(link.hash.slice(1));
      if(!target) return;
      e.preventDefault();
      if (location.hash !== link.hash) history.pushState(null,'',link.hash);
      target.focus({preventScroll:true});
      const wide = matchMedia('(min-width:820px) and (min-height:490px)').matches;
      (wide ? find('signup') : target).scrollIntoView({block:'start',behavior:'instant'});
    });
  });
  const names = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
  const keys = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
  const buttons = keys.map((short,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls','session week-plan');
    const text = document.createElement('span'), day = document.createElement('strong');
    text.textContent = short;
    button.append(text, day);
    button.addEventListener('click',() => {
      picker.value = button.dataset.day;
      picker.dispatchEvent(new Event('input',{bubbles:true}));
    });
    ribbon.appendChild(button);
    return {button,day,index};
  });
  const calendar = () => {
    const current = Number(picker.value);
    const start = current - ((current - 1) % 7);
    buttons.forEach(({button,day,index}) => {
      const n = start + index;
      const minutes = document.querySelectorAll('#weeks .beats i')[n-1]?.dataset.minutes;
      const workout = !!minutes;
      button.dataset.duration = minutes ? minutes+' мин' : '';
      button.dataset.day = String(n);
      button.setAttribute('aria-pressed',String(n === current));
      button.setAttribute('aria-label',names[index]+', '+(10+n)+' января, '+(workout?'тренировка, видео '+minutes+' мин':n===21?'итоги трёх недель, день отдыха':'день отдыха'));
      button.classList.toggle('has-session',!!workout);
      day.textContent = String(10+n);
    });
  };
  if (picker.parentElement.querySelectorAll('i').length === 21) {
    calendar();
    new MutationObserver(calendar).observe(tally,{childList:true});
    ribbon.hidden = false;
  } else {
    document.querySelector('.choose-day').textContent = 'Выбери день и посмотри программу.';
  }
  // Дату и стоимость январского потока оставляем в программе и после старта.
  // В этот момент заявка становится вопросом о доступных местах и ближайшей группе.
  const offer = find('join');
  const checkDate = () => {
    const hasStarted = Date.now() >= Date.parse('2027-01-11T00:00:00+03:00');
    if (!hasStarted || offer.dataset.state !== 'january') return;
    offer.dataset.state = 'enquiry';
    document.querySelector('.enrol-now').firstChild.nodeValue = 'Уточнить набор ';
    document.querySelector('.to-form').firstChild.nodeValue = 'Уточнить набор ';
    document.querySelector('.mast-join').textContent = 'Узнать о наборе';
    document.querySelector('.form-tag').textContent = 'Связаться с Катей';
    document.querySelector('.price-reminder').hidden = true;
    find('fields').querySelector('legend').textContent = 'Вопрос о ближайшем потоке';
    find('promise').textContent = 'Здесь показана программа январской группы. Оставь контакт, чтобы узнать у Кати, когда можно присоединиться и сколько это будет стоить.';
    document.querySelector('.season-summary time').textContent = 'Январь 2027';
    document.querySelector('.season-summary a').textContent = 'Условия потока';
    document.querySelector('#send span').textContent = 'Узнать о наборе';
    if(find('received').hidden)document.querySelector('#received p').textContent = 'Катя свяжется с тобой и расскажет о ближайшем потоке.';
  };
  checkDate();
  const left=Date.parse('2027-01-11T00:00:00+03:00')-Date.now();
  if(left>0&&left<2147483000)setTimeout(checkDate,left+100);
  window.addEventListener('fit-season',checkDate);
  window.addEventListener('pageshow',checkDate);
  document.addEventListener('visibilitychange',checkDate);
})();

;// Выбор добровольный. Обычно посетительница может сразу отправить форму.
// Смена цены — явное действие. При возвращении из фона повторно проверяем дату.
(()=>{
 const get=id=>document.getElementById(id)
 const offer=get('join'),price=get('prices'),notice=get('promise'),summary=get('plan-summary')
 const choices=Array.from(price.querySelectorAll('button[data-fit-plan]'))
 const policy=notice.textContent,oldHeadline=document.querySelector('.price-reminder strong')
 const oldText=oldHeadline.textContent,reply=get('received').querySelector('p')
 const change=document.querySelector('.price-reminder a'),linkText=change.textContent
 const steps={
   full:['Полная стоимость','5 000 ₽','Три недели с тренировками, меню и поддержкой Кати. Сейчас платить не нужно.'],
   return:['Уже участвовала','3 000 ₽','Цена для тех, кто возвращается. Катя подтвердит участие и пришлёт личный код.'],
   deal:['По акции','3 000 ₽','Уточни у Кати, действует ли акция для тебя. Она подтвердит цену до оплаты.']
 }
 const beforeStart=()=>Date.now()<Date.parse('2027-01-11T00:00:00+03:00')&&offer.dataset.state==='january'
 function setPlan(name=''){
   const plan=Object.hasOwn(steps,name)&&beforeStart()?name:''
   if(plan)offer.dataset.fitPlan=plan;else delete offer.dataset.fitPlan
   const shown=plan||(beforeStart()?'full':'')
   for(const c of choices)c.setAttribute('aria-pressed',String(shown===c.dataset.fitPlan))
   if(summary.hidden!==!plan)summary.hidden=!plan
   if(!beforeStart())return
   if(!plan){notice.textContent=policy;oldHeadline.textContent=oldText;summary.textContent='';change.textContent=linkText;return}
   const [label,cost,hint]=steps[plan]
   notice.textContent=hint
   oldHeadline.textContent=label+' · '+cost
   change.textContent='Изменить'
   summary.textContent='В заявке укажем выбранную цену.'
 }
 for(const button of choices)button.addEventListener('click',()=>{
   if(!beforeStart()||get('signup').hasAttribute('aria-busy')||get('fields').hidden)return
   const target=button.dataset.fitPlan
   if(offer.dataset.fitPlan!==target)setPlan(target)
 })
 const lock=()=>{
   const started=!beforeStart(),done=get('fields').hidden
   if(started&&(offer.dataset.fitPlan||choices.some(c=>c.getAttribute('aria-pressed')==='true')))setPlan()
   const busy=get('signup').hasAttribute('aria-busy')
   for(const c of choices)c.disabled=started||busy||done
   if(started||done){
     price.classList.remove('selectable')
     get('price-caption').textContent='Стоимость январского потока'
   }
   if(done&&beforeStart()){
      if(offer.dataset.fitPlan)reply.textContent='В заявке указана выбранная цена. Катя уточнит условия и пришлёт личный код после подтверждения участия.'
      delete offer.dataset.fitPlan
   }
 }
 new MutationObserver(lock).observe(offer,{attributes:true,subtree:true,attributeFilter:['data-state','aria-busy','hidden']})
 window.addEventListener('pageshow',lock)
 document.addEventListener('visibilitychange',lock)
 setPlan()
 lock()
})();
