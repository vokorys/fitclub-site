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
    one('#theme79').setAttribute('aria-checked',String(dark));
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
  const apply79 = one('.enrol-now');
  const quick79 = one('.fast79');
  const season79 = one('#join');
  one('#theme79').addEventListener('click',()=>theme.click());
  const state79=()=>{
    const later=season79.dataset.state==='enquiry';
    quick79.textContent=later?'Набор':'Заявка';
    quick79.setAttribute('aria-label',later?'Набор в Fit Club. Уточнить условия у Кати':'Заявка на январский поток');
  };
  new MutationObserver(state79).observe(season79,{attributes:true,attributeFilter:['data-state']});
  state79();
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
// Таблица создана из независимых целочисленных расчётов portion.cpp. Никаких загрузок снимка.
  const foods78=[{"id":"cucumber","fdc":168409,"label":"Огурец","title":"Огурец с кожурой","n":[15000,650,110,3630],"measure":52,"unit":"½ чашки","totals":[[150,7,1,36],[165,7,1,40],[180,8,1,44],[195,8,1,47],[210,9,2,51],[225,10,2,54],[240,10,2,58],[255,11,2,62],[270,12,2,65],[285,12,2,69],[300,13,2,73],[315,14,2,76],[330,14,2,80],[345,15,3,83],[360,16,3,87],[375,16,3,91],[390,17,3,94],[405,18,3,98],[420,18,3,102],[435,19,3,105],[450,20,3,109],[465,20,3,113],[480,21,4,116],[495,21,4,120],[510,22,4,123],[525,23,4,127],[540,23,4,131],[555,24,4,134],[570,25,4,138],[585,25,4,142],[600,26,4,145],[615,27,5,149],[630,27,5,152],[645,28,5,156],[660,29,5,160],[675,29,5,163],[690,30,5,167],[705,31,5,171],[720,31,5,174],[735,32,5,178],[750,33,6,182],[765,33,6,185],[780,34,6,189],[795,34,6,192],[810,35,6,196],[825,36,6,200],[840,36,6,203],[855,37,6,207],[870,38,6,211],[885,38,6,214],[900,39,7,218],[915,40,7,221],[930,40,7,225],[945,41,7,229],[960,42,7,232],[975,42,7,236],[990,43,7,240],[1005,44,7,243],[1020,44,7,247],[1035,45,8,250],[1050,46,8,254],[1065,46,8,258],[1080,47,8,261],[1095,47,8,265],[1110,48,8,269],[1125,49,8,272],[1140,49,8,276],[1155,50,8,280],[1170,51,9,283],[1185,51,9,287],[1200,52,9,290],[1215,53,9,294],[1230,53,9,298],[1245,54,9,301],[1260,55,9,305],[1275,55,9,309],[1290,56,9,312],[1305,57,10,316],[1320,57,10,319],[1335,58,10,323],[1350,59,10,327],[1365,59,10,330],[1380,60,10,334],[1395,60,10,338],[1410,61,10,341],[1425,62,10,345],[1440,62,11,348],[1455,63,11,352],[1470,64,11,356],[1485,64,11,359],[1500,65,11,363],[1515,66,11,367],[1530,66,11,370],[1545,67,11,374],[1560,68,11,378],[1575,68,12,381],[1590,69,12,385],[1605,70,12,388],[1620,70,12,392],[1635,71,12,396],[1650,72,12,399],[1665,72,12,403],[1680,73,12,407],[1695,73,12,410],[1710,74,13,414],[1725,75,13,417],[1740,75,13,421],[1755,76,13,425],[1770,77,13,428],[1785,77,13,432],[1800,78,13,436],[1815,79,13,439],[1830,79,13,443],[1845,80,14,446],[1860,81,14,450],[1875,81,14,454],[1890,82,14,457],[1905,83,14,461],[1920,83,14,465],[1935,84,14,468],[1950,85,14,472],[1965,85,14,476],[1980,86,15,479],[1995,86,15,483],[2010,87,15,486],[2025,88,15,490],[2040,88,15,494],[2055,89,15,497],[2070,90,15,501],[2085,90,15,505],[2100,91,15,508],[2115,92,16,512],[2130,92,16,515],[2145,93,16,519],[2160,94,16,523],[2175,94,16,526],[2190,95,16,530],[2205,96,16,534],[2220,96,16,537],[2235,97,16,541],[2250,98,17,545],[2265,98,17,548],[2280,99,17,552],[2295,99,17,555],[2310,100,17,559],[2325,101,17,563],[2340,101,17,566],[2355,102,17,570],[2370,103,17,574],[2385,103,17,577],[2400,104,18,581],[2415,105,18,584],[2430,105,18,588],[2445,106,18,592],[2460,107,18,595],[2475,107,18,599],[2490,108,18,603],[2505,109,18,606],[2520,109,18,610],[2535,110,19,613],[2550,111,19,617],[2565,111,19,621],[2580,112,19,624],[2595,112,19,628],[2610,113,19,632],[2625,114,19,635],[2640,114,19,639],[2655,115,19,643],[2670,116,20,646],[2685,116,20,650],[2700,117,20,653],[2715,118,20,657],[2730,118,20,661],[2745,119,20,664],[2760,120,20,668],[2775,120,20,672],[2790,121,20,675],[2805,122,21,679],[2820,122,21,682],[2835,123,21,686],[2850,124,21,690],[2865,124,21,693],[2880,125,21,697],[2895,125,21,701],[2910,126,21,704],[2925,127,21,708],[2940,127,22,711],[2955,128,22,715],[2970,129,22,719],[2985,129,22,722],[3000,130,22,726],[3015,131,22,730],[3030,131,22,733],[3045,132,22,737],[3060,133,22,741],[3075,133,23,744],[3090,134,23,748],[3105,135,23,751],[3120,135,23,755],[3135,136,23,759],[3150,137,23,762],[3165,137,23,766],[3180,138,23,770],[3195,138,23,773],[3210,139,24,777],[3225,140,24,780],[3240,140,24,784],[3255,141,24,788],[3270,142,24,791],[3285,142,24,795],[3300,143,24,799],[3315,144,24,802],[3330,144,24,806],[3345,145,25,809],[3360,146,25,813],[3375,146,25,817],[3390,147,25,820],[3405,148,25,824],[3420,148,25,828],[3435,149,25,831],[3450,150,25,835],[3465,150,25,839],[3480,151,26,842],[3495,151,26,846],[3510,152,26,849],[3525,153,26,853],[3540,153,26,857],[3555,154,26,860],[3570,155,26,864],[3585,155,26,868],[3600,156,26,871],[3615,157,27,875],[3630,157,27,878],[3645,158,27,882],[3660,159,27,886],[3675,159,27,889],[3690,160,27,893],[3705,161,27,897],[3720,161,27,900],[3735,162,27,904],[3750,163,28,908],[3765,163,28,911],[3780,164,28,915],[3795,164,28,918],[3810,165,28,922],[3825,166,28,926],[3840,166,28,929],[3855,167,28,933],[3870,168,28,937],[3885,168,28,940],[3900,169,29,944],[3915,170,29,947],[3930,170,29,951],[3945,171,29,955],[3960,172,29,958],[3975,172,29,962],[3990,173,29,966],[4005,174,29,969],[4020,174,29,973],[4035,175,30,976],[4050,176,30,980],[4065,176,30,984],[4080,177,30,987],[4095,177,30,991],[4110,178,30,995],[4125,179,30,998],[4140,179,30,1002],[4155,180,30,1006],[4170,181,31,1009],[4185,181,31,1013],[4200,182,31,1016],[4215,183,31,1020],[4230,183,31,1024],[4245,184,31,1027],[4260,185,31,1031],[4275,185,31,1035],[4290,186,31,1038],[4305,187,32,1042],[4320,187,32,1045],[4335,188,32,1049],[4350,189,32,1053],[4365,189,32,1056],[4380,190,32,1060],[4395,190,32,1064],[4410,191,32,1067],[4425,192,32,1071],[4440,192,33,1074],[4455,193,33,1078],[4470,194,33,1082],[4485,194,33,1085],[4500,195,33,1089]]},{"id":"kiwi","fdc":168153,"label":"Киви","title":"Мякоть киви","n":[61000,1140,520,14660],"measure":69,"unit":"1 плод","totals":[[610,11,5,147],[671,13,6,161],[732,14,6,176],[793,15,7,191],[854,16,7,205],[915,17,8,220],[976,18,8,235],[1037,19,9,249],[1098,21,9,264],[1159,22,10,279],[1220,23,10,293],[1281,24,11,308],[1342,25,11,323],[1403,26,12,337],[1464,27,12,352],[1525,29,13,367],[1586,30,14,381],[1647,31,14,396],[1708,32,15,410],[1769,33,15,425],[1830,34,16,440],[1891,35,16,454],[1952,36,17,469],[2013,38,17,484],[2074,39,18,498],[2135,40,18,513],[2196,41,19,528],[2257,42,19,542],[2318,43,20,557],[2379,44,20,572],[2440,46,21,586],[2501,47,21,601],[2562,48,22,616],[2623,49,22,630],[2684,50,23,645],[2745,51,23,660],[2806,52,24,674],[2867,54,24,689],[2928,55,25,704],[2989,56,25,718],[3050,57,26,733],[3111,58,27,748],[3172,59,27,762],[3233,60,28,777],[3294,62,28,792],[3355,63,29,806],[3416,64,29,821],[3477,65,30,836],[3538,66,30,850],[3599,67,31,865],[3660,68,31,880],[3721,70,32,894],[3782,71,32,909],[3843,72,33,924],[3904,73,33,938],[3965,74,34,953],[4026,75,34,968],[4087,76,35,982],[4148,78,35,997],[4209,79,36,1012],[4270,80,36,1026],[4331,81,37,1041],[4392,82,37,1056],[4453,83,38,1070],[4514,84,38,1085],[4575,86,39,1100],[4636,87,40,1114],[4697,88,40,1129],[4758,89,41,1143],[4819,90,41,1158],[4880,91,42,1173],[4941,92,42,1187],[5002,93,43,1202],[5063,95,43,1217],[5124,96,44,1231],[5185,97,44,1246],[5246,98,45,1261],[5307,99,45,1275],[5368,100,46,1290],[5429,101,46,1305],[5490,103,47,1319],[5551,104,47,1334],[5612,105,48,1349],[5673,106,48,1363],[5734,107,49,1378],[5795,108,49,1393],[5856,109,50,1407],[5917,111,50,1422],[5978,112,51,1437],[6039,113,51,1451],[6100,114,52,1466],[6161,115,53,1481],[6222,116,53,1495],[6283,117,54,1510],[6344,119,54,1525],[6405,120,55,1539],[6466,121,55,1554],[6527,122,56,1569],[6588,123,56,1583],[6649,124,57,1598],[6710,125,57,1613],[6771,127,58,1627],[6832,128,58,1642],[6893,129,59,1657],[6954,130,59,1671],[7015,131,60,1686],[7076,132,60,1701],[7137,133,61,1715],[7198,135,61,1730],[7259,136,62,1745],[7320,137,62,1759],[7381,138,63,1774],[7442,139,63,1789],[7503,140,64,1803],[7564,141,64,1818],[7625,143,65,1833],[7686,144,66,1847],[7747,145,66,1862],[7808,146,67,1876],[7869,147,67,1891],[7930,148,68,1906],[7991,149,68,1920],[8052,150,69,1935],[8113,152,69,1950],[8174,153,70,1964],[8235,154,70,1979],[8296,155,71,1994],[8357,156,71,2008],[8418,157,72,2023],[8479,158,72,2038],[8540,160,73,2052],[8601,161,73,2067],[8662,162,74,2082],[8723,163,74,2096],[8784,164,75,2111],[8845,165,75,2126],[8906,166,76,2140],[8967,168,76,2155],[9028,169,77,2170],[9089,170,77,2184],[9150,171,78,2199],[9211,172,79,2214],[9272,173,79,2228],[9333,174,80,2243],[9394,176,80,2258],[9455,177,81,2272],[9516,178,81,2287],[9577,179,82,2302],[9638,180,82,2316],[9699,181,83,2331],[9760,182,83,2346],[9821,184,84,2360],[9882,185,84,2375],[9943,186,85,2390],[10004,187,85,2404],[10065,188,86,2419],[10126,189,86,2434],[10187,190,87,2448],[10248,192,87,2463],[10309,193,88,2478],[10370,194,88,2492],[10431,195,89,2507],[10492,196,89,2522],[10553,197,90,2536],[10614,198,90,2551],[10675,200,91,2566],[10736,201,92,2580],[10797,202,92,2595],[10858,203,93,2609],[10919,204,93,2624],[10980,205,94,2639],[11041,206,94,2653],[11102,207,95,2668],[11163,209,95,2683],[11224,210,96,2697],[11285,211,96,2712],[11346,212,97,2727],[11407,213,97,2741],[11468,214,98,2756],[11529,215,98,2771],[11590,217,99,2785],[11651,218,99,2800],[11712,219,100,2815],[11773,220,100,2829],[11834,221,101,2844],[11895,222,101,2859],[11956,223,102,2873],[12017,225,102,2888],[12078,226,103,2903],[12139,227,103,2917],[12200,228,104,2932],[12261,229,105,2947],[12322,230,105,2961],[12383,231,106,2976],[12444,233,106,2991],[12505,234,107,3005],[12566,235,107,3020],[12627,236,108,3035],[12688,237,108,3049],[12749,238,109,3064],[12810,239,109,3079],[12871,241,110,3093],[12932,242,110,3108],[12993,243,111,3123],[13054,244,111,3137],[13115,245,112,3152],[13176,246,112,3167],[13237,247,113,3181],[13298,249,113,3196],[13359,250,114,3211],[13420,251,114,3225],[13481,252,115,3240],[13542,253,115,3255],[13603,254,116,3269],[13664,255,116,3284],[13725,257,117,3299],[13786,258,118,3313],[13847,259,118,3328],[13908,260,119,3342],[13969,261,119,3357],[14030,262,120,3372],[14091,263,120,3386],[14152,264,121,3401],[14213,266,121,3416],[14274,267,122,3430],[14335,268,122,3445],[14396,269,123,3460],[14457,270,123,3474],[14518,271,124,3489],[14579,272,124,3504],[14640,274,125,3518],[14701,275,125,3533],[14762,276,126,3548],[14823,277,126,3562],[14884,278,127,3577],[14945,279,127,3592],[15006,280,128,3606],[15067,282,128,3621],[15128,283,129,3636],[15189,284,129,3650],[15250,285,130,3665],[15311,286,131,3680],[15372,287,131,3694],[15433,288,132,3709],[15494,290,132,3724],[15555,291,133,3738],[15616,292,133,3753],[15677,293,134,3768],[15738,294,134,3782],[15799,295,135,3797],[15860,296,135,3812],[15921,298,136,3826],[15982,299,136,3841],[16043,300,137,3856],[16104,301,137,3870],[16165,302,138,3885],[16226,303,138,3900],[16287,304,139,3914],[16348,306,139,3929],[16409,307,140,3944],[16470,308,140,3958],[16531,309,141,3973],[16592,310,141,3988],[16653,311,142,4002],[16714,312,142,4017],[16775,314,143,4032],[16836,315,144,4046],[16897,316,144,4061],[16958,317,145,4075],[17019,318,145,4090],[17080,319,146,4105],[17141,320,146,4119],[17202,321,147,4134],[17263,323,147,4149],[17324,324,148,4163],[17385,325,148,4178],[17446,326,149,4193],[17507,327,149,4207],[17568,328,150,4222],[17629,329,150,4237],[17690,331,151,4251],[17751,332,151,4266],[17812,333,152,4281],[17873,334,152,4295],[17934,335,153,4310],[17995,336,153,4325],[18056,337,154,4339],[18117,339,154,4354],[18178,340,155,4369],[18239,341,155,4383],[18300,342,156,4398]]}]
  const amounts78=[grams,one('#fruit-grams')]
  const toggles78=all('[data-food-check]')
  const fmt78=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2})
  let confirmed=null
  const getParts78=()=>amounts78.map((field,i)=>toggles78[i].checked?field.valueAsNumber:0)
  const amount78=values=>values.reduce((sum,g)=>sum+g,0)
  const names78=values=>values.map((g,i)=>g?foods78[i].label.toLowerCase():'').filter(Boolean).join(' и ')
  const caps78=txt=>txt.charAt(0).toUpperCase()+txt.slice(1)
  function macros78(values) {
    // Здесь оба слагаемых складываются до округления. Для одного продукта уже готова таблица в сотых.
    if(!values[0]||!values[1])return values[0]?foods78[0].totals[values[0]-10]:values[1]?foods78[1].totals[values[1]-10]:[0,0,0,0]
    return [0,1,2,3].map(k=>Math.floor((foods78[0].n[k]*values[0]+foods78[1].n[k]*values[1]+500)/1000))
  }
  function showPair(selected) {
    const values=selected||[0,0],kcal=macros78(values)[0]/100
    const base=swapped?350:290,has=!!amount78(values)
    const foods=has?'Завтрак с перекусом':'Завтрак'
    const energy='≈ '+(Math.round(base+kcal))+' ккал'
    one('#pair-label').textContent=foods
    one('#pair-total').textContent=energy
    one('.pair-line').style.setProperty('--breakfast',String(base))
    one('.pair-line').style.setProperty('--vegetable',String(kcal))

  }
  function measure78() {
    const values=getParts78(),has=!!amount78(values)
    for(const [i,field] of amounts78.entries()){
      const opt=field.closest('[data-sample-row]')
      const active=!!values[i]
      opt.dataset.enabled=String(active)
      opt.querySelector('[data-mass]').textContent=field.value+' г'
      field.setAttribute('aria-valuetext',field.value+' г')
      field.disabled=!active
      for(const b of opt.querySelectorAll('button')){
        b.disabled=!active||(b.dataset.bump==='-5'&&field.valueAsNumber===10)||(b.dataset.bump==='5'&&field.valueAsNumber===300)
        if(b.hasAttribute('data-size'))b.setAttribute('aria-pressed',String(field.valueAsNumber===foods78[i].measure))
      }
    }
    const result=macros78(values),labels=['ккал','Белки','Жиры','Углеводы']
    one('#detail78').textContent=has?'Перекус · '+amount78(values)+' г':'Перекус'
    one('#portion-result').replaceChildren(...result.map((v,k)=>{
      const part=document.createElement('span'),n=document.createElement('b')
      n.textContent=has?fmt78.format(v/100)+(k?' г':''):'—'
      part.append(n,labels[k]);return part
    }))
    one('#portion-result').setAttribute('aria-label',has?'Выбрано '+amount78(values)+' г. '+result.map((v,k)=>labels[k]+' '+fmt78.format(v/100)+(k?' г':'')).join('. '):'Выбери продукт')
    one('#accept-portion').disabled=!has
    one('#accept-portion').textContent=has?'Добавить в пример отчёта':'Выбери продукт'
    showPair(values)
  }
  amounts78.forEach((field,i)=>{
    const row=field.closest('[data-sample-row]')
    toggles78[i].addEventListener('change',measure78)
    field.addEventListener('input',measure78)
    row.querySelector('[data-size]').addEventListener('click',()=>{field.value=String(foods78[i].measure);measure78()})
    row.querySelectorAll('[data-bump]').forEach(b=>b.addEventListener('click',()=>{
      field.value=String(field.valueAsNumber+Number(b.dataset.bump));measure78()
    }))
  })
  function openPortion(){
    amounts78.forEach((field,i)=>{
      field.value=String(confirmed?.[i]||(i?foods78[i].measure:100))
      toggles78[i].checked=confirmed?!!confirmed[i]:!i
    })
    one('#clear-portion').hidden=!confirmed
    measure78();showDialog(portion);portion.scrollTop=0
  }
  function updatePortion(selected){
    if (selected&&!amount78(selected))return
    confirmed=selected
    renderDiary80()
    showPair(confirmed)
    const label=selected?caps78(names78(selected)):''
    const snackKcal=selected?macros78(selected)[0]/100:0
    const result=selected?amount78(selected)+' г · '+fmt78.format(snackKcal)+' ккал':''
    all('.sample-copy').forEach(copy=>{
      const part=copy.querySelector('[data-portion-label]')
      if(part)part.textContent=selected?label+' · '+result:''
      copy.firstElementChild.setAttribute('aria-hidden',String(!!selected))
      copy.lastElementChild.setAttribute('aria-hidden',String(!selected))
    })
    const plate=one('.plate-demo')
    plate.querySelector('b').textContent=label||'Огурец и киви'
    plate.querySelector('[data-example-note]').textContent=selected?'Выбранная порция':'Пример расчёта'
    plate.dataset.caption='Вес порции. '+(label||'Огурец и киви')
    if(plate.classList.contains('present'))phone.setAttribute('aria-label','Увеличить экран. '+plate.dataset.caption)
    one('[data-sample-weight]').textContent=result||'Вес пока не указан'
    one('[data-sample-state]').textContent=selected?'В примере отчёта':'Укажи свою порцию'
    plate.classList.toggle('measured79',!!selected)
    plate.dataset.pick79=!selected||selected[0]&&selected[1]?'both':selected[0]?'cucumber':'kiwi'
    one('[data-sample-lunch]').hidden=!selected
    one('[data-sample-lunch]').firstChild.nodeValue='Перекус '
    one('[data-sample-lunch] b').textContent=selected?amount78(selected)+' г · '+snackKcal.toLocaleString('ru-RU',{maximumFractionDigits:1})+' ккал':''
    one('#try-photo').firstChild.nodeValue=selected?'Изменить порцию ':'Собрать порцию '
    portion.close()
  }
  portion.addEventListener('close',()=>showPair(confirmed))
  one('#try-photo').addEventListener('click',openPortion)
  one('#accept-portion').addEventListener('click',()=>updatePortion(getParts78()))
  one('#clear-portion').addEventListener('click',()=>updatePortion(null))

  phone.disabled = false;
  const zoom = one('#zoom');
  let index = 0;
  let swapped = false;
