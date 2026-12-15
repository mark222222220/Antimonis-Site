'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), host=$('main'), sheet=$('dialog'), page=document.body.dataset.page, q=new URLSearchParams(location.search);
const paths={menu:'M3 8h18M3 16h18',search:'M17 17l5 5M19 10.8a8.2 8.2 0 1 1-16.4 0 8.2 8.2 0 1 1 16.4 0',saved:'M12 21 3.4 12C-2 5.5 6.5-.6 12 6.3 17.5-.6 26 5.5 20.6 12Z',bag:'M4 7h16l1 14H3z M8 9V6a4 4 0 0 1 8 0v3',next:'M3 12h18m-7-7 7 7-7 7',prev:'M21 12H3m7-7-7 7 7 7',close:'m5 5 14 14M19 5 5 19',filter:'M2 7h4m4 0h12M2 17h12m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',plus:'M4 12h16m-8-8v16',minus:'M4 12h16',down:'m6 9 6 6 6-6',up:'M12 21V3m-7 7 7-7 7 7'};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const rub=n=>n.toLocaleString('ru-RU')+' ₽', num=n=>('0'+n).slice(-2), by=id=>collection.find(g=>g.id===id);
const read=k=>{try{return JSON.parse(localStorage.getItem('antimonis.crimea.v1.'+k))||[]}catch{return []}};
let hearts=read('saved').filter(by), cart=read('bag').filter(x=>by(x.id)&&by(x.id).sz.includes(x.size)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=9);
const persist=()=>{try{localStorage.setItem('antimonis.crimea.v1.saved',JSON.stringify(hearts));localStorage.setItem('antimonis.crimea.v1.bag',JSON.stringify(cart))}catch{} counts()};
const btn=(type,title,extra='')=>`<button class="icon ${type}" aria-label="${title}" data-do="${type}" ${extra}>${icon(type)}</button>`;
const link=(href,title,cl='textlink')=>`<a class="${cl}" href="${href}">${title}${icon('next')}</a>`;
const nav=[['catalog','Каталог'],['lookbook','Лукбук'],['about','О магазине']].map(([id,t])=>`<a href="${id}.html" ${page===id?'aria-current="page"':''}>${t}</a>`).join('');
const current=id=>page===id?'aria-current="page"':'';
$('header').innerHTML=`<nav>${nav}</nav><div class="mobile">${btn('menu','Открыть меню')}${btn('search','Поиск')}</div>
<a class="logo" aria-label="Crimea Shop — главная" href="index.html">CRIMEA <b>SHOP</b><sup>✳</sup></a>
<div class="actions">${btn('search','Поиск')}<a href="saved.html" id="hearts" aria-label="Избранное" class="icon" ${current('saved')}>${icon('saved')}</a><a href="bag.html" id="cart" class="icon" aria-label="Корзина" ${current('bag')}>${icon('bag')}</a></div>`;
$('footer').innerHTML=`<div class="bar"><div class="links"><span class="micro">Коллекция</span>${nav}</div><div class="links"><span class="micro">Покупателям</span><a href="saved.html">Избранное</a><a href="bag.html">Корзина</a><button data-do="guide">Размерная сетка</button></div><div><div class="micro">Antimonis / Демо</div><p>Неофициальный концепт. Товары, фотографии, наличие и цены приведены для примера. Заказы и платежи не принимаются.</p></div></div><a href="index.html" class="word">CRIMEA SHOP</a><div class="bar base"><span>Симферополь · 2026</span><button data-do="credits">Фото Unsplash</button><button data-do="top" class="icon" aria-label="Наверх">${icon('up')}</button></div>`;
function counts(){
 for(let [id,n,title] of [['#hearts',hearts.length,'Избранное'],['#cart',cart.reduce((s,r)=>s+r.qty,0),'Корзина']]){
 let el=$(id);el.dataset.n=n;el.setAttribute('aria-label',title+', '+n)}
 all('[data-like]').forEach(b=>{const yes=hearts.includes(b.dataset.like);b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',(yes?'Убрать из избранного':'В избранное')+' · '+by(b.dataset.like).name)})
}
const positions={0:'50% 17%',3:'50% 59%',4:'50% 25%',5:'50% 26%',10:'50% 26%',11:'50% 30%',15:'50% 28%',16:'50% 28%'};
const pic=(i,label='',priority=false)=>`<img src="https://images.unsplash.com/photo-${shoots[i].src}?auto=format&amp;fit=crop&amp;w=${priority?1200:800}&amp;q=85" style="--pos:${positions[i]||'50% 40%'}" data-photo="${i}" alt="${label}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
document.addEventListener('error',e=>{let t=e.target;if(!t.matches?.('img[data-photo]'))return;if(!t.dataset.try){t.dataset.try='1';t.src=t.src.split('?')[0]}else{t.classList.add('missing')}},true);
const fav=(g,cl='like')=>`<button data-like="${g.id}" class="icon ${cl}" aria-label="В избранное" aria-pressed="${hearts.includes(g.id)}">${icon('saved')}</button>`;
const itemLink=g=>'item.html?id='+g.id;
const cards=gs=>`<div class="grid">${gs.map((g,i)=>`<article class="product" style="animation-delay:${(i%4)*45}ms"><a href="${itemLink(g)}"><span class="media">${pic(g.img,g.name)}${g.i<4?'<span class="tag">Новинка</span>':''}</span><div class="caption">${g.name}<span>${rub(g.price)}</span></div><small>${g.sz.join(' · ')}</small></a>${fav(g)}</article>`).join('')}</div>`;
const related=(gs,title='Вам может понравиться')=>`<section class="section wrap"><div class="bar"><h2>${title}</h2>${link('catalog.html','В каталог')}</div>${cards(gs)}</section>`;
const empty=(title,txt,act=link('catalog.html','Открыть каталог','cta'))=>`<div class="empty"><h2>${title}</h2><p class="dim">${txt}</p>${act}</div>`;
let timer;
function toast(t){let el=$('.toast');el.textContent=t;el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),2200)}
function drawer(title,body,mode=''){
 sheet.className=mode;sheet.innerHTML=`<div class="bar"><h2 id="dialogtitle">${title}</h2>${btn('close','Закрыть')}</div>${body}`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0
}
sheet.onclick=e=>{if(e.target===sheet&&e.clientX<sheet.getBoundingClientRect().left)sheet.close()};
function home(){
 host.innerHTML=`<section class="hero" aria-label="Коллекции"><div id="stage" aria-live="polite"></div><div class="heroFoot"><div class="micro">Симферополь <span> / </span> 26—27</div><div class="row"><span class="counter"></span>${btn('prev','Предыдущая коллекция')}${btn('next','Следующая коллекция')}</div></div></section>
 ${related(collection.slice(0,4),'Новинки')}
 <section class="split feature"><a class="media zoom" href="lookbook.html">${pic(8,'Перейти к лукбуку')}</a><div class="copy"><span class="micro">Лукбук / 01—03</span><div><h2>Off Duty</h2><p>Три образа на день в городе. От утреннего кофе до позднего ужина.</p></div>${link('lookbook.html','Открыть лукбук','cta white')}</div></section>
 <section class="section wrap cats"><div class="bar"><h2>Вся коллекция</h2></div>${groups.slice(1).map((g,i)=>`<a class="bar" href="catalog.html?cat=${i+1}"><span class="micro">0${i+1}</span>${g}${icon('next')}</a>`).join('')}</section>`;
 let s=0;const change=d=>{s=(s+d+edits.length)%edits.length;const e=edits[s];$('#stage').innerHTML=`<div class="heroArt"><div class="media">${pic(e.a,'',true)}</div><div class="media">${pic(e.b,'',true)}</div></div><div class="heroCopy"><span class="micro">${e.sub} · 2026</span><h1>${e.big}<em>${e.em}</em></h1>${link(e.link,e.cta,'cta white')}</div>`;$('.counter').innerHTML=`${num(s+1)} <i style="--progress:${(s+1)/edits.length*100}%"></i> 03`};
 change(0);$('.next').onclick=()=>change(1);$('.prev').onclick=()=>change(-1);
 let start;$('.hero').addEventListener('touchstart',e=>{start=e.changedTouches[0]},{passive:true});$('.hero').addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(t.clientY-start.clientY)<42)change(dx<0?1:-1)},{passive:true});
}
function catalog(){
 let cat=groups[+q.get('cat')]?+q.get('cat'):0,size=sizes.includes(q.get('size'))?q.get('size'):'',sort=['up','down'].includes(q.get('sort'))?q.get('sort'):'',term=(q.get('search')||'').slice(0,50);
 host.innerHTML=`<div class="wrap"><div class="pageTitle"><h1>Каталог</h1><span class="dim" id="total"></span></div><div class="bar tools"><div class="row tabs">${groups.map((t,i)=>`<button data-cat="${i}">${t}</button>`).join('')}</div><div class="row"><button class="row" data-do="filters">${icon('filter')} <span id="ftext">Размер</span></button><label class="row sort"><select aria-label="Сортировка"><option value="">По новизне</option><option value="up">Сначала дешевле</option><option value="down">Сначала дороже</option></select>${icon('down')}</label></div></div><div id="term"></div><div id="results"></div></div>`;
 $('.sort select').value=sort;
 function draw(){
 let list=collection.filter(g=>(!cat||cat===g.cat)&&(!size||g.sz.includes(size))&&matches(g,term));
 if(sort)list.sort((a,b)=>(sort==='up'?1:-1)*(a.price-b.price));
 let query=new URLSearchParams();if(cat)query.set('cat',cat);if(size)query.set('size',size);if(sort)query.set('sort',sort);if(term)query.set('search',term);
 history.replaceState(null,'',location.pathname+(query.size?'?'+query:''));
 $('#total').textContent=' / '+num(list.length);$('#ftext').textContent=size?'Размер · '+size:'Размер';
 all('[data-cat]').forEach(t=>t.setAttribute('aria-pressed',cat===+t.dataset.cat));
 $('#term').innerHTML=term?`<button class="row"> <span></span>${icon('close')}</button>`:'';
 if(term){$('#term span').textContent='Поиск «'+term+'»';$('#term button').onclick=()=>{term='';draw()}}
 $('#results').innerHTML=list.length?cards(list):empty('Таких вещей пока нет','Попробуйте другую категорию или размер.','<a class="cta" href="catalog.html">Сбросить фильтры</a>');counts();
 }
 $('.sort select').onchange=e=>{sort=e.target.value;draw()};all('[data-cat]').forEach(b=>b.onclick=()=>{cat=+b.dataset.cat;draw()});
 $('[data-do="filters"]').onclick=()=>{drawer('Размер',`<p>Показать вещи в вашем размере</p><div class="sizes">${sizes.map(s=>`<button aria-pressed="${s===size}" data-pick="${s}">${s}</button>`).join('')}</div><button class="under" data-pick="">Все размеры</button>`);all('[data-pick]').forEach(t=>t.onclick=()=>{size=t.dataset.pick;draw();sheet.close()})};draw()
}
const searchTags=['пальто оверсайз','жакеты блейзер пиджак пиджаки','джинсовки джинсовая куртки деним','чёрное чёрные платья длинное макси','водолазки гольф чёрная','куртки чёрная кожаная кожа','джинсы деним','свитеры светлый белый джемпер','пиджак пиджаки жакеты чёрный блейзер','чёрное чёрные вечернее вечерние платья','пальто длинное','джинсы деним'];
const normalize=str=>str.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9 ]/gi,' ').trim();
function matches(g,v){
 const description=normalize([g.name,groups[g.cat],g.cut,searchTags[g.i],g.cat===1||g.cat===3?'зима зимняя зимнее':'',...g.sz].join(' ')).split(/\s+/);
 return normalize(v).split(/\s+/).every(w=>description.some(token=>token.startsWith(w)))
}
function lookbook(){
 host.innerHTML=`<div class="wrap"><div class="pageTitle bar"><h1>Off <em>Duty</em></h1><span class="micro">Лукбук / Зима 26—27</span></div></div>${edits.map((l,i)=>`<section class="split story" id="look${i}"><div class="media">${pic([3,12,16][i],l.title,i===0)}</div><div class="storyInfo"><span class="micro">Образ 0${i+1} / 03</span><h2>${l.title}</h2><p>${l.txt}</p><div class="together">${l.list.map(j=>mini(collection[j])).join('')}</div></div></section>`).join('')}`
}
function mini(g){return `<a class="row mini" href="${itemLink(g)}"><span class="media">${pic(g.img)}</span><span>${g.name}<small>${rub(g.price)}</small></span>${icon('next')}</a>`}
function about(){
 host.innerHTML=`<section class="split about"><div class="aboutText"><p class="micro">Симферополь / Крым</p><h1>Crimea <em>Shop</em></h1><p>Гардероб для города у моря и поездок за его пределы. В центре нашей подборки — пальто с широким плечом, мягкий трикотаж и деним.</p><p>Соберите свой образ в избранном или начните с трёх сочетаний в лукбуке.</p>${link('lookbook.html','Посмотреть образы','cta')}</div><div class="media">${pic(6,'Пальто из зимней коллекции',true)}</div></section>
 <section class="section wrap faq"><h2>О покупках</h2><div>${detail('Как подобрать размер?','В карточке вещи нажмите «Размерная сетка» и сравните свои мерки с таблицей. Выбирайте размер из доступных для этой модели.')}${detail('Где найти отложенные вещи?','Нажмите на сердце в меню. Отложенные вещи сохраняются в этом браузере.')}${detail('Можно ли оформить заказ?','Это неофициальная демонстрация Antimonis. В корзине можно посмотреть состав и сумму заказа. Никакие данные в магазин не передаются.')} </div></section>`
}
function detail(name,text){return `<details><summary class="bar">${name}${icon('plus')}</summary><p>${text}</p></details>`}
function saved(){host.innerHTML=`<div class="wrap"><div class="pageTitle"><h1>Избранное</h1><span class="dim">/ ${num(hearts.length)}</span></div>${hearts.length?cards(hearts.map(by)):empty('Здесь будут ваши находки','Нажмите на сердце рядом с понравившейся вещью.')}</div>`}

function item(){
 const g=by(q.get('id'))||collection[0];document.title=g.name+' — CRIMEA SHOP · демо';
 host.innerHTML=`<div class="wrap"><div class="crumb"><a href="catalog.html">Каталог</a> / <a href="catalog.html?cat=${g.cat}">${groups[g.cat]}</a> / ${g.name}</div>
 <section class="detail"><button class="media zoom" data-do="zoom" aria-label="Увеличить фотографию">${pic(g.img,g.name,true)}<span class="round icon">${icon('plus')}</span></button>
 <div class="spec"><div class="micro dim">CS — 26 / ${num(g.i+1)}</div><h1>${g.name}</h1><div class="price">${rub(g.price)}</div>
 <p>${g.desc}</p><div class="bar"><span>Размер</span><button class="under" data-do="guide">Размерная сетка</button></div>
 <div class="sizes">${sizes.map(s=>`<button data-size="${s}" aria-pressed="false" ${g.sz.includes(s)?'':'disabled'}>${s}</button>`).join('')}</div>
 <div id="error" role="status"></div>
 <div class="row buy"><button class="cta" id="add">В корзину ${icon('plus')}</button>${fav(g,'saveBtn')}</div>
 <small class="dim">Демонстрационная модель и цена. Реальные заказы отключены.</small>
 ${detail('Крой и посадка',g.cut+'. Доступные размеры в подборке — '+g.sz.join(', ')+'.')}${detail('Уход','Сверяйтесь с обозначениями на вшивной этикетке вещи. Для сохранения формы храните верхнюю одежду на широких плечиках, а трикотаж — в сложенном виде.')}</div></section></div>
 ${related(collection.filter(a=>a!==g).sort((a,b)=>(b.cat===g.cat)-(a.cat===g.cat)).slice(0,4))}`;
 let size='';
 all('[data-size]').forEach(b=>b.onclick=()=>{size=b.dataset.size;all('[data-size]').forEach(el=>el.setAttribute('aria-pressed',el===b));$('#error').textContent=''});
 $('#add').onclick=()=>{
 if(!size){$('#error').textContent='Выберите размер, чтобы добавить вещь.';return}
 let row=cart.find(l=>l.id===g.id&&l.size===size);
 if(!row)cart.push({id:g.id,size,qty:1});else if(row.qty<9)row.qty++;else{toast('До 9 штук одного размера');return}
 persist();
 drawer('В корзине',`${mini(g)}<p>Размер ${size} · В корзине ${$('#cart').dataset.n} шт.</p>${link('bag.html','Перейти в корзину','cta')}<button class="under" data-do="close">Продолжить покупки</button>`)
 };
 $('[data-do="zoom"]').onclick=()=>drawer(g.name,`<div class="bigPic">${pic(g.img,g.name,true)}</div>`,'photoView')
}
const total=()=>cart.reduce((s,r)=>s+by(r.id).price*r.qty,0);
function bag(){
 host.innerHTML=`<div class="wrap"><div class="pageTitle"><h1>Корзина</h1><span class="dim">/ ${num(cart.reduce((s,r)=>s+r.qty,0))}</span></div>${!cart.length?empty('В корзине пока пусто','Здесь появятся модели, для которых вы выбрали размер.'):`<div class="bagLayout"><div>${cart.map(({id,size,qty},i)=>{
 const g=by(id);return `<div class="bagRow"><a class="media" href="${itemLink(g)}">${pic(g.img,g.name)}</a>
 <div class="bagContent"><div class="bar"><a href="${itemLink(g)}">${g.name}</a><span>${rub(g.price*qty)}</span></div><p class="dim">Размер ${size}</p><div class="bar"><div class="step">${btn('minus','Уменьшить','data-index="'+i+'" '+(qty===1?'disabled':''))}${qty}${btn('plus','Увеличить','data-index="'+i+'" '+(qty===9?'disabled':''))}</div><button data-index="${i}" data-do="del" class="under dim">Удалить</button></div></div></div>`}).join('')}</div>
 <aside><div class="bar">Итого <span>${rub(total())}</span></div><p>Демо-режим. Вы можете проверить свой выбор без оплаты и отправки заказа.</p><button class="cta" data-do="review">Проверить заказ ${icon('next')}</button><a href="catalog.html" class="under">Продолжить покупки</a></aside></div>`}</div>`;
}
function search(){
 drawer('Поиск','<input type="search" maxlength="50" aria-label="Поиск по каталогу" placeholder="Пальто, жакет, деним…"><div id="hits"></div>');
 let input=$('dialog input');input.focus();input.oninput=()=>{let hits=collection.filter(g=>matches(g,input.value));$('#hits').innerHTML=hits.length?hits.slice(0,4).map(mini).join('')+link('catalog.html?search='+encodeURIComponent(input.value.trim()),'Все результаты ('+hits.length+')','cta'):'<p>Ничего не нашли. Попробуйте «пальто».</p>'};input.oninput();input.onkeydown=e=>{if(e.key==='Enter')location.href='catalog.html?search='+encodeURIComponent(input.value.trim())}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do],[data-like]');if(!b)return;
 if(b.dataset.like){
 const id=b.dataset.like,was=hearts.includes(id);hearts=was?hearts.filter(v=>v!==id):[id,...hearts];
 persist();if(page==='saved')saved();counts();toast(was?'Удалено из избранного':'В избранном');return
 }
 const i=+b.dataset.index;
 switch(b.dataset.do){
 case 'top':window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});break;
 case 'menu':drawer('Меню',`<div class="menuList">${nav}<a href="saved.html">Избранное</a><a href="bag.html">Корзина</a></div>`);break;
 case 'search':search();break;
 case 'close':sheet.close();break;
 case 'guide':drawer('Размерная сетка',`<p>Примерные мерки в сантиметрах</p><table><thead><tr><th>Размер</th><th>Грудь</th><th>Талия</th><th>Бёдра</th></tr></thead><tbody>${sizes.map((s,i)=>`<tr><td>${s}</td><td>${80+i*4}</td><td>${62+i*4}</td><td>${88+i*4}</td></tr>`).join('')}</tbody></table>`);break;
 case 'credits':drawer('Фотографии',`<p>Иллюстрации из Unsplash использованы для демонстрации стиля. Это не фотографии реального ассортимента.</p><div class="links">${[...new Set([...collection.map(g=>g.img),8,6])].map(n=>`<a class="under" href="${shoots[n].link}" target="_blank" rel="noopener noreferrer">${shoots[n].name} ↗</a>`).join('')}</div>`);break;
 case 'plus':case 'minus':case 'del':
 if(b.dataset.do==='del')cart.splice(i,1);else cart[i].qty+=b.dataset.do==='plus'?1:-1;
 persist();bag();break;
 case 'review':
 drawer('Ваш выбор',cart.map(r=>`<div class="bar bill">${by(r.id).name} · ${r.size} × ${r.qty}<span>${rub(by(r.id).price*r.qty)}</span></div>`).join('')+`<div class="bar price">Итого <span>${rub(total())}</span></div><p>Это демонстрация. Магазин не получит ваш заказ, деньги не спишутся.</p><button data-do="finish" class="cta">Завершить пример ${icon('next')}</button>`);break;
 case 'finish':drawer('Готово','<p>Демонстрация завершена. Заказ не отправлен. Ваши вещи остались в корзине.</p>'+link('catalog.html','Вернуться в каталог','cta'));break;
 }
});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
({index:home,catalog,lookbook,about,saved,bag,item})[page]();counts();
