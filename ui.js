(()=>{
'use strict';
const $=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>[...root.querySelectorAll(s)];
const panel=$('#panel'),content=$('#dialog-body');
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
// Derive the deployment path from the shared script, even when a deep URL opens first.
const mount=new URL('.',document.currentScript.src).pathname.slice(0,-1);
const routePath=()=>location.pathname.slice(mount.length)||'/';
// Resolve links before pushState changes the document's base URL.
for(const node of all('a[href^="."],img[src^="."],link[rel="icon"]')){
 const attr=node.hasAttribute('src')?'src':'href';
 node.setAttribute(attr,new URL(node[attr]).pathname)
}
if(location.hostname==='ilian199.github.io'){
 const robots=document.createElement('meta');
 robots.name='robots';robots.content='noindex, follow';document.head.appendChild(robots)
}
const sitePages={"/":["ЦифроПрактика · Ваша команда разработки","Создадим онлайн-сервис с нуля или доработаем существующий. Начать можно с короткого описания задачи.","https://ilianpopov.ru/assets/share.jpg","Главная страница ЦифроПрактики с четырьмя клавишами навигации"],"/projects/":["Проекты команды · ЦифроПрактика","Разработка для ПетрГУ, молодёжных организаций и Управления по молодёжной политике Карелии. Посмотрите примеры работы сервисов на тестовых данных.","https://ilianpopov.ru/assets/share/projects.jpg","Проекты команды · ЦифроПрактика"],"/services/":["Услуги разработки · ЦифроПрактика","Сайты, чат-боты, приложения, интеграции и поддержка. Обсудим задачу, предложим состав первой версии и оценим сроки и стоимость.","https://ilianpopov.ru/assets/share/services.jpg","Услуги разработки · ЦифроПрактика"],"/team/":["О команде · ЦифроПрактика","Илиан Попов и Матвей Анисимов. Как команда из Петрозаводского государственного университета разрабатывает и поддерживает цифровые сервисы.","https://ilianpopov.ru/assets/share/team.jpg","О команде · ЦифроПрактика"],"/grants/":["Разработка для грантовых команд · ЦифроПрактика","До подачи заявки подготовим описание сервиса, этапы и расчёт стоимости. После победы запустим проект и передадим документы для отчёта.","https://ilianpopov.ru/assets/share/grants.jpg","Разработка для грантовых команд · ЦифроПрактика"],"/services/web/":["Сайты и веб-сервисы · ЦифроПрактика","Разработка сайтов, каталогов и личных кабинетов. Подключим регистрацию и оплату, настроим панель управления ценами и расписанием.","https://ilianpopov.ru/assets/share/services-web.jpg","Сайты и веб-сервисы · ЦифроПрактика"],"/services/bots/":["Разработка чат-ботов · ЦифроПрактика","Боты для Telegram, MAX и ВКонтакте. Настроим запись, оплату, рассылку напоминаний, согласование документов и обмен данными с CRM.","https://ilianpopov.ru/assets/share/services-bots.jpg","Разработка чат-ботов · ЦифроПрактика"],"/services/apps/":["Разработка приложений · ЦифроПрактика","Приложения для смартфонов, браузеров и мессенджеров. Личные кабинеты, курсы, заказы и инструменты для работы сотрудников.","https://ilianpopov.ru/assets/share/services-apps.jpg","Разработка приложений · ЦифроПрактика"],"/services/automation/":["Автоматизация и внедрение ИИ · ЦифроПрактика","Свяжем сайт, почту и CRM, настроим автоматические отчёты и поиск по базе знаний. Поможем извлекать данные из документов.","https://ilianpopov.ru/assets/share/services-automation.jpg","Автоматизация и внедрение ИИ · ЦифроПрактика"],"/services/support/":["Поддержка и доработка сервисов · ЦифроПрактика","Добавим функции в действующий сервис, исправим ошибки и ускорим загрузку. Настроим резервное копирование и уведомления о сбоях.","https://ilianpopov.ru/assets/share/services-support.jpg","Поддержка и доработка сервисов · ЦифроПрактика"],"/projects/archive/":["Взгляд из прошлого · ЦифроПрактика","Фотоархив профкома ПетрГУ. Архив можно листать по десятилетиям. Если год съёмки неизвестен, достаточно ввести в поиске имя человека или название события.","https://ilianpopov.ru/assets/share/projects-archive.jpg","Взгляд из прошлого · ЦифроПрактика"],"/projects/grants/":["Грантпоиск · ЦифроПрактика","Собственный сервис «ЦифроПрактики». Сервис отбирает грантовые проекты, которым нужна разработка, и помогает найти контакты организаторов.","https://ilianpopov.ru/assets/share/projects-grants.jpg","Грантпоиск · ЦифроПрактика"],"/projects/timez/":["Таймз · ЦифроПрактика","Танцевальный коллектив ПетрГУ. Руководитель выбирает даты в календаре и получает список мероприятий. Сервис подсчитывает выступления и награды каждой команды.","https://ilianpopov.ru/assets/share/projects-timez.jpg","Таймз · ЦифроПрактика"],"/projects/inventory/":["Инвентарь ППОО · ЦифроПрактика","Профком ПетрГУ. Организатор видит, сколько микрофонов и стоек свободно на дату концерта. Профком отмечает выдачу и видит, что ещё нужно вернуть.","https://ilianpopov.ru/assets/share/projects-inventory.jpg","Инвентарь ППОО · ЦифроПрактика"],"/projects/walls/":["Чистые стены · ЦифроПрактика","Управление по молодёжной политике Карелии. Житель присылает фото и адрес. Бот ведёт список надписей, которые нужно закрасить, и сообщает жителю, когда работа выполнена.","https://ilianpopov.ru/assets/share/projects-walls.jpg","Чистые стены · ЦифроПрактика"],"/projects/shoots/":["Съёмки «Морошки» · ЦифроПрактика","Медиакоманда «Морошка». Сервис делит заявку на фото и видео между двумя исполнителями. Фотографу отводится три дня, оператору — семь. Воскресенья не учитываются.","https://ilianpopov.ru/assets/share/projects-shoots.jpg","Съёмки «Морошки» · ЦифроПрактика"],"/projects/booking/":["Смена · ЦифроПрактика","Молодёжный центр «Смена» · Пилот. Организатор выбирает оборудование на нужную дату и получает код заявки. Сотрудник видит, что выдать и когда ждать возврата.","https://ilianpopov.ru/assets/share/projects-booking.jpg","Смена · ЦифроПрактика"],"/projects/press/":["Материалы «Морошки» · ЦифроПрактика","Медиакоманда «Морошка». Редактор отмечает, кто написал текст, сделал фотографии и подготовил вёрстку. В конце месяца он выгружает в Excel отчёт по всей команде.","https://ilianpopov.ru/assets/share/projects-press.jpg","Материалы «Морошки» · ЦифроПрактика"],"/projects/technicians/":["Заявки техников ППОО · ЦифроПрактика","Техническая команда профкома ПетрГУ. Скрипт проверяет сообщения ВКонтакте раз в пять минут. Заявку на звук, свет и видео он разбирает по направлениям и заносит каждую задачу в отдельную строку таблицы.","https://ilianpopov.ru/assets/share/projects-technicians.jpg","Заявки техников ППОО · ЦифроПрактика"],"/projects/laundry/":["Прачечная · ЦифроПрактика","Общежитие № 4 · ПетрГУ. Старосты задают расписание, а студенты выбирают свободную машину и время с телефона. После отмены место снова доступно для записи.","https://ilianpopov.ru/assets/share/projects-laundry.jpg","Прачечная · ЦифроПрактика"]};
// No third-party requests before an explicit choice. Never count GitHub previews.
const counterId=Number($('meta[name="metrika-id"]')?.content);
const hasCounter=Number.isSafeInteger(counterId)&&counterId>0&&location.origin==='https://ilianpopov.ru';
const choiceKey='cp:metrika:v1',choiceTTL=180*24*60*60*1000;
const choiceBar=$('#analytics-choice'),choiceButton=$('#privacy-options');
const more=$('#analytics-more'),details=$('#analytics-details');
let measuring=false,viewPath='',viewTitle='',lastView='',choice=null;
function savedChoice(){
 try{
  const item=JSON.parse(localStorage.getItem(choiceKey));
  return item&&typeof item.allow==='boolean'&&item.until>Date.now()?item.allow:null
 }catch{return null}
}
function send(...args){
 if(!measuring)return;
 try{window.ym(counterId,...args)}catch{}
}
function startCounter(){
 if(!hasCounter||choice!==true||measuring)return;
 try{
  window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};
  window.ym.l=Date.now();
  const script=document.createElement('script');
  script.src='https://mc.yandex.ru/metrika/tag.js?id='+counterId;
  script.async=true;
  script.referrerPolicy='origin';
  document.head.append(script);
  measuring=true;
  send('init',{defer:true,webvisor:false,clickmap:false,trackLinks:false,trackHash:false,accurateTrackBounce:true});
  if(viewPath)trackPage(viewPath,viewTitle)
 }catch{measuring=false}
}
function trackPage(path,title){
 viewPath=path;viewTitle=title;
 if(!measuring||lastView===path)return;
 let referer=lastView?location.origin+lastView:'';
 if(!lastView&&document.referrer){
  try{const ref=new URL(document.referrer);if(/^https?:$/.test(ref.protocol))referer=ref.origin+'/'}catch{}
 }
 const url=new URL(path,location.origin);
 if(!lastView)for(const [key,value] of new URLSearchParams(location.search)){
  if(['utm_source','utm_medium','utm_campaign','utm_content','utm_term','yclid'].includes(key)&&/^[\p{L}\d ._~-]{1,150}$/u.test(value))url.searchParams.set(key,value)
 }
 lastView=path;
 send('hit',url.href,{title,referer})
}
function goal(event,source){
 send('reachGoal',event,{page:viewPath,source})
}
function showChoice(show){
 choiceBar.hidden=!show;
 choiceButton.setAttribute('aria-expanded',String(show));
 more.setAttribute('aria-expanded','false');
 more.textContent='Подробнее';
 details.hidden=true;
 $('#analytics-state').textContent=choice===null?'Разрешить cookie Яндекс Метрики?':choice?'Яндекс Метрика включена.':'Яндекс Метрика отключена.';
 $('#analytics-no').textContent=choice===false?'Без аналитики':choice?'Отключить':'Отказаться';
 $('#analytics-yes').textContent=choice===true?'Оставить':'Разрешить';
 choiceBar.scrollTop=0
}
function placeChoice(inProject){
 if(!hasCounter)return;
 // A direct link to a project opens in a modal. Keep the choice reachable there.
 if(inProject)panel.append(choiceBar);
 else if(choiceBar.parentElement===panel)$('footer').after(choiceBar)
}
function applyChoice(allow,save){
 if(save)try{localStorage.setItem(choiceKey,JSON.stringify({allow,until:Date.now()+choiceTTL}))}catch{}
 choice=allow;
 showChoice(allow===null);
 if(allow){startCounter();return}
 if(measuring){
  // Unload all timers and listeners, including those managed by the vendor.
  measuring=false;
  location.reload()
 }
}
if(hasCounter){
 choiceButton.hidden=false;
 choiceButton.onclick=()=>{
  showChoice(choiceBar.hidden||choice===null);
  if(!choiceBar.hidden){choiceBar.scrollIntoView({block:'nearest'});more.focus({preventScroll:true})}
 };
 more.onclick=()=>{
  details.hidden=!details.hidden;
  more.setAttribute('aria-expanded',String(!details.hidden));
  more.textContent=details.hidden?'Подробнее':'Свернуть';
  choiceBar.scrollIntoView({block:'nearest'})
 };
 $('#analytics-yes').onclick=()=>applyChoice(true,true);
 $('#analytics-no').onclick=()=>applyChoice(false,true);
 applyChoice(savedChoice(),false);
 window.addEventListener('storage',e=>{if(e.key===choiceKey||e.key===null)applyChoice(savedChoice(),false)});
 window.addEventListener('pageshow',e=>{if(e.persisted)applyChoice(savedChoice(),false)});
 document.addEventListener('click',e=>{
  const link=e.target.closest('.contact-line a, .footbar a');
  if(!link)return;
  const channel=link.protocol==='mailto:'?'email':link.hostname==='t.me'?'telegram':['vk.com','vk.me'].includes(link.hostname)?'vk':null;
  if(channel)goal('contact_'+channel,link.closest('footer')?'footer':'dialog')
 },true)
}

let currentPage='', pendingKey;
const main=$('#main'),keysBack=$('.bar .keys-back');
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!panel.open&&!e.repeat&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&currentPage==='top'&&[document.body,main].includes(document.activeElement)){
  e.preventDefault();$('.hit-enter').click()
 }
});