// В карточке видны только блюда этого примера. Незавершённый выбор из окна не учитываем.
  const entries80 = [[290,36,15,4],[350,16,9,48]]
  function renderDiary80(){
    const meal=entries80[Number(swapped)]
    const weights=confirmed||[0,0]
    const extra=macros78(weights)
    // В исходном составе — миллиграммы на 100 г. Округление один раз, до десятых грамма.
    const grams=[1,2,3].map(k=>{
      const scaled=foods78.reduce((sum,f,i)=>sum+weights[i]*f.n[k],0)
      return fmt78.format(meal[k]+Math.floor((scaled+5000)/10000)/10)+' г'
    })
    const label=confirmed&&amount78(confirmed)>0?'Завтрак + перекус':'Только завтрак'
    const energy='≈ '+Math.round(meal[0]+extra[0]/100)+' ккал'
    one('[data-foods]').textContent=confirmed?'На перекус — '+names78(confirmed)+'.':''
    for(const card of all('.device [data-diary-total]')){
      card.querySelector('[data-journal-label]').textContent=label
      card.querySelector('[data-journal-energy]').textContent=energy
      for(const field of card.querySelectorAll('[data-gram]')){
        field.textContent=grams[Number(field.dataset.gram)]
      }
    }
    one('.device .report-demo').dataset.caption='Пример отчёта. '+label+' '+energy
  }
  renderDiary80()

  let rolling = false;
  let previous = -1;
  function showStep(next) {
    index = next;
    day.style.setProperty('--step',String(next));
    action.textContent = ['Дальше · порция ↓','Дальше · занятие ↓','Дальше · отчёт ↓','К началу дня ↑'][next];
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
    renderDiary80();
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
    const offset=workoutDays.indexOf(i % 7);
    if (offset >= 0) {
      beat.className = 'train';
      beat.dataset.minutes = String(workouts[Math.floor(i/7)*workoutDays.length+offset][0]);
    }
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
      ? n===21?'День отдыха':'Отдых или лёгкая зарядка'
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
// Смена кадра привязана к выбранному дню. Обработчиков прокрутки здесь нет.
    const frame = one('#weeks .week-frame')
    frame.dataset.plan = entry ? 'video' : n===21 ? 'summary' : 'rest'
    frame.style.setProperty('--shift81',String((n-1)%7-3))
    one('[data-date81]').textContent = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][offset]+', '+(10+n)+' января'
    one('[data-reading81]').textContent = entry ? String(entry[0]) : n===21 ? 'Итоги' : 'Отдых'
    one('[data-unit81]').hidden = !entry
    one('.extra81').hidden = !entry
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
    queueMicrotask(() => {
      const selection = one('#weeks .january:not([hidden]) [data-day="5"]') || range;
      selection.focus({preventScroll:true});
      one('.program-picker').scrollIntoView({block:'start'});
    });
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
    const past79=apply79.getBoundingClientRect().bottom<=mast.getBoundingClientRect().bottom;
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
    mast.classList.toggle('past79',past79);
    applyProgress(progress);
    mast.style.setProperty('--read', String(read));
    // Один проход через requestAnimationFrame. Возврат на обложку идёт тем же путём.
    const distance = reduced.matches ? 0 : clamp((heldTop ?? scrollY) / h);
    const entry = (distance * distance * (3 - 2 * distance)).toFixed(4);
    if (cover.style.getPropertyValue('--enter') !== entry) {
      cover.style.setProperty('--enter', entry);
      cover.parentElement.style.setProperty('--depth79', entry);
    }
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
  one('.review-controls').addEventListener('keydown',event=>{
    if(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const jump={ArrowLeft:-1,ArrowRight:1,Home:-review,End:reviews.length-1-review};
    if(!Object.hasOwn(jump,event.key))return;
    event.preventDefault();turn(jump[event.key]);
  });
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

