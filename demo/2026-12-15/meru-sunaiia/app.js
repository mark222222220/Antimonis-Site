'use strict';
const photos = ["1636704593233-0b40bfa91010","1583002084130-39730178e1ad","1700628726564-551beba07e55","1747817330507-3d008dc5b324","1687275152975-52df19f931d0","1700561791890-a15d45b9c79d","1642524293426-717bd2c1d111","1670387740115-a3e5db14c9cb","1700628726627-840e2f8550a8","1617184431689-b40fa57859f7","1611376719166-e30d8b83b936","1662695089827-a92c528df991","1594925914925-26bf292a2aa9","1551701169-d486aaa82d12","1618333453253-6df14fbb4a1f","1642229105108-8263fbb298a7"];
const shops=['Ялта','Севастополь'];
const adrs=['Морская, 3','Большая Морская, 10'];
const brands=['MERU','SUNAIIA'];
const goods=[
  ['sol','Джемпер «Соль»',0,0,'Молочный','Трикотаж',8700,['XS','S','M','L'],[0,1],'Рельефная вязка, воздушный объём и свободная линия плеча. Носите с широкими брюками, оставив рукава чуть длиннее запястья.'],
  ['duna','Пальто «Дюна»',1,1,'Песочный','Пальто',24900,['S','M','L'],[0],'Тёплый оттенок песка, мягкий воротник и двубортный крой. Пальто свободно садится поверх объёмного трикотажа.'],
  ['tush','Жакет «Тушь»',1,5,'Чёрный','Жакеты',13600,['XS','S','M'],[0,1],'Чёткая линия лацкана обрамляет глубокий вырез. Сочетайте с тонкой светлой майкой или застегните поверх рубашки.'],
  ['mel','Свитер «Мел»',0,4,'Сливочный','Трикотаж',9900,['S','M','L'],[1],'Высокий воротник и мягкие складки у талии. Подверните край рукава, чтобы приоткрыть запястье.'],
  ['briz','Жакет «Бриз»',0,3,'Лён','Жакеты',14900,['XS','S','M','L'],[0,1],'Прямой удлинённый жакет с лёгким объёмом в плечах. Подходит для многослойных образов и хорошо смотрится нараспашку.'],
  ['oblako','Пальто «Облако»',1,6,'Графит','Пальто',26000,['S','M','L','XL'],[1],'Длинное пальто с прямыми полами. Графитовый оттенок собирает образ, а свободный крой оставляет место для свитера.']
].map(([id,name,brand,photo,color,kind,price,sizes,at,text])=>({id,name,brand,photo,color,kind,price,sizes,at,text}));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const page=document.body.dataset.page, qs=new URLSearchParams(location.search), main=$('main'), tray=$('dialog');
const get=id=>goods.find(p=>p.id===id), money=n=>n.toLocaleString('ru-RU')+' ₽', two=n=>String(n).padStart(2,'0');
const load=(key,d)=>{try{return JSON.parse(sessionStorage.getItem('meru.'+key))??d}catch{return d}};
const save=(key,x)=>{try{sessionStorage.setItem('meru.'+key,JSON.stringify(x))}catch{}};
let city=load('city',-1), likes=load('likes',[]), bag=load('bag',[]);
if(![-1,0,1].includes(city))city=-1;
likes=Array.isArray(likes)?likes.filter(get):[];
bag=Array.isArray(bag)?bag.filter(b=>b&&get(b.id)?.sizes.includes(b.size)&&get(b.id).at.includes(b.city)):[];
const url=(n,w=1280)=>'https://images.unsplash.com/photo-'+photos[n]+'?auto=format&fit=crop&w='+w+'&q=85';
const img=(n,alt='',high=false)=>'<img src="'+url(n)+'" alt="'+alt+'" '+(high?'fetchpriority="high"':'loading="lazy"')+' decoding="async" class="photo p'+n+'">';
const vectors={
  bag:'<path d="M4 7h16l1 14H3L4 7Zm4 1V6a4 4 0 1 1 8 0v2"/>',
  heart:'<path class="heart" d="M12 21 3.9 13C-2 6.2 6.2.3 11 5.1l1 1 1-1C17.8.3 26 6.2 20.1 13L12 21Z"/>',
  next:'<path d="M2 12h20m-7-7 7 7-7 7"/>',
  prev:'<path d="M22 12H2m7 7-7-7 7-7"/>',
  go:'<path d="M4 20 19 5M5 5h14v14"/>',
  close:'<path d="m4 4 16 16M4 20 20 4"/>',
  menu:'<path d="M1 8h22M1 15h17"/>',
  check:'<path d="m3 12 6 6L21 5"/>'
};
const icon=name=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.35" fill="none">'+vectors[name]+'</svg>';
const rising='<svg class="rise" aria-hidden="true" viewBox="0 0 106 60" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M30 48a23 23 0 0 1 46 0M1 48h104M14 53h78M33 58h40"/>'+Array.from({length:17},(_,i)=>'<path d="M53 '+(i%2?11:2)+'V21" transform="rotate('+((i-8)*10)+' 53 48)"/>').join('')+'</svg>';
const logo='<a class="logo" href="index.html">MERU <i>&amp;</i> SUNAIIA</a>';
const nav=['collection','journal','boutiques'].map((k,i)=>'<a href="'+k+'.html" '+(page===k?'aria-current="page"':'')+'>'+['Коллекция','Журнал','Бутики'][i]+'</a>').join('');
const drawerBtn=(view,label,iconName)=>'<button class="control" data-drawer="'+view+'" aria-label="'+label+'">'+icon(iconName)+'<b data-count="'+view+'"></b></button>';
$('header').innerHTML='<button class="burger control" aria-label="Открыть меню" data-drawer="menu">'+icon('menu')+'</button><nav>'+nav+'</nav>'+logo+'<div class="tools">'+drawerBtn('likes','Избранное','heart')+drawerBtn('bag','Примерочная','bag')+'</div>';
$('footer').innerHTML='<div>'+logo+'<p>Бутик крымских дизайнеров<br>Ялта и Севастополь</p></div><nav>'+nav+'</nav><div class="credit"><strong>Демо • неофициальный концепт</strong><p><button class="underline" data-drawer="authors">Фото Unsplash</button>, модели, цены и наличие приведены для примера.<br>Запись и покупки недоступны.</p><small>Дизайн сайта · Antimonis</small></div>';
function counts(){
  for(const [k,n] of [['likes',likes.length],['bag',bag.length]]){
    const b=$('[data-count="'+k+'"]');b.hidden=!n;b.textContent=n;
  }
  $$('[data-heart]').forEach(b=>{
    const yes=likes.includes(b.dataset.heart);
    b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',yes?'Удалить из избранного':'В избранное');
  });
}
let timer;
function toast(msg){const t=$('.toast');t.textContent=msg;t.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('on'),2100)}
const link=(href,label,cl='line')=>'<a class="'+cl+'" href="'+href+'">'+label+icon('next')+'</a>';
const to=p=>'product.html?id='+p.id;
const like=p=>'<button class="like control" data-heart="'+p.id+'" aria-label="В избранное">'+icon('heart')+'</button>';
const card=p=>'<article class="card"><a href="'+to(p)+'"><div class="picture">'+img(p.photo,p.name)+'</div><div class="info"><small>'+brands[p.brand]+'<span> / </span>'+p.color+'</small><h3>'+p.name+'</h3><span>'+money(p.price)+'</span></div></a>'+like(p)+'</article>';
const row=(list,extra='')=>'<div class="grid '+extra+'">'+list.map(card).join('')+'</div>';
const feature=(title,href,cta)=>'<div class="feature"><h2>'+title+'</h2>'+link(href,cta)+'</div>';