// The face follows the idle pose and stays stable through hover and press.
let hintTimer,resetHint,quick=false;
function hideHint(){
 clearTimeout(hintTimer);clearTimeout(resetHint);
 all('.key.hint').forEach(k=>k.classList.remove('hint'));
 resetHint=setTimeout(()=>quick=false,320)
}
for(const k of all('[data-key]')){
 const cap=$('.key-'+k.dataset.key);
 let timer,started;
 const release=()=>{clearTimeout(timer);timer=setTimeout(()=>cap.classList.remove('pressed'),Math.max(0,115-(performance.now()-started)))};
 k.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(pendingKey)return;
  if(!cap.classList.contains('pressed')){
   started=performance.now();cap.classList.add('pressed');release()
  }
  pendingKey=setTimeout(()=>{
   pendingKey=null;
   if(currentPage==='top'&&!panel.open)navigate(k.pathname)
  },reduced.matches?0:105);
 };
 k.onpointerenter=e=>{
  if(e.pointerType!=='mouse'||!fine.matches)return;
  hideHint();
  clearTimeout(resetHint);
  hintTimer=setTimeout(()=>{k.classList.add('hint');quick=true},quick?0:330)
 };
 k.onpointerdown=e=>{
  if(e.button!==0)return;
  clearTimeout(timer);started=performance.now();hideHint();cap.classList.add('pressed');
 };
 k.onpointerleave=()=>{hideHint();release()};
 for(const evt of ['pointerup','pointercancel','blur'])k.addEventListener(evt,release);
}
function animate(el,frames,t=185){
 if(!reduced.matches)el.animate(frames,{duration:t,easing:'cubic-bezier(.18,.76,.22,1)'});
}

