'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  // Сохраняем переходы со старых постов, без передачи параметров рекламных ссылок.
  function previousLinks() {
    const aliases = {form:'join',leadForm:'join',price:'join',timer:'join',after:'join',faq:'questions',
      katya:'trainer',proof:'stories',reviews:'stories',hero:'main',inside:'day',food:'day',book:'day',fit:'weeks'};
    const alias = location.hash.slice(1);
    if (!Object.hasOwn(aliases,alias)) return;
    const dest = document.getElementById(aliases[alias]);
    if (dest) dest.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange',previousLinks);
  window.addEventListener('load',previousLinks);
  const started = performance.now();
  // Сервис игнорирует заявки быстрее двух секунд. Время берём с монотонных часов.
  const elapsed = () => performance.now() - started;
  const minFillMs = 2000;
  let pageSession = 0;
  window.addEventListener('pagehide',()=>{pageSession++});
  const form = one('#signup');
  const fields = one('#fields');
  const response = one('#received');
  const feedback = one('#send-error');
  const channel = () => form.elements.channel.value;
  const name = one('#name'), contact = one('#contact'), consent = one('#consent');
  const channels = {
    telegram:['Твой Telegram','@ник или номер телефона'],
    vk:['Твой профиль ВКонтакте','Ссылка на профиль или ник'],
    phone:['Телефон','Номер с кодом страны']
  };
  let busy = false, done = false, selected = channel();
  const again78=one('#again78'),repeat78=one('#confirm-again78');
  function lost78(){
    again78.hidden=false;repeat78.checked=false;
    feedback.textContent='Ответ не пришёл. Заявка могла дойти. Сначала уточни у Кати, получила ли она её.';
  }
  repeat78.addEventListener('change',()=>{one('#send').disabled=busy||!repeat78.checked});
  const drafts = new Map();
  function invalid(input,message) {
    one('#'+input.id+'-error').textContent = message;
    if (message) input.setAttribute('aria-invalid','true');
    else input.removeAttribute('aria-invalid');
    return Boolean(message);
  }
  function updateContact() {
    drafts.set(selected,contact.value);
    selected = channel();
    const [label,hint] = channels[selected];
    one('#contact-label').textContent = label;
    contact.type = selected==='phone'?'tel':'text';
    contact.placeholder = hint;
    contact.value = drafts.get(selected) || '';
    invalid(contact,'');
    feedback.textContent = '';
  }
  one('#channels').addEventListener('change', updateContact);
  [name, contact, consent].forEach(field=>field.addEventListener('input',()=>{
    invalid(field,'');feedback.textContent='';
  }));
  function validate() {
    const raw = contact.value.trim();
    const phone = /^\+?[\d ()-]+$/.test(raw) && /^[0-9]{7,15}$/.test(raw.replace(/\D/g,''));
    let issue = raw.length<3 ? 'Укажи контакт для связи.' : '';
    if (!issue && channel()==='phone' && !phone) issue='Проверь номер телефона и код страны.';
    if (!issue && channel()==='telegram' && !phone && !/^(?:@|(?:https?:\/\/)?t\.me\/)?[a-z][a-z0-9_]{3,31}$/i.test(raw))
      issue='Укажи свой ник в Telegram или номер телефона.';
    if (!issue && channel()==='vk' && !/^(?:(?:https?:\/\/)?(?:m\.)?vk\.(?:ru|com)\/|@)?[\w.-]{3,80}\/?$/i.test(raw))
      issue='Укажи ник или ссылку на профиль ВКонтакте.';
    const failed = [[name, name.value.trim().length<2?'Напиши, как тебя зовут.':''],[contact,issue],
      [consent, consent.checked?'':'Для заявки нужно согласие на обработку данных.']]
      .filter(([field,text])=>invalid(field,text));
    if (failed.length) failed[0][0].focus();
    return !failed.length;
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if (done || busy || (!again78.hidden&&!repeat78.checked)) return;
    feedback.textContent='';
    if(!validate())return;
    if(one('#website').value || !production()) {
      feedback.textContent='На этой странице отправка недоступна. Напиши Кате напрямую.';
      return;
    }
    const session = pageSession;
    busy=true;
    form.setAttribute('aria-busy','true');
    const send=one('#send'), label=one('#send span'), caption=label.textContent;
    const january78=one('#join').dataset.state==='january';
    const changed78=()=>{window.dispatchEvent(new Event('fit-season'));return january78&&one('#join').dataset.state!=='january'};
    send.disabled=true;
    label.textContent='Готовим заявку…';
    let timeout;
    try{
      // Пока ждём, контакт и флажок остаются доступными.
      for(let ms=minFillMs-elapsed();ms>0;ms=minFillMs-elapsed()){
        await new Promise(resolve=>setTimeout(resolve,ms));
      }
      if(session!==pageSession)return;
      if(!validate())return;
      if(one('#website').value || !production()) {
        feedback.textContent='На этой странице отправка недоступна. Напиши Кате напрямую.';
        return;
      }
      if(changed78()){
        feedback.textContent='Январский поток уже начался. Заявка не отправлена. Можно узнать о следующем наборе.';
        return;
      }
      const price=one('#join').dataset.fitPlan;
      const quote=['return','deal'].includes(price)?' · уточнить 3 000 ₽':price==='full'?' · уточнить 5 000 ₽':'';
      const body = {name:name.value.trim().slice(0,60), contact:contact.value.trim().slice(0,80),
        ctype:channel(), comment:'', flowText:document.querySelector('#join').dataset.state==='january' && Date.now()<Date.parse('2027-01-11T00:00:00+03:00')?'Fit Club · 11 января 2027'+quote:'Вопрос о следующем потоке', promo:'', ref:'', again:false,
        consent:consent.checked, hp:one('#website').value, t:elapsed()};
      fields.disabled=true;
      label.textContent='Отправляем…';
      const controller=new AbortController();
      timeout=setTimeout(()=>controller.abort(),20000);
      if(!again78.hidden)repeat78.checked=false;
      const answer=await fetch('https://fitclub-tg.syrokov.workers.dev/lead',{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),
        mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal
      });
      if(answer.status===429)feedback.textContent='Слишком много попыток. Подожди немного или напиши Кате напрямую.';
      else if(answer.ok && (await answer.json()).ok===true){
        done=true;again78.hidden=true;
        drafts.clear();
        form.reset();
        fields.hidden=true;
        response.hidden=false;
      }else if(answer.status>=500||answer.ok)lost78();
      else feedback.textContent='Сервис не подтвердил заявку. Проверь контакт или напиши Кате напрямую.';
    }catch{
      lost78();
    }finally{
      clearTimeout(timeout);
      busy=false;
      fields.disabled=false;
      send.disabled=!again78.hidden&&!repeat78.checked;
      const crossed78=changed78();
      label.textContent=crossed78?'Узнать о наборе':caption;
      if(done&&crossed78)one('#received p').textContent='Заявка на январский поток отправлена. Катя свяжется с тобой и уточнит, можно ли ещё присоединиться.';
      form.removeAttribute('aria-busy');
      if(!done&&!feedback.textContent)return;
      const target=done?response:feedback;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center',behavior:'instant'});
    }
  });
  function production() {
    return location.origin==='https://vokorys.github.io' && /^\/fitclub-site\/(?:index\.html)?$/.test(location.pathname);
  }
  // Никакой отправки с копий или личных вводов в адресной строке.
  if(production()) fields.disabled=false;
})();