function home(){
  main.innerHTML=`<section class="hero">
  <div class="heroShot">${img(0,'Девушка в светлом джемпере у моря',true)}
    <a class="caption" href="${to(goods[0])}"><span>MERU &nbsp; / &nbsp; Джемпер «Соль»</span>${icon('go')}</a>
  </div>
  <div class="intro">
    <div class="introCopy">${rising}<div class="kicker">Крым &nbsp; · &nbsp; Зима 26/27</div>
    <h1>Линия<br><i>берега</i></h1>
    ${link('collection.html','Смотреть коллекцию','primary')}</div>
    <div class="arrows"><button data-dir="-1" aria-label="Предыдущий образ">${icon('prev')}</button><span id="slideNo">01</span><span class="track"><i></i></span>03<button data-dir="1" aria-label="Следующий образ">${icon('next')}</button></div>
  </div></section>
  <section class="pad">${feature('Выбор бутика','collection.html','Все модели')}${row(goods.slice(0,3),'short')}</section>
  <section class="story"><div class="land">${img(12,'Скалы у моря')}</div><div><small>Журнал &nbsp; / &nbsp; выпуск 01</small><h2>По пути<br><i>к морю</i></h2>${link('journal.html','Читать историю')}</div></section>
  <section class="invitation">${rising}<h2>Ялта <i>и</i> Севастополь</h2><p>Соберите образы для примерки в одном из двух бутиков.</p>${link('boutiques.html','Выбрать бутик')}</section>`;
  let slide=0;
  function change(n){
    slide=(slide+n+3)%3;
    const p=goods[[0,1,4][slide]];
    $('.heroShot').innerHTML=img(p.photo,p.name,true)+'<a class="caption" href="'+to(p)+'"><span>'+brands[p.brand]+' &nbsp; / &nbsp; '+p.name+'</span>'+icon('go')+'</a>';
    $('#slideNo').textContent=two(slide+1);$('.track i').style.transform='translateX('+slide*100+'%)';
  }
  $$('[data-dir]').forEach(b=>b.onclick=()=>change(Number(b.dataset.dir)));
  let x=0,y=0;
  $('.hero').addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  $('.hero').addEventListener('touchend',e=>{const t=e.changedTouches[0],d=t.clientX-x;if(Math.abs(d)>60&&Math.abs(d)>Math.abs(t.clientY-y))change(d<0?1:-1)},{passive:true});
}
function catalog(){
  let b=Number(qs.get('brand')??-1),kind='Все модели';
  const c=Number(qs.get('city')??city);
  if([-1,0,1].includes(c))city=c;
  if(![-1,0,1].includes(b))b=-1;
  main.innerHTML=`<section class="pad catalog"><div class="pageTitle"><small>Крым &nbsp; / &nbsp; Зима 26–27</small><h1>Коллекция<sup></sup></h1></div>
  <div class="filters"><div>${['Все модели','Трикотаж','Пальто','Жакеты'].map(k=>'<button data-kind="'+k+'">'+k+'</button>').join('')}</div>
  <div><select id="brand" aria-label="Бренд"><option value="-1">Оба бренда</option><option value="0">MERU</option><option value="1">SUNAIIA</option></select><select id="city" aria-label="Бутик"><option value="-1">Оба города</option><option value="0">Ялта</option><option value="1">Севастополь</option></select></div></div>
  <div id="results"></div><div class="endnote">Модели, цены и наличие показаны для примера.</div></section>`;
  function render(){
    const list=goods.filter(p=>(b<0||p.brand===b)&&(city<0||p.at.includes(city))&&(kind==='Все модели'||p.kind===kind));
    $('sup').textContent=two(list.length);
    $('#brand').value=b;$('#city').value=city;
    $$('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.kind===kind));
    $('#results').innerHTML=list.length?row(list):'<div class="empty"><h3>Уточните выбор</h3><p>Моделей с такими параметрами нет.</p><button class="line" id="clear">Сбросить фильтры</button></div>';
    if($('#clear'))$('#clear').onclick=()=>{b=-1;city=-1;save('city',city);kind='Все модели';render()};
    counts();
  }
  $$('[data-kind]').forEach(el=>el.onclick=()=>{kind=el.dataset.kind;render()});
  $('#brand').onchange=e=>{b=+e.target.value;render()};
  $('#city').onchange=e=>{city=+e.target.value;save('city',city);render()};
  render();
}
function product(){
  const p=get(qs.get('id'))||goods[0];
  let size=null,store=p.at.includes(city)?city:p.at[0];
  document.title=p.name+' · '+brands[p.brand]+' · Демо';
  main.innerHTML=`<section class="pad pd">
  <a class="back" href="collection.html">${icon('prev')} К коллекции</a>
  <div class="detail"><button class="zoom" aria-label="Увеличить фото" aria-pressed="false">${img(p.photo,p.name,true)}<span>+</span></button>
  <div class="desc"><div><small>${brands[p.brand]} &nbsp; / &nbsp; ${p.kind}</small>
  <h1>${p.name}</h1><strong>${money(p.price)}</strong><p>${p.text}</p>
  <label>Оттенок &nbsp; · &nbsp; ${p.color}</label>
  <div class="sizing"><span>Размер</span><button class="underline" data-drawer="size">Таблица размеров</button></div>
  <div class="choices">${p.sizes.map(s=>'<button data-size="'+s+'" aria-pressed="false">'+s+'</button>').join('')}</div>
  <label>Бутик для примерки</label>
  <div class="choices">${shops.map((s,i)=>'<button data-at="'+i+'" aria-pressed="'+(i===store)+'" '+(p.at.includes(i)?'':'disabled')+'>'+s+'</button>').join('')}</div>
  <div id="hint" role="alert"></div>
  <div class="action"><button id="add" class="primary">В примерочную ${icon('next')}</button>${like(p)}</div>
  <p class="note">Демонстрационная модель. Размеры, цена и наличие указаны для примера.</p></div></div></div>
  ${feature('Смотрите также','collection.html','Вся коллекция')}${row(goods.filter(g=>g!==p).slice(0,3),'short')}</section>`;
  $('.zoom').onclick=e=>{const b=e.currentTarget,yes=b.classList.toggle('in');b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',yes?'Уменьшить фото':'Увеличить фото');b.querySelector('span').textContent=yes?'−':'+'};
  $$('[data-size]').forEach(btn=>btn.onclick=()=>{size=btn.dataset.size;$$('[data-size]').forEach(el=>el.setAttribute('aria-pressed',el===btn));$('#hint').textContent=''});
  $$('[data-at]').forEach(btn=>btn.onclick=()=>{store=+btn.dataset.at;$$('[data-at]').forEach(el=>el.setAttribute('aria-pressed',el===btn))});
  $('#add').onclick=()=>{
    if(!size){$('#hint').textContent='Выберите размер';$('[data-size]').focus();return}
    if(!bag.some(i=>i.id===p.id&&i.size===size&&i.city===store))bag.push({id:p.id,size,city:store});
    save('bag',bag);counts();drawer('bag');
  };
}
function journal(){
  main.innerHTML=`<section class="spread"><div class="backdrop">${img(12,'Свет на морских скалах',true)}</div><small>Журнал &nbsp; / &nbsp; Выпуск 01</small><h1>По пути<br><i>к морю</i></h1><a href="#chapter">Начать чтение ${icon('next')}</a></section>
  <section class="chapter" id="chapter"><div><small>01 &nbsp; / &nbsp; Утро</small><h2>Соль<br><i>на коже</i></h2><p>В семь утра на набережной пусто. Море ещё серебряное, а на подоконниках уже свет. Мягкий джемпер почти сливается с пеной у кромки воды.</p>${link(to(goods[0]),'Джемпер «Соль»')}</div><a class="picture" href="${to(goods[0])}">${img(0,goods[0].name)}</a></section>
  <section class="interlude">${img(13,'Морская пена на камнях')}</section>
  <section class="chapter reverse"><div><small>02 &nbsp; / &nbsp; Сумерки</small><h2>Цвет<br><i>песка</i></h2><p>К вечеру камни становятся медовыми. Ветер с воды подхватывает полы пальто. На секунду тёплая ткань и берег оказываются одного цвета.</p>${link(to(goods[1]),'Пальто «Дюна»')}</div><a class="picture" href="${to(goods[1])}">${img(1,goods[1].name)}</a></section>
  <div class="invitation">${link('collection.html','Перейти к коллекции','primary')}</div>`;
}
function boutiques(){
  main.innerHTML=`<section class="pad"><div class="pageTitle">${rising}<h1>Два бутика</h1><p>Коллекции MERU и SUNAIIA на крымском побережье</p></div><div class="shops">
  ${shops.map((cityName,i)=>'<article><div class="view">'+img(i?13:12,'Побережье',true)+'<div><small>0'+(i+1)+' &nbsp; / &nbsp; Крым</small><h2>'+cityName+'</h2></div></div><div class="where"><div>'+adrs[i]+'</div>'+link('collection.html?city='+i,'Коллекция бутика')+'</div></article>').join('')}</div></section>
  <div class="invitation"><h2>Примерочная</h2><p>Укажите размер и город в карточке модели.<br>Здесь можно посмотреть свой выбор для каждого бутика.</p><button class="primary" data-drawer="bag">Мои образы ${icon('bag')}</button></div>`;
}

const upcoming=Array.from({length:6},(_,i)=>{const date=new Date();date.setDate(date.getDate()+i+1);return date.toLocaleDateString('ru-RU',{day:'numeric',month:'long',weekday:'short'})});
const hours=['11:00','12:30','14:00','15:30','17:00','18:00'];
const timeChoices=shops.map(()=>[0,0]);
function drawer(mode){
  const title={menu:'Меню',bag:'Примерочная',likes:'Избранное',size:'Размеры',done:'Ваш выбор',visit:'Время примерки',authors:'Фотографии'}[mode];
  const entry=(p,idx,txt='')=>'<div class="entry"><a href="'+to(p)+'">'+img(p.photo,p.name)+'<div><small>'+brands[p.brand]+'</small><h3>'+p.name+'</h3>'+txt+'<p>'+money(p.price)+'</p></div></a><button class="control" data-remove="'+idx+'" aria-label="Удалить">'+icon('close')+'</button></div>';
  let html='';
  const empty=text=>'<div class="empty">'+rising+'<h3>Здесь пока пусто</h3><p>'+text+'</p>'+link('collection.html','В коллекцию')+'</div>';
  if(mode==='menu')html='<nav><a href="index.html">Главная</a>'+nav+'</nav><button class="line" data-drawer="likes">Избранное '+icon('heart')+'</button><button class="line" data-drawer="bag">Примерочная '+icon('bag')+'</button>';
  if(mode==='likes')html=likes.length?likes.map((id,i)=>entry(get(id),i)).join(''):empty('Нажмите на сердце у понравившейся модели.');
  if(mode==='bag')html=bag.length?shops.map((s,c)=>bag.some(b=>b.city===c)?'<h4>'+s+' · '+adrs[c]+'</h4>'+bag.map((b,i)=>b.city===c?entry(get(b.id),i,'Размер '+b.size):'').join(''):'').join('')+'<div class="sum">Стоимость вещей <strong>'+money(bag.reduce((s,b)=>s+get(b.id).price,0))+'</strong></div><button class="primary full" data-drawer="visit">Выбрать время '+icon('next')+'</button><p class="note">Это пример записи. Никакие данные не отправятся.</p>':empty('Откройте понравившуюся модель и выберите размер.');
  if(mode==='visit'||mode==='done'){
    const choose=mode==='visit';
    const field=(c,idx,options)=>'<label>'+(idx?'Время':'Дата')+'<select data-slot="'+c+','+idx+'">'+options.map((n,i)=>'<option value="'+i+'" '+(i===timeChoices[c][idx]?'selected':'')+'>'+n+'</option>').join('')+'</select></label>';
    html=shops.map((town,c)=>{
      const items=bag.filter(x=>x.city===c);
      if(!items.length)return '';
      return '<div class="visit"><h4>'+town+' · '+adrs[c]+'</h4><p>'+items.map(b=>get(b.id).name+' ('+b.size+')').join(', ')+'</p>'+(choose?'<div class="slots">'+field(c,0,upcoming)+field(c,1,hours)+'</div>':'<strong>'+upcoming[timeChoices[c][0]]+' · '+hours[timeChoices[c][1]]+'</strong>')+'</div>';
    }).join('')+(choose?'<p class="note">Время показано для примера. Запрос в бутик не отправляется.</p><button class="primary full" data-drawer="done">Посмотреть запись · демо '+icon('next')+'</button>':'<p class="note">Демонстрация завершена. Реальная запись не создана, ваш выбор остался в этой вкладке.</p><button class="line" data-drawer="visit">Изменить время</button>')+'<p><button class="line" data-drawer="bag">К списку вещей</button></p>';
  }
  if(mode==='authors')html='<p>Фотографии для концепта · Unsplash</p><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/TS_4ykU_Gqk">Nataliya Melnychuk ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/krl--QN7TDM">Marcos Paulo Prado ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/ipwSbsAjzLo">Alina Matveycheva ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/K82RyBADDbA">Ihor Rapita ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/zb4Q-FMhBCo">Bave Pictures ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/4alaUFVeWhg">Celeste Mc ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/kyjvkC4WmOo">Volha Hrysheuskaya ↗</a><a class="photographer" rel="noreferrer" target="_blank" href="https://unsplash.com/photos/-sqhG4nGsHw">Andreas Haimerl ↗</a>';
  if(mode==='size')html='<table><tr><th>Размер</th><th>Грудь</th><th>Талия</th><th>Бёдра</th></tr>'+['XS','S','M','L','XL'].map((x,i)=>'<tr><th>'+x+'</th><td>'+(80+4*i)+'</td><td>'+(62+4*i)+'</td><td>'+(88+4*i)+'</td></tr>').join('')+'</table><p>Примерные мерки в сантиметрах для демонстрации.</p>';
  tray.innerHTML='<div class="drawerTop"><h2 id="drawerTitle">'+title+'</h2><button aria-label="Закрыть" class="control" id="close">'+icon('close')+'</button></div>'+html;
  $$('[data-slot]').forEach(el=>el.onchange=()=>{const [c,i]=el.dataset.slot.split(',');timeChoices[c][i]=Number(el.value)});
  tray.dataset.mode=mode;
  if(!tray.open)tray.showModal();tray.scrollTop=0;
  $('#close').onclick=()=>tray.close();
  $$('[data-remove]').forEach(btn=>btn.onclick=()=>{
    const arr=mode==='likes'?likes:bag;
    arr.splice(+btn.dataset.remove,1);save(mode,arr);counts();drawer(mode);
  });
}
tray.onclick=e=>{if(e.target===tray&&e.clientX<tray.getBoundingClientRect().left)tray.close()};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-drawer],[data-heart]');if(!b)return;
  if(b.dataset.drawer)drawer(b.dataset.drawer);
  else{
    const id=b.dataset.heart,remove=likes.includes(id);
    likes=remove?likes.filter(x=>x!==id):likes.concat(id);save('likes',likes);counts();
    toast(remove?'Удалено из избранного':'Добавлено в избранное');
  }
});
document.addEventListener('error',e=>{
 const im=e.target;
 if(im.tagName!=='IMG'||!im.classList.contains('photo'))return;
 if(!im.dataset.retry){im.dataset.retry='1';im.src=im.src.split('?')[0];return}
 if(im.dataset.retry==='1'){
   im.dataset.retry='2';
   const n=Number(im.classList[1].slice(1));
   im.src=['https://images.pexels.com/photos/',[6311392,5705490,1755428,769749,6311391,1181690,2887766,5705490,1755428,1755428,6311391,6311392,189349,1001682,5705490,1181690][n]].join('')+'/pexels-photo-'+[6311392,5705490,1755428,769749,6311391,1181690,2887766,5705490,1755428,1755428,6311391,6311392,189349,1001682,5705490,1181690][n]+'.jpeg?auto=compress&cs=tinysrgb&w=1200';return
 }
 im.style.visibility='hidden';
},true);
({index:home,collection:catalog,journal,boutiques,product})[page]();counts();
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

