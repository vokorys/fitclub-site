'use strict';

(() => {
  const root = document.documentElement;
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const clamp = value => Math.max(0, Math.min(1, value));
  const twoDigits = number => String(number).padStart(2, '0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const theme = one('#theme');
  let chosen = false;
  try { chosen = ['light','dark'].includes(localStorage.getItem('fc-site-theme')); } catch {}
  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-checked', String(dark));
    one('[name="theme-color"]').content = dark ? '#120b0e' : '#f4ede4';
  }
  setTheme(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    chosen = true;
    document.body.classList.add('themed');
    theme.classList.add('crossing');
    setTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('fc-site-theme', root.dataset.theme); } catch {}
  });
  theme.addEventListener('animationend', () => theme.classList.remove('crossing'));
  systemTheme.addEventListener('change', event => { if (!chosen) setTheme(event.matches); });

  // Один день. Положение телефона, отметка времени и активный шаг зависят
  // от естественной прокрутки. На коротком экране остаются кнопки.
  const day = one('#day');
  const stage = one('.day-stage');
  const mast = one('#mast');
  const tabs = all('[data-step]');
  const chapters = all('[data-chapter]');
  const screens = all('.device .screen');
  const swap = one('#swap');
  const mealText = one('#meal-text');
  const defaultMeal = mealText.textContent;
  const counter = one('.readout span');
  const phone = one('.device');
  // Фокус внутри нативного dialog может запустить прокрутку документа
  // под ним. Возвращаем именно открытый шаг даже при быстром закрытии.
  const positionsBeforeDialog = new WeakMap();
  function showDialog(dialog) {
    if (dialog.open) return;
    const top = scrollY;
    positionsBeforeDialog.set(dialog,top);
    dialog.showModal();
    window.scrollTo({top,behavior:'instant'});
  }
  const action = one('#stage-action');
  const portion = one('#portion');
  const grams = one('#grams');
  let confirmed = null;
  const number = new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
  // Тот же огурец, что в локальном справочнике приложения (FDC 168409).
  // На странице только пример: фотография не загружается и модель не запускается.
  // Это только два выбранных продукта. Калорийность завтраков в книге округлена.
  function pairEnergy(amount) {
    return '≈ ' + number.format(Math.round((swapped ? 350 : 290) + amount * .15)) + ' ккал';
  }
  function showPair(amount) {
    const foods = (swapped ? 'Овсяноблин' : 'Омлет') + ' и огурец';
    one('#pair-label').textContent = foods;
    one('#pair-total').textContent = pairEnergy(amount);
    one('.pair-line').style.setProperty('--breakfast',String(swapped ? 350 : 290));
    one('.pair-line').style.setProperty('--vegetable', String(amount * .15));
    one('[data-foods]').textContent = amount ? foods : '';
    one('[data-pair-energy]').textContent = amount ? pairEnergy(amount) : '';
  }
  function measure() {
    const fraction = grams.valueAsNumber / 100;
    const values = [15, .65, .11, 3.63].map(v=>number.format(v*fraction));
    one('#gram-label').textContent = grams.value + ' г';
    grams.setAttribute('aria-valuetext',grams.value + ' г');
    const labels = ['ккал','Белки','Жиры','Углеводы'];
    const result = values.map((value,i)=>{
      const item=document.createElement('span');
      const amount=document.createElement('b');
      amount.textContent=value+(i?' г':'');
      item.append(amount,labels[i]);
      return item;
    });
    one('#portion-result').replaceChildren(...result);
    showPair(grams.valueAsNumber);
  }
  function openPortion(){
    grams.value = String(confirmed ?? 100);
    one('#clear-portion').hidden = confirmed === null;
    measure();
    showDialog(portion);
  }
  function updatePortion(amount){
    confirmed = amount;
    showPair(amount);
    const weight = amount + ' г';
    const result = amount ? weight + ' · ≈ ' + number.format(amount * .15) + ' ккал' : '';
    const label = amount ? 'Огурец · ' + result : '';
    all('.sample-copy').forEach(copy=>{
      const portionLabel = copy.querySelector('[data-portion-label]');
      if (portionLabel) portionLabel.textContent = label;
      copy.firstElementChild.setAttribute('aria-hidden',String(!!amount));
      copy.lastElementChild.setAttribute('aria-hidden',String(!amount));
    });
    one('[data-sample-weight]').textContent = result || 'Вес пока не указан';
    one('[data-sample-state]').textContent = amount ? 'В примере отчёта' : 'Черновик';
    one('[data-sample-lunch]').hidden = !amount;
    one('[data-sample-lunch] b').textContent = result;
    one('#try-photo').firstChild.nodeValue = amount ? 'Изменить вес ' : 'Уточнить вес ';
    portion.close();
  }
  portion.addEventListener('close',()=>showPair(confirmed));
  grams.addEventListener('input',measure);
  one('#try-photo').addEventListener('click', openPortion);
  one('#accept-portion').addEventListener('click',()=>updatePortion(grams.valueAsNumber));
  one('#clear-portion').addEventListener('click',()=>updatePortion(null));
  phone.disabled = false;
  const zoom = one('#zoom');
  let index = 0;
  let swapped = false;
  let rolling = false;
  let previous = -1;
  function showStep(next) {
    index = next;
    day.style.setProperty('--step',String(next));
    action.textContent = ['Дальше · вес ↓','Дальше · занятие ↓','Дальше · отчёт ↓','К началу дня ↑'][next];
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === next)));
    chapters.forEach((part, i) => {
      if (i !== next && part.contains(document.activeElement)) tabs[next].focus({preventScroll:true});
      part.classList.toggle('present', i === next);
      part.inert = i !== next;
    });
    screens.forEach((screen, i) => {
      const current = i === (next === 0 && swapped ? screens.length-1 : next);
      screen.classList.toggle('present', current);
      screen.setAttribute('aria-hidden', String(!current));
    });
    counter.textContent = tabs[next].textContent + ' · ' + (next + 1) + ' из ' + tabs.length;
    phone.setAttribute('aria-label', 'Увеличить экран. ' + one('.device .present').dataset.caption);
  }
  phone.addEventListener('click', () => {
    const active = one('.device .present');
    const enlarged = active.cloneNode(true);
    enlarged.removeAttribute('id');
    enlarged.removeAttribute('aria-hidden');
    one('#zoom-card').replaceChildren(enlarged);
    showDialog(zoom);
  });
  one('.magnifier').addEventListener('click', () => phone.click());
  action.addEventListener('click',()=>{
    const tab = tabs[(index+1)%tabs.length];
    tab.click();
    tab.focus({preventScroll:true});
    if(!rolling) day.scrollIntoView({block:'start'});
  });
  function applyProgress(progress) {
    if (previous === progress) return;
    previous = progress;
    const next = Math.min(tabs.length - 1,Math.floor(progress * tabs.length));
    if (next !== index) showStep(next);
    day.style.setProperty('--p', progress.toFixed(4));
  }
  swap.addEventListener('click', () => {
    swapped = !swapped;
    showPair(confirmed);
    mealText.textContent = swapped ? 'Овсяноблин с бананом — около 350 ккал. Ягоды с фото добавь отдельно.' : defaultMeal;
    const breakfast = swapped ? 'Овсяноблин' : 'Омлет';
    one('[data-sample-breakfast]').textContent = breakfast;
    swap.setAttribute('aria-pressed',String(swapped));
    swap.firstChild.nodeValue = swapped ? 'Вернуть омлет ' : 'Выбрать овсяноблин ';
    showStep(0);
  });
  tabs.forEach((tab, i) => tab.addEventListener('click', () => {
    const position = (i + .5) / tabs.length;
    if (rolling) {
      const target = scrollY + day.getBoundingClientRect().top + (day.offsetHeight - stage.offsetHeight) * position;
      window.scrollTo({top:target,behavior:'instant'});
    }
    applyProgress(position);
  }));

  // A direct route to a real example. Don't override the browser's modified clicks.
  for (const link of all('[data-day-start]')) link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0) return;
    event.preventDefault();
    const tab = tabs[Number(link.dataset.dayStart)];
    if (location.hash !== '#day') history.pushState(null, '', '#day');
    tab.click();
    if (!rolling) day.scrollIntoView({block:'start',behavior:'instant'});
    tab.focus({preventScroll:true});
  });
  // When motion is disabled and the example is not sticky, the main entry still starts at breakfast.
  one('.hero .day-link').addEventListener('click',event=>{
    if (!rolling&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&event.button===0) applyProgress(.5/tabs.length);
  });

  // День в примере переключается только при явном выборе.
  const weeks = all('.timeline li');
  const weekButtons = all('[data-week]');
  const tally = one('#tally');
  const range = one('#program-day');
  const caption = one('.week-caption');
  const cover = one('.cover');
  const beats = one('.beats');
  // Публичные описания из Контент/workouts.json. Время — длина видео, без повторов и пауз.
  const workouts = [
    [29, "резинка, стул или диван, коврик", "Выпады и отжимания с колен"],
    [23, "резинка, полотенце, коврик", "Тяга с резинкой и ягодичный мост"],
    [20, "резинка, гантели, коврик", "Присед с выпадом и махи гантелями"],
    [23, "резинка, гантели, коврик", "Присед с резинкой и отжимания"],
    [18, "резинка или полотенце, гантели, коврик", "Тяга к поясу и «лодочка»"],
    [26, "резинка, гантели, коврик", "Ягодичный мост и махи гантелями"],
    [23, "резинка, гантели, стул или диван, коврик", "Выпады и обратные отжимания"],
    [21, "резинка, гантели, диван или кровать, стул", "Тяга с резинкой и пуловер"],
    [36, "гантели, степ-платформа, резинка, коврик", "Присед и зашагивания на степ"]
  ];
  const workoutDays = [0, 2, 4];
  // Три группы по семь делений. Высокие метки в точности совпадают с тренировками.
  for (let i = 0; i < 21; i++) {
    const beat = document.createElement('i');
    if (workoutDays.includes(i % 7)) beat.className = 'train';
    beats.appendChild(beat);
  }
  const ticks = Array.from({length:21}, () => range.parentElement.appendChild(document.createElement('i')));
  const arrows = all('.adjust-day');
  for(const arrow of arrows) arrow.addEventListener('click', () => {
    const n = range.valueAsNumber + Number(arrow.dataset.increment);
    if(n < 1 || n > 21) return;
    showDay(n);
  });
  function showDay(n) {
    for(const arrow of arrows) {
      const target = n + Number(arrow.dataset.increment);
      arrow.setAttribute('aria-disabled', String(target < 1 || target > 21));
    }
    const week = Math.floor((n - 1) / 7);
    const offset = (n - 1) % 7;
    // Расписание из приложения, день 1 — день старта потока.
    const workout = workoutDays.indexOf(offset);
    const activity = workout === -1
      ? 'Отдых или лёгкая зарядка'
      : 'Тренировка ' + (week * 3 + workout + 1) + ' из 9';
    const entry = workout === -1 ? null : workouts[week * 3 + workout];
    const kit = one('#session-kit');
    const note = one('#session-note');
    one('#session-title').textContent = entry ? entry[2] : n === 21 ? 'Подведи итоги трёх недель' : 'Время восстановиться';
    kit.textContent = entry ? 'Инвентарь · ' + entry[1] : n === 21
      ? 'Посмотри, какие занятия ты отметила в дневнике. Обсуди с Катей, что хочется продолжить.'
      : 'Плановой тренировки нет. Можно выбрать зарядку в приложении или отдохнуть.';
    note.hidden = !entry;
    note.textContent = entry ? 'Видео · ' + entry[0] + ' мин + время на повторы' : '';
    range.value = String(n);
    range.setAttribute('aria-valuetext', 'День ' + n + ' из 21, неделя ' + (week + 1) + '. ' + activity);
    range.parentElement.style.setProperty('--nx', String((n - 1) / 20));
    weeks.forEach((item, i) => {
      item.classList.toggle('active', i === week);
      item.hidden = i !== week;
      weekButtons[i].setAttribute('aria-pressed',String(i===week));
    });
    ticks.forEach((tick, i) => {
      tick.classList.toggle('on', i < n);
      tick.classList.toggle('last', i === n - 1);
      tick.style.setProperty('--rise', String(Math.max(0, 3 - Math.abs(i + 1 - n))));
    });
    tally.textContent = twoDigits(n);
    caption.textContent = activity;
    caption.parentElement.classList.toggle('rest-day', workout === -1);
  }
  weekButtons.forEach((button, i) => button.addEventListener('click', () => showDay(i * 7 + 1)));
  range.addEventListener('input', () => showDay(Number(range.value)));
  showDay(1);
  one('#home-plan').addEventListener('click', () => showDialog(one('#home')));
  one('#home-to-week').addEventListener('click', event => {
    event.preventDefault();
    positionsBeforeDialog.delete(one('#home'));
    one('#home').close();
    showDay(5);
    range.focus({preventScroll:true});
    one('.program-picker').scrollIntoView({block:'center'});
  });

  // Начало и конец каждой сцены привязаны к высоте окна. На коротком экране
  // фотография и текст попадают в поле зрения в разное время.
  const scenes = [
    [stage, 1, .2],
    [one('.week-text'), 1, .65],
    [one('.week-media'), 1.04, .23],
    [one('#trainer'), 1.08, .58],
    [one('.coach-reel'), 1, .4],
    [one('.coach-contact'), 1, .57],
    [one('.quotes'), 1, .58],
    [one('.offer'), .96, .55]
  ];
  // The compact guide and wide navigation share the same section boundaries.
  const guide = one('#guide');
  const contents = one('#contents');
  const navigation = all('#guide nav a').map(link => [
    link, link.hash === '#main' ? one('.hero') : one(link.hash),
    one('#mast nav a[href="'+link.hash+'"]')
  ]);
  contents.addEventListener('click', () => {
    contents.setAttribute('aria-expanded','true');
    showDialog(guide);
    guide.scrollTop = 0;
  });
  guide.addEventListener('close', () => {
    contents.setAttribute('aria-expanded','false');
    // WebKit can leave the focus on body after closing with Escape.
    if (positionsBeforeDialog.has(guide) && !guide.open) contents.focus({preventScroll:true});
  });
  for (const [link, section] of navigation) {
    link.addEventListener('click', e => {
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();
      positionsBeforeDialog.delete(guide);
      guide.close();
      const target = one(link.hash);
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      target.scrollIntoView({block:'start',behavior:'instant'});
      section.setAttribute('tabindex','-1');
      section.focus({preventScroll:true});
    });
  }
  let activeLink;
  let frame = 0;
  function render() {
    frame = 0;
    const h = Math.max(innerHeight, 1);
    const read = clamp(scrollY / Math.max(1, root.scrollHeight - h));
    const activeDialog=one('dialog[open]');
    const heldTop=positionsBeforeDialog.get(activeDialog);
    const progress = rolling ? clamp(((heldTop ?? scrollY) - scrollY - day.getBoundingClientRect().top) / Math.max(1,day.offsetHeight - stage.offsetHeight)) : (index + .5) / tabs.length;
    const positions = reduced.matches ? [] : scenes.map(([node,start,end]) => {
      const t = clamp((start - node.getBoundingClientRect().top / h) / (start - end));
      return (t * t * (3 - 2 * t)).toFixed(3);
    });
    const current = read >= .997 ? navigation.at(-1) : navigation.find(([,section]) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= h * .38 && rect.bottom > h * .38;
    });
    if (activeLink !== current) {
      activeLink?.[0].removeAttribute('aria-current');
      activeLink?.[2]?.removeAttribute('aria-current');
      current?.[0].setAttribute('aria-current','location');
      current?.[2]?.setAttribute('aria-current','location');
      activeLink = current;
    }
    mast.classList.toggle('under', scrollY > 2);
    applyProgress(progress);
    mast.style.setProperty('--read', String(read));
    if (scrollY <= 2 * h) cover.style.setProperty('--enter', reduced.matches ? 0 : clamp(scrollY / h));
    scenes.forEach(([node],i) => {
      const value = positions[i] ?? '1';
      if (node.style.getPropertyValue('--scene') !== value) node.style.setProperty('--scene', value);
    });
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function size() {
    rolling = !reduced.matches && (innerHeight >= 650 || (innerWidth >= 820 && innerHeight >= 610));
    root.classList.toggle('rolling', rolling);
    if (rolling && stage.offsetHeight > innerHeight + 3) {
      rolling = false;
      root.classList.remove('rolling');
    }
    queue();
  }
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', size);
  window.addEventListener('pageshow', size);
  reduced.addEventListener('change', size);
  document.fonts.ready.then(size);

  const reviews = all('.reviews blockquote');
  const reviewButtons = all('[data-review]');
  const topics = ['Как разобраться с питанием', 'Атмосфера общего чата', 'Отношение к себе', 'Почему хочется вернуться'];
  const related = one('#story-action');
  const examples = [
    ['Попробовать сменить завтрак', '#swap', 0],
    ['Послушать Катю о чате', '#greeting-control'],
    ['Посмотреть вечерний отчёт', '#report-action', 3],
    ['Изучить программу по дням', '#program-day']
  ];
  related.addEventListener('click', () => {
    const [, selector, step] = examples[review];
    const target = one(selector);
    if (Number.isInteger(step)) {
      tabs[step].click();
      if (!rolling) day.scrollIntoView({block:'start',behavior:'instant'});
    } else {
      target.scrollIntoView({block:'center',behavior:'instant'});
    }
    const bounds = target.getBoundingClientRect();
    if (bounds.top < mast.offsetHeight || bounds.bottom > innerHeight) target.scrollIntoView({block:'center',behavior:'instant'});
    target.focus({preventScroll:true});
  });
  let review = 0;
  function turn(delta) {
    review = (review + reviews.length + delta) % reviews.length;
    reviews.forEach((item, i) => item.hidden = i !== review);
    reviewButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === review)));
    one('#review-topic').textContent = topics[review];
    related.hidden = false;
    one('#story-action span').textContent = examples[review][0];
    related.setAttribute('aria-controls',examples[review][1].slice(1));
    one('#position').textContent = (review + 1) + ' / ' + reviews.length;
  }
  reviewButtons.forEach(button => button.addEventListener('click', () => turn(Number(button.dataset.review) - review)));
  one('.review-picker').addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const i = reviewButtons.indexOf(event.target);
    if (i < 0) return;
    const dest = event.key === 'Home' ? 0 : event.key === 'End' ? reviews.length - 1 : i + (event.key === 'ArrowRight' ? 1 : -1);
    turn(dest - review);
    reviewButtons[review].focus();
  });
  one('#next').addEventListener('click', () => turn(1));
  one('#prev').addEventListener('click', () => turn(-1));
  let touch = null;
  one('.reviews').addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  one('.reviews').addEventListener('touchcancel', () => { touch = null; }, {passive:true});
  one('.reviews').addEventListener('touchend', event => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const x = end.clientX - touch.clientX;
    const y = end.clientY - touch.clientY;
    if (Math.abs(x) > Math.max(60, Math.abs(y) * 1.5)) turn(x < 0 ? 1 : -1);
    touch = null;
  }, {passive:true});
  turn(0);

  // Оригинал Кати. Первый запрос MP4 и звук только после явного нажатия.
  const hello = one('#greeting');
  const portrait = one('.coach-photo');
  const listen = one('.listen');
  const remaining = one('.playtime');
  const playError = one('.play-error');
  const subtitle = one('.caption span');
  const lines = [
    [.4, 'Мы будем на связи каждый день'],
    [2.48, 'в нашем закрытом чате.'],
    [4.1, 'Я никогда никого не ругаю.'],
    [6.15, 'Медленно, но верно мы идём'],
    [7.82, 'к целям с моей поддержкой.'],
    [9.85, '']
  ];
  const clock = () => {
    const time = hello.ended ? 0 : hello.currentTime;
    const duration = Number.isFinite(hello.duration) ? hello.duration : 10;
    const line = lines.filter(([t]) => t <= time).pop()?.[1] || '';
    if (line !== subtitle.textContent) subtitle.textContent = line;
    remaining.textContent = '0:' + twoDigits(Math.max(0, Math.ceil(duration - time - .01)));
    listen.style.setProperty('--elapsed', clamp(time / duration));
  };
  function playback() {
    const on = !hello.paused && !hello.ended;
    const resume = hello.currentTime > 0 && !hello.ended && !hello.error;
    listen.querySelector('use').setAttribute('href', on ? '#pause' : '#play');
    listen.querySelector('span').textContent = on ? 'Пауза' : resume ? 'Продолжить' : 'Видео от Кати';
    listen.setAttribute('aria-label', on ? 'Приостановить обращение Кати' : resume
      ? 'Продолжить обращение Кати' : 'Посмотреть обращение Кати со звуком, 10 секунд');
    if (hello.ended || hello.error) portrait.classList.remove('screening');
    clock();
  }
  function failed() {
    playError.textContent = 'Видео не загрузилось. Попробуй ещё раз.';
    portrait.classList.remove('screening');
    playback();
  }
  listen.addEventListener('click', () => {
    if (!hello.paused) { hello.pause(); return; }
    playError.textContent = '';
    if (!hello.src || hello.error) hello.src = 'assets/media/katya-chat.mp4';
    hello.play().catch(error => { if (error.name !== 'AbortError') failed(); });
  });
  hello.addEventListener('playing', () => portrait.classList.add('screening'));
  hello.addEventListener('timeupdate', clock);
  for (const event of ['play','pause','ended']) hello.addEventListener(event, playback);
  hello.addEventListener('error', failed);
  function showPortrait() {
    hello.pause();
    portrait.classList.remove('screening');
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) showPortrait();
    });
    observer.observe(portrait);
  }

  const film = one('#film');
  const video = one('#reel');
  const play = one('#play-clip');
  const clipName = one('#clip-name');
  const gym = [
    ['gym2','В зале с Катей'],
    ['gym1','Фрагмент тренировки'],
    ['gym4','Занятие в зале']
  ];
  const meals = [
    ['food3','На завтрак · вафли и фрукты'],
    ['food4','На ужин · котлеты с пастой']
  ];
  const montage = [meals[0], gym[0], gym[2], meals[1]];
  let clips = montage;
  let filmIndex = 0;
  function icon() {
    play.setAttribute('aria-label', video.paused ? 'Воспроизвести' : 'Пауза');
    one('#play-clip use').setAttribute('href', video.paused ? '#play' : '#pause');
  }
  function start() {
    video.play().catch(() => { if (film.open) icon(); });
  }
  function clip(n) {
    filmIndex = (n + clips.length) % clips.length;
    const [file, name] = clips[filmIndex];
    video.poster = 'assets/media/' + file + '.jpg';
    video.src = 'assets/media/' + file + '.mp4';
    clipName.textContent = name;
    one('#clip-count').textContent = (filmIndex + 1) + ' / ' + clips.length;
    start();
  }
  all('#watch,[data-film]').forEach(button => button.addEventListener('click', () => {
    showPortrait();
    clips = button.id === 'watch' ? montage : button.dataset.film === 'food' ? meals : gym;
    showDialog(film);
    clip(0);
  }));
  video.addEventListener('ended', () => {
    if (film.open && filmIndex + 1 < clips.length) clip(filmIndex + 1);
    else icon();
  });
  video.addEventListener('play', icon);
  video.addEventListener('pause', icon);
  video.addEventListener('error', () => {
    if (film.open) clipName.textContent = 'Видео не загрузилось. Выбери другой фрагмент.';
  });
  one('#back').addEventListener('click', () => clip(filmIndex - 1));
  one('#forward').addEventListener('click', () => clip(filmIndex + 1));
  play.addEventListener('click', () => video.paused ? start() : video.pause());
  film.addEventListener('close', () => video.pause());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { video.pause(); showPortrait(); }
  });
  all('#privacy-open,#policy-link').forEach(button=>button.addEventListener('click', () => showDialog(one('#privacy'))));
  function terms() {
    if(location.hash!=='#terms-info'&&location.hash!=='#terms')return;
    const d=one('#terms-info');
    d.open=true;
    d.scrollIntoView({block:'start',behavior:'instant'});
  }
  all('a[href="#terms-info"]').forEach(a=>a.addEventListener('click',()=>one('#terms-info').open=true));
  window.addEventListener('hashchange',terms);
  window.addEventListener('load',terms);
  all('dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    const top=positionsBeforeDialog.get(dialog);
    if(top === undefined || dialog.open) return;
    positionsBeforeDialog.delete(dialog);
    window.scrollTo({top,behavior:'instant'});
  }));
  all('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  all('dialog').forEach(dialog => dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  }));

  root.classList.add('js');
  showStep(0);
  size();
})();