const filters=$('.filters');
const oldButton=document.createElement('button');
oldButton.hidden=true;oldButton.dataset.legacy='';oldButton.dataset.filter='app';filters.appendChild(oldButton);
const activeStrip=document.createElement('div');
activeStrip.className='active-strip';activeStrip.setAttribute('aria-hidden','true');
all('button',filters).forEach(btn=>{
 const label=document.createElement('span');
 label.hidden=btn.hidden;label.textContent=btn.textContent;activeStrip.appendChild(label)
});
filters.appendChild(activeStrip);
const mark=()=>{
 if(!filters.clientWidth)return;
 const current=$('[aria-pressed="true"]',filters);
 const left=current.offsetLeft,right=filters.clientWidth-current.offsetWidth-left;
 const widths=all('button',filters).map(b=>b.offsetWidth);
 activeStrip.style.clipPath='inset(0 '+right+'px 0 '+left+'px round 40px)';
 [...activeStrip.children].forEach((label,i)=>{label.style.width=widths[i]+'px'});
};
if('ResizeObserver' in window)new ResizeObserver(mark).observe(filters);
else addEventListener('resize',mark);
mark();document.fonts.ready.then(()=>{mark();filters.classList.add('ready')});
function filter(f){
 const old={app:'Приложения',web:'Сайты',bot:'Боты'};
 const legacy=Object.hasOwn(old,f);
 all('button:not([data-legacy])',filters).forEach((el,i)=>{el.hidden=activeStrip.children[i].hidden=legacy&&i>0});
 const extra=$('[data-legacy]',filters);
 if(extra){
  extra.hidden=!legacy;
  activeStrip.lastElementChild.hidden=!legacy;
  if(legacy){extra.dataset.filter=f;extra.textContent=activeStrip.lastElementChild.textContent=old[f]}
 }
 if(!all('[data-filter]',filters).some(b=>!b.hidden && b.dataset.filter===f))f='all';
 all('[data-filter]').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.filter===f)));
 mark();
 all('.case').forEach(c=>{
  const was=c.hidden;
  c.hidden=f!=='all'&&!(legacy?c.dataset.cat===f:c.dataset.focus.split(' ').includes(f));
  if(was&&!c.hidden)animate(c,[{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'none'}])
 })
}
all('[data-filter]').forEach(btn=>btn.onclick=()=>{
 filter(btn.dataset.filter);
 history.replaceState(null,'',mount+'/projects/'+(btn.dataset.filter==='all'?'':'?filter='+btn.dataset.filter));
});

