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
      const workout = document.querySelectorAll('#weeks .beats i')[n-1]?.classList.contains('train');
      button.dataset.day = String(n);
      button.setAttribute('aria-pressed',String(n === current));
      button.setAttribute('aria-label',names[index]+', '+(10+n)+' января, '+(workout?'тренировка':'день отдыха'));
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
    document.querySelector('#received p').textContent = 'Катя свяжется с тобой и расскажет о ближайшем потоке.';
  };
  checkDate();
  window.addEventListener('pageshow',checkDate);
  document.addEventListener('visibilitychange',checkDate);
})();