const mail='ilian27808pop@gmail.com';
const cases={
 "archive": [
  "Взгляд из прошлого",
  "Фотоархив профкома ПетрГУ",
  "Архив можно листать по десятилетиям. Если год съёмки неизвестен, достаточно ввести в поиске имя человека или название события.",
  "Нам нужен сайт с архивом, как во «Взгляде из прошлого». Хотим обсудить, как разместить наши материалы и организовать поиск.",
  "Поиск по именам и событиям",
  "<span>HTML</span>, <span>CSS</span>, <span>JavaScript</span>"
 ],
 "grants": [
  "Грантпоиск",
  "Собственный сервис «ЦифроПрактики»",
  "Сервис отбирает грантовые проекты, которым нужна разработка, и помогает найти контакты организаторов.",
  "Нам нужен сервис подбора проектов по примеру «Грантпоиска». Хотим обсудить источники данных, фильтры и уведомления.",
  "3 221 проект из 87 регионов",
  "<span>Python</span>, <span>Node.js</span>, <span>JavaScript</span>, <span>PWA</span>"
 ],
 "timez": [
  "Таймз",
  "Танцевальный коллектив ПетрГУ",
  "Руководитель выбирает даты в календаре и получает список мероприятий. Сервис подсчитывает выступления и награды каждой команды.",
  "Хотим вести календарь выступлений и хранить дипломы коллектива, как в «Таймз». Как это можно организовать для наших групп?",
  "Отчёт за сезон в Excel и PDF",
  "<span>VK Mini Apps</span>, <span>React</span>, <span>TypeScript</span>, <span>Node.js</span>"
 ],
 "inventory": [
  "Инвентарь ППОО",
  "Профком ПетрГУ",
  "Организатор видит, сколько микрофонов и стоек свободно на дату концерта. Профком отмечает выдачу и видит, что ещё нужно вернуть.",
  "Хотим организовать бронирование инвентаря с учётом количества, выдачи и возврата. Можем обсудить наш каталог?",
  "Весь комплект в одной заявке",
  "<span>VK Mini Apps</span>, <span>React</span>, <span>TypeScript</span>, <span>Supabase</span>"
 ],
 "walls": [
  "Чистые стены",
  "Управление по молодёжной политике Карелии",
  "Житель присылает фото и адрес. Бот ведёт список надписей, которые нужно закрасить, и сообщает жителю, когда работа выполнена.",
  "Нужен бот для приёма обращений по примеру «Чистых стен». Хотим обсудить передачу заявок сотрудникам и уведомления об исполнении.",
  "Бот был готов на 11 дней раньше срока",
  "<span>MAX Bot API</span>, <span>Python</span>, <span>SQLite</span>"
 ],
 "shoots": [
  "Съёмки «Морошки»",
  "Медиакоманда «Морошка»",
  "Сервис делит заявку на фото и видео между двумя исполнителями. Фотографу отводится три дня, оператору — семь. Воскресенья не учитываются.",
  "Мы тоже собираем заявки на съёмку. Хотим распределять задачи между исполнителями и автоматически рассчитывать сроки. Можно обсудить детали?",
  "Одна заявка, два срока сдачи",
  "<span>VK Mini Apps</span>, <span>React</span>, <span>TypeScript</span>, <span>SQLite</span>"
 ],
 "booking": [
  "Смена",
  "Молодёжный центр «Смена» · Пилот",
  "Организатор выбирает оборудование на нужную дату и получает код заявки. Сотрудник видит, что выдать и когда ждать возврата.",
  "Нам нужен сервис бронирования по примеру «Смены». Можем обсудить, как организовать запись, выдачу и возврат?",
  "Оборудование пяти площадок в одном каталоге",
  "<span>JavaScript</span>, <span>Node.js</span>, <span>SQLite</span>, <span>VK Bridge</span>"
 ],
 "press": [
  "Материалы «Морошки»",
  "Медиакоманда «Морошка»",
  "Редактор отмечает, кто написал текст, сделал фотографии и подготовил вёрстку. В конце месяца он выгружает в Excel отчёт по всей команде.",
  "Нужен учёт публикаций и работы авторов по примеру «Морошки». Поможете подобрать структуру для нашей редакции?",
  "Виден вклад каждого автора",
  "<span>VK Mini Apps</span>, <span>React</span>, <span>TypeScript</span>, <span>Supabase</span>"
 ],
 "technicians": [
  "Заявки техников ППОО",
  "Техническая команда профкома ПетрГУ",
  "Скрипт проверяет сообщения ВКонтакте раз в пять минут. Заявку на звук, свет и видео он разбирает по направлениям и заносит каждую задачу в отдельную строку таблицы.",
  "У нас тоже приходят заявки во ВКонтакте. Хотим автоматически переносить их в таблицу и распределять задачи по направлениям. Можем обсудить наш формат?",
  "Из одного сообщения — три задачи",
  "<span>VK API</span>, <span>Google Apps Script</span>, <span>Google Таблицы</span>"
 ],
 "laundry": [
  "Прачечная",
  "Общежитие № 4 · ПетрГУ",
  "Старосты задают расписание, а студенты выбирают свободную машину и время с телефона. После отмены место снова доступно для записи.",
  "Хотим организовать запись в прачечную общежития. Можно обсудить расписание, правила записи и доступ для старост?",
  "Запись на стирку во ВКонтакте",
  "<span>VK Mini Apps</span>, <span>React</span>, <span>TypeScript</span>, <span>PostgreSQL</span>"
 ]
};
const ids=all('.case').map(c=>c.dataset.case);
let active='',origin=null,backToCase=null;
function show(markup,style){
 hideHint();
 const old=panel.className;
 panel.className=style;
 placeChoice(style==='showcase');
 content.innerHTML=markup;
 if(!panel.open){
  origin=document.activeElement;
  panel.showModal()
 }
 panel.scrollTop=0;
 $('.close').focus({preventScroll:true});
 if(style!=='showcase'||old===style)animate(content,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}]);
}
function cleanup(){
 if(panel.open)return;
 placeChoice(false);
 syncPage();
 content.replaceChildren();active='';backToCase=null;
 if(origin&&origin.isConnected&&origin!==document.body)origin.focus({preventScroll:true});
 origin=null
}
function close(){
 if(active&&routePath()==='/projects/'+active+'/'){
  if(history.state?.portfolio){history.back();return}
  history.replaceState(null,'',mount+'/projects/');
  origin=$('[data-case="'+active+'"]');
  route();return
 }
 panel.close()
}
$('.close').onclick=close;
panel.oncancel=e=>{e.preventDefault();if(backToCase){backToCase();return}close()};
panel.onclose=cleanup;
panel.addEventListener('click',e=>{if(e.target===panel)close()});
async function copy(text,button,status){
 let copied=false;
 try{await navigator.clipboard.writeText(text);copied=true}
 catch{
  const t=document.createElement('textarea');t.value=text;t.className='sr';content.appendChild(t);
  t.select();try{copied=document.execCommand('copy')}catch{}t.remove();button.focus({preventScroll:true});
 }
 status.textContent=copied?'Скопировано':text;
 if(copied){
  if(button.closest('.contact-line'))goal('contact_copy',button.closest('.contact-line').classList[1]);
  if(!button.dataset.original)button.dataset.original=button.innerHTML;
  button.innerHTML=icon('check');clearTimeout(button._timer);
  button._timer=setTimeout(()=>{button.innerHTML=button.dataset.original;if(status.textContent==='Скопировано')status.textContent=''},1600)
 }
}
const grantContacts={
 'grant-plan':{
  heading:'Расчёт для заявки',
  subject:'Расчёт разработки для грантовой заявки',
  message:'Готовим заявку на грант. Нужны план работ и коммерческое предложение для сметы. Расскажу, что хотим сделать.',
  invite:'Пришлите ссылку на конкурс и дату подачи заявки. В двух словах опишите, кто будет пользоваться сервисом и что ему нужно сделать.'
 },
 'grant-build':{
  heading:'Запуск проекта',
  subject:'Разработка по выигранному гранту',
  message:'Мы выиграли грант и ищем команду для разработки. Хотим сверить задачу со сметой и обсудить сроки запуска.',
  invite:'Напишите, что нужно запустить и к какой дате. Для начала хватит строки о разработке из сметы и соответствующего пункта календарного плана.'
 },
 'grant-general':{
  heading:'Грантовый проект',
  subject:'Цифровая часть грантового проекта',
  message:'Хотим обсудить цифровую часть грантового проекта.',
  invite:'Скажите, готовите ли вы заявку или уже получили грант. Опишите задачу и ближайший срок, чтобы я мог предложить следующий шаг.'
 }
};
function contact(id=''){
 const topic=serviceContacts[id]||grantContacts[id]||(!id&&currentPage==='grants'?grantContacts['grant-general']:null),project=cases[id];
 const reason=topic?topic.subject:project?'Обсудить проект «'+project[0].replace('«','„').replace('»','“')+'»':'Обсудить проект';
 const message='Илиан, добрый день! '+(topic?topic.message:project?project[3]:'Хотим обсудить разработку сервиса с «ЦифроПрактикой».');
 const invite=topic?topic.invite
  : project
  ? 'Напишите, что из этого проекта пригодилось бы вам. Я подскажу, как адаптировать его под вашу задачу.'
  : 'Расскажите об идее в двух словах. Я подскажу, с чего начать и сколько может стоить разработка.';
 const lines=[
  {kind:'tg',label:'Написать в Telegram',address:'@truecompadre',copyLabel:'Скопировать имя в Telegram',href:'https://t.me/truecompadre?text='+encodeURIComponent(message)},
  {kind:'email',label:'Почта',address:mail,copyLabel:'Скопировать адрес почты',href:'mailto:'+mail+'?subject='+encodeURIComponent(reason)+'&body='+encodeURIComponent(message)},
  {kind:'vk',label:'ВКонтакте',address:'ЦифроПрактика',copyLabel:'Скопировать ссылку на сообщество',href:'https://vk.me/cifropraktika_petrsu'}
 ];
 const channels=lines.map(({kind,label,address,href,copyLabel})=>`
  <div class="contact-line via-${kind}">
   <a href="${href}" ${kind==='email'?'':'target="_blank" rel="noopener"'}>
    <span class="channel-id">${icon('channel-'+kind)}</span>
    <span class="channel-name">${label}<small>${address}</small></span>
   </a>
   <button type="button" class="copy" data-copy="${kind==='vk'?href:address}" title="${copyLabel}" aria-label="${copyLabel}">${icon('copy')}</button>
  </div>`).join('');
 if(active){
  const scroll=panel.scrollTop;
  const previous=content.firstElementChild;
  previous.remove();
  backToCase=()=>{
   panel.className='showcase';placeChoice(true);content.replaceChildren(previous);backToCase=null;panel.scrollTop=scroll;
   $('.demobar .primary').focus({preventScroll:true});
  }
 }
 show(`
  ${active?'<button class="return-case">'+icon('prev')+project[0]+'</button>':''}
  <div class="contact-intro${topic?' funding-reply':''}">
   <h2 id="dialog-title">${topic?topic.heading:'Обсудим<br>проект?'}</h2>
   ${topic?'':'<img src="'+mount+'/assets/contact.webp" alt="" width="850" height="629" draggable="false">'}
  </div>
  <p class="blurb">Я <strong>Илиан Попов</strong>, руковожу «ЦифроПрактикой». ${invite}</p>
  <div class="contact-lines">${channels}</div>
  <p role="status" id="feedback"></p>`, 'small-panel');
 goal('contact_open',id||currentPage);
 if(active)$('.return-case').onclick=backToCase;
 all('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy,b,$('#feedback')));
}
all('[data-contact]').forEach(b=>b.onclick=e=>{
 e.preventDefault();contact(b.dataset.contact)
});

const years=[
 ['1950-03','Карельские делегаты на Всемирном фестивале молодёжи и студентов в Москве, 1957 год.'],
 ['1960-01','Первомай в Петрозаводске, 1961 год. Фотограф Е. А. Щеглов.'],
 ['1970-01','Шествие 1 мая 1978 года. Фото из архива Б. Семенова.'],
 ['1980-03','Праздничная демонстрация студентов и преподавателей, 1987 год.'],
 ['1990-02','Митинг у главного корпуса университета за строительство студенческого общежития.']
];
function archive(el){
 const source=i=>mount+'/assets/'+years[i][0]+'.webp';
 el.innerHTML='<figure class="arch-view" aria-live="polite"><img alt="" width="1000" height="712"><figcaption></figcaption></figure><div class="timeline" role="group" aria-label="Выберите десятилетие">'+years.map(([file],i)=>'<button type="button" data-year="'+i+'"><img src="'+source(i)+'" alt="" width="100" height="68">'+file.slice(0,4)+'-е</button>').join('')+'</div>';
 const update=i=>{
  const img=$('.arch-view img',el);
  all('[data-year]',el).forEach(b=>b.setAttribute('aria-pressed',String(i===+b.dataset.year)));
  img.src=source(i);img.alt=years[i][1];$('figcaption',el).textContent=years[i][1];
  animate($('.arch-view',el),[{opacity:.45,transform:'rotate(-2deg) translateY(6px)'},{opacity:1,transform:'rotate(-1deg)'}],235)
 };
 all('[data-year]',el).forEach(b=>b.onclick=()=>update(+b.dataset.year));update(2);
}
const saved=new Set();
function grants(el){
 const rows=[['Музей в телефоне','Сайт','Сделать аудиогид для выставки'],['Экотропы Карелии','Карта','Показать остановки на маршруте'],['Навигатор волонтёра','Бот','Принять заявки на участие']];
 let tab='Все';
 el.innerHTML='<div class="finder"><h3><img src="'+mount+'/assets/grant.svg" width="32" height="32" alt="">Поиск проектов</h3><div class="demo-actions" role="group" aria-label="Задачи">'+['Все','Сайт','Карта','Бот','Сохранённые'].map(n=>'<button type="button" data-mode-filter="'+n+'">'+(n==='Сохранённые'?icon('save'):'')+n+'</button>').join('')+'</div><div class="examples" aria-live="polite"></div><p class="note">Учебные заявки. Закладки хранятся до закрытия страницы.</p></div>';
 function redraw(){
  all('[data-mode-filter]',el).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modeFilter===tab)));
  const html=rows.map(([title,type,desc],i)=>{
   if(tab!=='Все'&&type!==tab&&!(tab==='Сохранённые'&&saved.has(i)))return '';
   return '<div class="sample-row"><span><b>'+title+'</b><small>'+desc+'</small></span><button type="button" data-pin="'+i+'" aria-label="'+(saved.has(i)?'Убрать из сохранённых':'Сохранить')+' «'+title+'»" aria-pressed="'+saved.has(i)+'">'+icon('save')+'</button></div>';
  }).join('');
  $('.examples',el).innerHTML=html||'<p class="blank">Здесь появятся ваши закладки. Выберите «Все» и нажмите значок рядом с проектом.</p>';
  all('[data-pin]',el).forEach(b=>b.onclick=()=>{
   const i=+b.dataset.pin;
   if(saved.has(i))saved.delete(i);else saved.add(i);
   redraw();const activePin=$('[data-pin="'+i+'"]',el);
   if(activePin)animate($('svg',activePin),[{transform:'scale(.75)'},{transform:'scale(1.14)'},{transform:'none'}]);
   (activePin||$('[aria-pressed="true"]',el)).focus({preventScroll:true});
  })
 }
 all('[data-mode-filter]',el).forEach(b=>b.onclick=()=>{tab=b.dataset.modeFilter;redraw()});
 redraw();
}
function repaint(el,html){
 const refocus=el.contains(document.activeElement);
 el.innerHTML=html;
 if(refocus)el.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 animate(el.firstElementChild,[{opacity:.72,transform:'translateY(7px)'},{opacity:1,transform:'none'}]);
}
function booking(el){
 let choice='';
 const item='<div class="item">'+icon('camera')+'<div><h3>Фотокамера</h3><small>На два часа</small></div></div>';
 function book(afterCancel=false){
  repaint(el,'<div class="reserve">'+item+'<p class="choose">Когда заберёте?</p><div class="demo-actions" role="group" aria-label="Время выдачи">'+['10:00','12:00','14:00','16:00'].map(t=>'<button type="button" data-slot="'+t+'" aria-pressed="false">'+t+'</button>').join('')+'</div><button type="button" class="go" disabled>Забронировать '+icon('right')+'</button><p class="note" role="status">'+(afterCancel?'Бронь отменена. Время '+choice+' снова доступно.':'Демо. Настоящая бронь не создаётся.')+'</p></div>');
  all('[data-slot]',el).forEach(b=>b.onclick=()=>{
   choice=b.dataset.slot;all('[data-slot]',el).forEach(c=>c.setAttribute('aria-pressed',String(c===b)));$('.go',el).disabled=false;
  });
  $('.go',el).onclick=()=>{
   const until=(parseInt(choice,10)+2)+':00';
   repaint(el,'<div class="reserve receipt"><div class="success">'+icon('check')+' Камера забронирована</div><div class="reply" role="status">Код выдачи <b>041</b><div class="barcode"></div>С '+choice+' до '+until+' · Покажите код при выдаче</div><div class="sample-actions"><button class="textbtn">Отменить бронь</button></div></div>');
   $('.textbtn',el).onclick=()=>book(true);
  }
 }
 book()
}
function walls(el){
 const photo='<div class="demo-photo"><img src="'+mount+'/assets/wall-detail.webp" width="1056" height="594" alt="Кирпичная стена рядом с аркой. Надпись размыта."><strong>Улица Примерная, 7</strong><small>У арки во дворе</small></div>';
 const views=[
 ['Житель','Проверьте адрес и фото',photo,'Направить','right'],
 ['Рабочая группа','Заявка № 42 в работе',photo,'Надпись закрашена','check'],
 ['Житель','Ответ от бота','<div class="reply" role="status">'+icon('check')+'<strong>Заявка № 42 закрыта</strong>Надпись на ул. Примерной, 7 закрасили. Спасибо за помощь!</div>','Пройти ещё раз','redo']
 ];
 function step(i){
  const [actor,title,body,act,sym]=views[i];
  repaint(el,'<div class="chat"><div class="chat-person"><span>'+actor+'</span><span>Демо MAX</span></div><h3>'+title+'</h3>'+body+'<button class="go">'+act+icon(sym)+'</button></div>');
  $('.go',el).onclick=()=>step((i+1)%3)
 }
 step(0)
}

/* Project walkthroughs run entirely in memory with fictional data. */
function previewBlock(el,label,h,body,action='',sym='right'){
 const wasInside=el.contains(document.activeElement), previous=wasInside?document.activeElement.dataset.keep:'';
 const markup=`<div class="example"><div class="example-title"><span>${label}</span><small>Демо</small></div><h3>${h}</h3>${body}${action?`<button class="go">${action}${icon(sym)}</button>`:''}</div>`;
 if(previous){
  el.innerHTML=markup;
  const focus=all('[data-keep]',el).find(btn=>btn.dataset.keep===previous&&!btn.disabled);
  (focus||$('.go',el)||$('button',el))?.focus({preventScroll:true});
 }else repaint(el,markup);
}
function timez(el){
 const events=[
  ['09','Весенний фестиваль','Первый состав','Лауреаты II степени','Современный танец'],
  ['16','Отчётный концерт','Второй состав','Благодарность','За участие в концерте'],
  ['23','Студенческая весна','Первый состав','Лауреаты I степени','Эстрадный танец']
 ];
 function calendar(){
  previewBlock(el,'Таймз','Выступления в апреле',`<div class="program">${events.map(([date,title,group],i)=>`<button class="performance" data-event="${i}"><span class="event-date">${date}</span><span>${title}<small>${group}</small></span>${icon('right')}</button>`).join('')}</div>`);
  all('[data-event]',el).forEach((btn,i)=>btn.onclick=()=>award(i));
 }
 function award(i){
  const [date,title,group,place,nomination]=events[i];
  previewBlock(el,'Таймз · '+date+' апреля',title,`<div class="diploma" role="status"><img src="${mount}/assets/cp-star.webp" alt="" width="60" height="60"><b>${place}</b><span>${nomination}</span><strong>«Таймз» · ${group}</strong></div>`,'К выступлениям','redo');
  $('.go',el).onclick=calendar;
 }
 calendar();
}
function inventory(el){
 const catalog=[['Микрофон',3],['Стойка',2]],qty=[2,1];
 function cart(){
  previewBlock(el,'Инвентарь ППОО','Комплект на вечер',`<p class="context-line">18 декабря · с 16:00 до 20:00</p>
  <div class="stock-list">${catalog.map(([name,max],i)=>`<div class="stock-line"><span>${name}<small>Доступно ${max} шт.</small></span><div class="stepper">
  <button data-keep="minus${i}" data-item="${i}" data-delta="-1" aria-label="Убрать один предмет, ${name}" ${qty[i]===0?'disabled':''}>−</button>
  <output aria-label="${name}" aria-live="polite">${qty[i]}</output>
  <button data-keep="plus${i}" data-item="${i}" data-delta="1" aria-label="Добавить один предмет, ${name}" ${qty[i]===max?'disabled':''}>+</button></div></div>`).join('')}</div>`,'Оформить заявку');
  all('[data-item]',el).forEach(btn=>btn.onclick=()=>{qty[+btn.dataset.item]+=Number(btn.dataset.delta);cart()});
  $('.go',el).disabled=qty.every(n=>!n);
  $('.go',el).onclick=()=>handle(0);
 }
 function handle(n){
  const titles=['Заявка № 042','Комплект выдан','Всё вернули'];
  previewBlock(el,'Пункт выдачи',titles[n],`<div role="status" class="stock-list">${catalog.map(([name,max],i)=>`<div class="stock-line"><span>${name}<small>${['В заявке','На руках','Возвращено'][n]} · ${qty[i]} шт.</small></span><strong>${n===0?'На складе':'В наличии'} · ${n===1?max-qty[i]:max}</strong></div>`).join('')}</div>`,['Выдать комплект','Принять возврат','Собрать ещё раз'][n],['right','check','redo'][n]);
  $('.go',el).onclick=n===2?cart:()=>handle(n+1);
 }
 cart();
}
function shoots(el){
 const title='День первокурсника';
 function brief(){
  previewBlock(el,'Морошка · Заявка на съёмку',title,`<div class="shoot-ticket"><span>14 декабря · 14:00</span><b>Актовый зал</b><p>Нужны фотографии выступлений и короткий ролик о концерте.</p></div>`,'Создать две задачи');
  $('.go',el).onclick=()=>tasks(false);
 }
 function tasks(taken){
  previewBlock(el,'Морошка · Съёмки',title,`<div role="status" class="assignments">
  <div><span>Фотосъёмка<small>До 16 декабря</small></span><b class="${taken?'reserved':''}">${taken?'Ваша задача':'Свободно'}</b></div>
  <div><span>Видео<small>До 21 декабря</small></span><b>Свободно</b></div></div>
  <p class="context-line">${taken?'Задача для оператора осталась открытой.':'На фото даётся 3 дня, на видео 7. Воскресенье не учитывается.'}</p>`,taken?'К началу':'Взять фотосъёмку',taken?'redo':'right');
  $('.go',el).onclick=taken?brief:()=>tasks(true);
 }
 brief();
}
function press(el){
 const months=['Октябрь','Ноябрь','Декабрь'];
 const issues=[
 [['Первый день в университете','Фоторепортаж','Маша · Фото','Саша · Текст'],['Клубы ПетрГУ','Подборка','Женя · Текст','Антон · Вёрстка']],
 [['День открытых дверей','Репортаж','Лена · Фото','Олег · Текст','Саша · Вёрстка'],['Люди кампуса','Интервью','Женя · Текст','Маша · Фото']],
 [['За кулисами концерта','Фоторепортаж','Аня · Фото','Женя · Текст'],['Где кататься на лыжах','Подборка','Олег · Текст','Яна · Вёрстка'],['Итоги семестра','Пост','Олег · Текст','Лена · Фото','Саша · Вёрстка']]
 ];
 let month=2;
 function list(){
  previewBlock(el,'Редакция «Морошки»','Публикации',`<div class="month-tabs" role="group" aria-label="Месяц">${months.map((m,i)=>`<button data-keep="month${i}" aria-pressed="${month===i}">${m}</button>`).join('')}</div>
  <div class="issues" aria-live="polite">${issues[month].map(([t,kind,...names],i)=>`<button data-issue="${i}"><span>${t}<small>${kind} · ${names.length} автора</small></span>${icon('right')}</button>`).join('')}</div>`);
  all('.month-tabs button',el).forEach((btn,i)=>btn.onclick=()=>{month=i;list()});
  all('[data-issue]',el).forEach((btn,i)=>btn.onclick=()=>{
   const [title,kind,...names]=issues[month][i];
   previewBlock(el,months[month]+' · '+kind,title,`<div class="writers" role="status">${names.map(s=>{const [name,role]=s.split(' · ');return `<div><span>${name}</span><small>${role}</small></div>`}).join('')}</div>`,'К публикациям','redo');
   $('.go',el).onclick=list;
  });
 }
 list();
}
function technicians(el){
 const directions=['Звук','Свет','Видео'];
 function message(){
  previewBlock(el,'ВКонтакте · Техники','Новая заявка',`<div class="tech-brief"><strong>Весенний концерт</strong><small>18 апреля · 17:00–19:00</small><p>В актовом зале понадобятся два микрофона, свет для сцены и видеосъёмка.</p></div>`,'Разобрать заявку');
  $('.go',el).onclick=sheet;
 }
 function sheet(){
  previewBlock(el,'Таблица · Мероприятия','Три задачи из одной заявки',`<div class="tech-results" role="status"><b>№ 18 · Весенний концерт</b><table><thead><tr><th>Зона</th><th>Дата</th><th>Время</th></tr></thead><tbody>${directions.map(t=>`<tr><th scope="row">${t}</th><td>18.04</td><td>17:00–19:00</td></tr>`).join('')}</tbody></table></div><p class="context-line">Все три строки связаны общим номером заявки.</p>`,'К сообщению','redo');
  $('.go',el).onclick=message;
 }
 message();
}
function laundry(el){
 const days=['Понедельник','Вторник','Среда'],times=['17:00','18:30','20:00'];
 const busy=[[0,3,4],[1,3,5],[0,2,5]];
 let day=0;
 function schedule(cancelled=false){
  previewBlock(el,'Общежитие № 4','Запись на стирку',`<div class="month-tabs wash-days" role="group" aria-label="День недели">${days.map((d,i)=>`<button data-keep="day${i}" aria-pressed="${day===i}">${d}</button>`).join('')}</div>
  <div class="wash-slots" role="group" aria-label="Свободные машины"><b>Машина 1</b><b>Машина 2</b>${Array.from({length:6},(_,i)=>{
   const t=times[Math.floor(i/2)],used=busy[day].includes(i);
   return `<button data-wash="${i}" aria-label="Машина ${i%2+1}, ${t}${used?', занято':''}" ${used?'disabled':''}>${t}${used?'<small>Занято</small>':''}</button>`;
  }).join('')}</div><p class="context-line" role="status">${cancelled?'Запись отменена. Время снова свободно.':'Выберите время в столбце нужной машины.'}</p>`);
  all('.wash-days button',el).forEach((btn,i)=>btn.onclick=()=>{day=i;schedule()});
  all('[data-wash]:not(:disabled)',el).forEach(btn=>btn.onclick=()=>confirmTime(+btn.dataset.wash));
 }
 function confirmTime(i,confirmed=false){
  const t=times[Math.floor(i/2)],machine=i%2+1;
  previewBlock(el,'Общежитие № 4',confirmed?'Вы записаны':'Подтвердить запись?',`<div class="laundry-receipt" role="status"><img class="washer-shot" src="${mount}/assets/washer-detail.webp" alt="" width="76" height="81"><span>Машина ${machine}<small>${days[day]}, ${t}</small></span></div>${confirmed?'<p class="context-line">В демо эта запись видна только вам.</p>':''}`,confirmed?'Отменить запись':'Записаться',confirmed?'redo':'check');
  $('.go',el).onclick=()=>confirmed?schedule(true):confirmTime(i,true);
  if(!confirmed){
   $('.example',el).insertAdjacentHTML('beforeend','<button class="edit-time">Выбрать другое время</button>');
   $('.edit-time',el).onclick=()=>schedule();
  }
 }
 schedule();
}
function openCase(key,from){
 const [title,kind,desc,,outcome,stack]=cases[key];
 const subset=all('.case:not([hidden])').map(el=>el.dataset.case);
 const list=currentPage==='projects'&&subset.length>1&&subset.includes(key)?subset:ids;
 const next=list[(list.indexOf(key)+1)%list.length];
 const published=/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 active=key;backToCase=null;
 syncPage();
 show('<div class="project" data-work="'+key+'"><div class="project-top"><button class="all-projects">Все проекты</button><div class="share-actions"><span role="status"></span>'+(published?'<button class="share-link">'+icon('copy')+'Скопировать ссылку</button>':'')+'</div></div><div class="spread"><div class="project-info"><h2 id="dialog-title">'+title+'</h2><p class="kind">'+kind+'</p><h3 class="outcome">'+outcome+'</h3><p class="blurb">'+desc+'</p><dl class="stack"><dt>Технологии</dt><dd>'+stack+'</dd></dl></div><div class="stage" data-mode="'+key+'"><div class="demo" data-mode="'+key+'"></div></div><div class="demobar"><button class="pill primary">Хочу похожий проект '+icon('out')+'</button></div></div><div class="project-end"><span>Следующий проект</span><a class="next-case" href="'+mount+'/projects/'+next+'/">'+cases[next][0]+icon('right')+'</a></div></div>','showcase');
 const returnLink=keysBack.cloneNode(true);
 returnLink.hidden=false;
 $('.project-top').prepend(returnLink);
 if(currentPage==='projects' && subset.length<ids.length) $('.all-projects').textContent='К подборке';
 $('.all-projects').onclick=()=>{
  if(history.state?.fromPage==='projects'){close();return}
  history.replaceState(null,'',mount+'/projects/');route()
 };
 $('.demobar .primary').onclick=()=>contact(key);
 if(published)$('.share-link').onclick=()=>copy($('link[rel=canonical]').href,$('.share-link'),$('.share-actions span'));
 $('.next-case').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();history.replaceState(history.state,'',mount+'/projects/'+next+'/');openCase(next)
 };
 ({archive,booking,grants,walls,timez,inventory,shoots,press,technicians,laundry})[key]($('.demo'));
 if(from&&!reduced.matches){
  const box=from.getBoundingClientRect(),stage=$('.stage'),target=stage.getBoundingClientRect();
  const dx=box.x+box.width/2-target.x-target.width/2,dy=box.y+box.height/2-target.y-target.height/2;
  animate(stage,[{transform:'translate('+dx+'px,'+dy+'px) scale('+Math.min(1,box.width/target.width)+','+Math.min(1,box.height/target.height)+')',opacity:.55},{opacity:1,transform:'none'}],325);
  animate($('.project-info'),[{opacity:.15,transform:'translateY(10px)'},{opacity:1,transform:'none'}],285)
 }
}
function visit(key,from){
 history.pushState({portfolio:true,fromPage:currentPage},'',mount+'/projects/'+key+'/');
 openCase(key,from)
}
all('[data-case]').forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();visit(a.dataset.case,$('.art',a));
});
all('[data-contact]').forEach(link=>link.addEventListener('keydown',e=>{
 if(e.key===' '){e.preventDefault();link.click()}
}));
const crew=$('.about');
const chaptersInCrew=all('.chapter button',crew);
function selectStory(index){
 const next=chaptersInCrew[index];
 if(next.getAttribute('aria-expanded')==='true'){
  next.setAttribute('aria-expanded','false');
  document.getElementById(next.getAttribute('aria-controls')).hidden=true;
  return
 }
 const start=next.getBoundingClientRect().top;
 chaptersInCrew.forEach((button,i)=>{
  const show=i===index;
  button.setAttribute('aria-expanded',String(show));
  document.getElementById(button.getAttribute('aria-controls')).hidden=!show;
 });
 const opened=document.getElementById(next.getAttribute('aria-controls'));
 const rect=next.getBoundingClientRect();
 if(rect.top < 0 && start>=0)next.scrollIntoView({block:'start',behavior:'instant'});
 else if(opened.getBoundingClientRect().bottom>innerHeight)opened.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
 animate(opened,[{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],180)
}
chaptersInCrew.forEach((button,i)=>button.onclick=()=>selectStory(i));

// The full-size control never rotates. The back has its own independent contact action.
const passButtons=all('.id-turn',crew);
for(const button of passButtons){
 const back=document.getElementById(button.getAttribute('aria-controls'));
 const name=button.getAttribute('aria-label').split('. ')[0];
 function setBack(open){
  button.setAttribute('aria-expanded',String(open));
  button.title=open?'Вернуть портрет':'Перевернуть бейдж';
  button.setAttribute('aria-label',name+'. '+button.title);
  back.inert=!open;
  back.setAttribute('aria-hidden',String(!open));
 }
 button.addEventListener('click',()=>setBack(button.getAttribute('aria-expanded')!=='true'));
 button.parentElement.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||panel.open||button.getAttribute('aria-expanded')!=='true')return;
  e.preventDefault();
  setBack(false);
  button.focus({preventScroll:true})
 });
}


const serviceContacts={
 "service-web": {
  "heading": "Сайт или веб-сервис",
  "subject": "Разработка сайта или веб-сервиса",
  "message": "Хотим обсудить разработку сайта или веб-сервиса. Поможете определить, какие разделы и функции нужны для запуска?",
  "invite": "Расскажите, кто зайдёт на сайт и что там нужно сделать. Например, найти товар, оплатить заказ или подать заявку на конкурс."
 },
 "service-bots": {
  "heading": "Чат-бот",
  "subject": "Разработка чат-бота",
  "message": "Хотим обсудить чат-бота. Подскажите, какие задачи ему можно передать и как связать его с нашими сервисами?",
  "invite": "Расскажите, что бот должен уметь и с какими сервисами ему нужно работать. Можно просто описать, как вы решаете эту задачу сейчас."
 },
 "service-apps": {
  "heading": "Приложение",
  "subject": "Разработка приложения",
  "message": "Хотим обсудить приложение для нашей организации. Поможете определить, какие функции нужны для первой версии?",
  "invite": "Расскажите, кто будет пользоваться приложением и что важно каждому. Например, ученик проходит курс, а преподаватель проверяет задания."
 },
 "service-automation": {
  "heading": "Автоматизация и ИИ",
  "subject": "Автоматизация и внедрение ИИ",
  "message": "Хотим сократить объём ручной работы в команде. Подскажите, какие процессы можно автоматизировать и где будет полезен ИИ?",
  "invite": "Опишите задачу, которая регулярно отнимает время, и сервисы, которыми вы пользуетесь. Подскажу, что можно автоматизировать и где пригодится ИИ."
 },
 "service-support": {
  "heading": "Доработка сервиса",
  "subject": "Поддержка и доработка сервиса",
  "message": "У нас уже есть работающий сервис. Хотим обсудить доработку и узнать, сможете ли вы взять его на сопровождение.",
  "invite": "Пришлите ссылку на сервис или скриншот. Опишите, как он работает сейчас и что хотите изменить. Пароли и доступы для этого не нужны."
 }
};
// One set of panels. Vertical tabs on a wide screen, disclosures on a small one.
const serviceRail=$('.service-choices');
const serviceDeck=$('.service-panels');
const serviceButtons=all('.service-choice');
const serviceSheets=serviceButtons.map(b=>document.getElementById(b.getAttribute('aria-controls')));
const narrowServices=matchMedia('(max-width: 760px)');
let serviceIndex=narrowServices.matches?-1:0;
function presentService(index){
 const mobile=narrowServices.matches;
 // Only the mobile accordion can have no selection.
 if(!mobile&&index<0)index=0;
 serviceIndex=index;
 serviceButtons.forEach((button,i)=>{
  const on=i===index;
  button.removeAttribute('aria-current');
  if(mobile){
   button.setAttribute('aria-expanded',String(on));
  }else{
   button.setAttribute('aria-selected',String(on));
   button.tabIndex=on?0:-1;
  }
  serviceSheets[i].hidden=!on;
 });
}
// Reserve the tallest card at this width, without animating or stacking live content.
function sizeServiceDeck(){
 if(narrowServices.matches||!serviceDeck.clientWidth)return;
 serviceDeck.classList.add('is-sizing');
 const height=Math.ceil(serviceDeck.getBoundingClientRect().height);
 serviceDeck.classList.remove('is-sizing');
 serviceDeck.style.minHeight=height+'px';
}
function serviceLayout(){
 const mobile=narrowServices.matches;
 const focused=document.activeElement;
 if(mobile){
  serviceRail.removeAttribute('role');
  serviceRail.removeAttribute('aria-orientation');
  serviceRail.removeAttribute('aria-label');
 }else{
  serviceRail.setAttribute('role','tablist');
  serviceRail.setAttribute('aria-orientation','vertical');
  serviceRail.setAttribute('aria-label','Услуги');
 }
 serviceButtons.forEach((button,i)=>{
  const sheet=serviceSheets[i];
  if(mobile){
   button.removeAttribute('role');
   button.removeAttribute('aria-selected');
   button.removeAttribute('tabindex');
   sheet.setAttribute('role','region');
   button.after(sheet)
  }else{
   button.setAttribute('role','tab');
   button.removeAttribute('aria-expanded');
   sheet.setAttribute('role','tabpanel');
   serviceDeck.append(sheet)
  }
 });
 const unselected=mobile&&(routePath()==='/services/'||(currentPage!==''&&currentPage!=='services'));
 presentService(unselected?-1:Math.max(0,serviceIndex));
 if(focused?.closest('.service-sheet'))focused.focus({preventScroll:true})
}
function selectService(index){
 const mobile=narrowServices.matches;
 const toggle=mobile&&serviceIndex===index;
 presentService(toggle?-1:index);
 // Replacing a choice never adds extra Back steps.
 history.replaceState(null,'',mount+(toggle?'/services/':'/services/'+serviceButtons[index].dataset.service+'/'));
 syncPage();
 if(!mobile||toggle)return;
 const button=serviceButtons[index];
 const r=button.getBoundingClientRect(),bottom=serviceSheets[index].getBoundingClientRect().bottom;
 if(r.top<0||bottom>innerHeight-10)button.scrollIntoView({block:'start',behavior:'instant'});
}
serviceButtons.forEach((button,index)=>{
 button.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  e.preventDefault();selectService(index)
 };
 button.onkeydown=e=>{
  if(e.key===' '){e.preventDefault();button.click();return}
  if(narrowServices.matches||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const n=serviceButtons.length;
  const target={ArrowDown:(index+1)%n,ArrowUp:(index+n-1)%n,Home:0,End:n-1}[e.key];
  if(target===undefined)return;
  e.preventDefault();
  serviceButtons[target].focus({preventScroll:true});
  selectService(target);
  serviceButtons[target].scrollIntoView({block:'nearest',behavior:'instant'})
 };
});
serviceLayout();
narrowServices.addEventListener('change',serviceLayout);
if('ResizeObserver' in window){
 let lastWidth=0;
 new ResizeObserver(([{contentRect}])=>{
  if(contentRect.width===lastWidth)return;
  lastWidth=contentRect.width;
  sizeServiceDeck();
 }).observe(serviceDeck);
 matchMedia('(min-width:981px) and (max-height:850px)').addEventListener('change',sizeServiceDeck);
}else{
 window.addEventListener('resize',sizeServiceDeck);
}
document.fonts.ready.then(sizeServiceDeck);
function revealService(key){
 const i=serviceButtons.findIndex(b=>b.dataset.service===key);
 presentService(i<0&&narrowServices.matches?-1:Math.max(0,i));
 sizeServiceDeck();
 if(narrowServices.matches&&i>=0&&serviceSheets[i].getBoundingClientRect().bottom>innerHeight)serviceButtons[i].scrollIntoView({block:'start',behavior:'instant'})
}

// Included inside ui.js at build time, after the UI components.
const pages=new Map(all('main > [data-page]').map(el=>[el.dataset.page,el]));
function navigate(path){
 history.pushState(null,'',path);
 route()
}
function syncPage(){
 const path=routePath();
 const meta=sitePages[path];
 if(!meta)return;
 const url='https://ilianpopov.ru'+path;
 const [title,description,image,alt]=meta;
 document.title=title;
 $('link[rel=canonical]').href=url;
 $('meta[name=description]').content=description;
 for(const [key,value] of Object.entries({title,description,url,image,'image:alt':alt})){
  $('meta[property="og:'+key+'"]').content=value
 }
 trackPage(path,title)
}
function goToPage(page,category){
 const changed=page!==currentPage;
 const first=!currentPage;
 if(changed){
  hideHint();
  clearTimeout(pendingKey);pendingKey=null;
  currentPage=page;
  document.body.dataset.view=page;
  for(const [id,el] of pages)el.hidden=id!==page;
  keysBack.hidden=page==='top';
  if(!first){
   main.focus({preventScroll:true});
   animate(pages.get(page),[{opacity:.3,translate:'0 6px'},{opacity:1,translate:'0 0'}],225);
  }
  window.scrollTo({top:0,behavior:'instant'});
 }
 if(page==='services'&&(changed||category!==serviceButtons[serviceIndex]?.dataset.service))revealService(category);
 if(page==='projects')filter(category);
}
function resolveLegacy(){
 const hash=location.hash.match(/^#(top|demo|projects|project|team|services|grants)(?:\/(\w+))?$/);
 const url=new URL(location.href);
 if(hash){
  const [,section,id]=hash;
  let target=section==='top'?'/':section==='demo'?'/services/':'/'+section+'/';
  url.searchParams.delete('filter');
  if(section==='project')target=ids.includes(id)?'/projects/'+id+'/':'/projects/';
  if(section==='projects'&&id)url.searchParams.set('filter',id);
  if(section==='services'&&id&&Object.hasOwn(sitePages,'/services/'+id+'/'))target='/services/'+id+'/';
  url.pathname=mount+target;url.hash=''
 }
 url.pathname=url.pathname.replace(/index\.html$/,'');
 if(url.href!==location.href)history.replaceState(history.state,'',url)
}
function route(){
 resolveLegacy();
 const [,section,value]=routePath().split('/');
 const page=pages.has(section)?section:'top';
 if(page==='projects'&&ids.includes(value)){
  if(currentPage!=='projects')goToPage('projects');
  if(active!==value||!panel.open)openCase(value);
  syncPage();return
 }
 if(panel.open)panel.close();
 goToPage(page,page==='projects'?new URLSearchParams(location.search).get('filter'):value);
 syncPage()
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 const link=e.target.closest('.brand,.keys-back');
 if(!link)return;
 e.preventDefault();
 if(routePath()==='/'&&!location.hash)window.scrollTo(0,0);
 else navigate(mount+'/')
});
$('.skip').onclick=e=>{e.preventDefault();main.focus()};
history.scrollRestoration='manual';
addEventListener('popstate',route);
addEventListener('hashchange',()=>{if(location.hash)route()});
const holder=$('.static-art');
if(holder)$('[data-case="'+holder.dataset.art+'"]').prepend(holder.firstElementChild);
route();
document.documentElement.classList.remove('plain');
$('.plain-project')?.remove();

})();
