/* PawMart — demo store. All data fictional. Swap `art` for an `img` URL to use real photos. */
const P=[
{id:1,name:'Hearty Chicken Dog Kibble 12lb',cat:'Food & Treats',price:34.99,r:4.8,n:312,art:'bag',c:'#c8742b',feat:1,d:'Complete nutrition with real chicken, brown rice and pumpkin for sensitive tummies.'},
{id:2,name:'Salmon Crunch Cat Treats',cat:'Food & Treats',price:6.99,r:4.9,n:458,art:'fish',c:'#e07a5f',feat:1,d:'Crunchy outside, soft inside. Wild salmon cat treats with no artificial colours.'},
{id:3,name:'Rope Tug Bone',cat:'Toys',price:9.49,r:4.7,n:201,art:'bone',c:'#2f6b50',feat:1,d:'Knotted cotton rope for tug-of-war and gentle chewing. Machine washable.'},
{id:4,name:'Bouncy Fetch Ball Set (3)',cat:'Toys',price:12.99,r:4.6,n:167,art:'ball',c:'#e8a33d',d:'High-bounce natural rubber balls, dog-safe and easy to spot on the grass.'},
{id:5,name:'Ceramic Dog Bowl',cat:'Dog Supplies',price:18.5,r:4.7,n:134,art:'bowl',c:'#3a7d5c',feat:1,d:'Heavy glazed ceramic with a non-slip base. Dishwasher safe.'},
{id:6,name:'Trail Leather Dog Collar',cat:'Accessories',price:22,r:4.8,n:289,art:'collar',c:'#8a5a2b',d:'Full-grain leather with brass buckle. Adjustable, comfortable, built to last.'},
{id:7,name:'Cozy Cloud Cat Bed',cat:'Cat Supplies',price:39,r:4.9,n:376,art:'bed',c:'#b9856a',feat:1,d:'Plush donut bed with raised edges for deep, secure naps.'},
{id:8,name:'Catnip Mouse Trio',cat:'Toys',price:7.99,r:4.5,n:98,art:'mouse',c:'#7d8f69',d:'Three hand-stitched mice filled with organic catnip.'},
{id:9,name:'Sisal Scratching Post',cat:'Cat Supplies',price:29.95,r:4.7,n:215,art:'post',c:'#c8a27a',d:'Tall, sturdy post wrapped in natural sisal. Saves your sofa.'},
{id:10,name:'Grain-Free Cat Food 6lb',cat:'Food & Treats',price:24.99,r:4.6,n:240,art:'bag',c:'#4f7f9a',d:'High-protein turkey and sweet potato recipe for adult cats.'},
{id:11,name:'Orthopedic Dog Bed',cat:'Dog Supplies',price:54,r:4.8,n:187,art:'bed',c:'#2f6b50',d:'Memory foam support for joints, with a removable washable cover.'},
{id:12,name:'Breakaway Cat Collar',cat:'Accessories',price:8.99,r:4.5,n:122,art:'collar',c:'#e07a5f',d:'Safety-release buckle and tiny bell. Available in playful colours.'}];
const CATS=[['Dog Supplies','🐕'],['Cat Supplies','🐈'],['Toys','🧸'],['Food & Treats','🍗'],['Accessories','🎀']];

const art=(t,c)=>{const s={
bowl:`<ellipse cx="100" cy="158" rx="62" ry="9" fill="#0002"/><path d="M38 96h124l-14 54q-3 9-13 9H65q-10 0-13-9z" fill="${c}"/><ellipse cx="100" cy="96" rx="62" ry="14" fill="#fff5"/><circle cx="82" cy="92" r="7" fill="#8a5a2b"/><circle cx="104" cy="88" r="7" fill="#a0682f"/><circle cx="122" cy="94" r="7" fill="#8a5a2b"/>`,
bone:`<g transform="rotate(-30 100 100)" fill="${c}"><rect x="52" y="90" width="96" height="20" rx="8"/><circle cx="50" cy="88" r="14"/><circle cx="50" cy="112" r="14"/><circle cx="150" cy="88" r="14"/><circle cx="150" cy="112" r="14"/><path d="M80 92l8 16M100 92l8 16M120 92l8 16" stroke="#fff8" stroke-width="3"/></g>`,
ball:`<ellipse cx="100" cy="162" rx="44" ry="7" fill="#0002"/><circle cx="100" cy="100" r="50" fill="${c}"/><path d="M58 76q42 22 84 0M58 124q42-22 84 0" stroke="#fff" stroke-width="5" fill="none"/>`,
collar:`<circle cx="100" cy="95" r="52" fill="none" stroke="${c}" stroke-width="16"/><circle cx="100" cy="95" r="52" fill="none" stroke="#fff4" stroke-width="3" stroke-dasharray="6 8"/><rect x="88" y="43" width="24" height="16" rx="3" fill="#e8c35a"/><circle cx="100" cy="162" r="17" fill="#e8c35a"/><circle cx="100" cy="162" r="6" fill="#fff8"/>`,
fish:`<ellipse cx="96" cy="100" rx="56" ry="32" fill="${c}"/><path d="M146 100l32-28v56z" fill="${c}"/><circle cx="70" cy="92" r="6" fill="#fff"/><circle cx="71" cy="92" r="3" fill="#222"/><path d="M100 76q12 24 0 48M120 80q10 20 0 40" stroke="#fff8" stroke-width="3" fill="none"/>`,
bag:`<path d="M52 56h96l8 100q0 8-9 8H53q-9 0-9-8z" fill="${c}"/><rect x="52" y="48" width="96" height="14" rx="4" fill="#0003"/><circle cx="100" cy="112" r="26" fill="#fff"/><circle cx="100" cy="118" r="11" fill="${c}"/><circle cx="88" cy="100" r="5" fill="${c}"/><circle cx="100" cy="95" r="5" fill="${c}"/><circle cx="112" cy="100" r="5" fill="${c}"/>`,
mouse:`<path d="M150 118q30 4 28-22" stroke="${c}" stroke-width="5" fill="none"/><ellipse cx="100" cy="120" rx="52" ry="34" fill="${c}"/><circle cx="68" cy="94" r="16" fill="${c}"/><circle cx="68" cy="94" r="9" fill="#f6c7c7"/><circle cx="104" cy="92" r="16" fill="${c}"/><circle cx="104" cy="92" r="9" fill="#f6c7c7"/><circle cx="62" cy="118" r="4" fill="#222"/><circle cx="50" cy="126" r="5" fill="#e07a5f"/>`,
bed:`<ellipse cx="100" cy="124" rx="70" ry="38" fill="${c}"/><ellipse cx="100" cy="116" rx="52" ry="24" fill="#fff6"/><ellipse cx="100" cy="116" rx="46" ry="19" fill="#0001"/><circle cx="100" cy="106" r="14" fill="#fff9"/>`,
post:`<rect x="48" y="150" width="104" height="16" rx="6" fill="${c}"/><rect x="88" y="52" width="24" height="100" fill="#d9bf98"/><path d="M88 66h24M88 82h24M88 98h24M88 114h24M88 130h24" stroke="#a98a5e" stroke-width="3"/><ellipse cx="100" cy="50" rx="38" ry="10" fill="${c}"/>`};
return `<svg viewBox="0 0 200 200" role="img" aria-label="${t}"><rect width="200" height="200" fill="${c}26"/><circle cx="100" cy="100" r="86" fill="#fff6"/>${s[t]}</svg>`};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toFixed(2),by=id=>P.find(p=>p.id==id);
const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
let cart={};try{cart=JSON.parse(localStorage.getItem('pawmart-cart'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('pawmart-cart',JSON.stringify(cart))}catch(e){}};

const card=p=>`<article class="card" data-open="${p.id}"><div class="img">${art(p.art,p.c)}</div><div class="cb"><small>${p.cat}</small><h3>${p.name}</h3><div class="rt"><span>${stars(p.r)}</span> ${p.r} (${p.n})</div><div class="pr"><b>${money(p.price)}</b><button class="btn sm" data-add="${p.id}">Add to cart</button></div></div></article>`;

function renderShop(){
  const q=$('#q').value.trim().toLowerCase(),c=$('#fc').value,s=$('#fs').value;
  let list=P.filter(p=>(!c||p.cat===c)&&p.name.toLowerCase().includes(q));
  if(s)list=[...list].sort((a,b)=>s==='asc'?a.price-b.price:b.price-a.price);
  $('#grid').innerHTML=list.map(card).join('');
  $('#empty').hidden=list.length>0;
}
function renderCart(){
  const ids=Object.keys(cart).filter(id=>by(id));
  const count=ids.reduce((n,id)=>n+cart[id],0),total=ids.reduce((n,id)=>n+cart[id]*by(id).price,0);
  $('#count').textContent=count;$('#total').textContent=money(total);
  $('#items').innerHTML=ids.length?ids.map(id=>{const p=by(id);return `<div class="ci"><div class="im">${art(p.art,p.c)}</div><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="q"><button data-dec="${id}" aria-label="Decrease">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="Increase">+</button></div></div><div><b>${money(p.price*cart[id])}</b><br><button class="rm" data-rm="${id}">Remove</button></div></div>`}).join(''):'<div class="noitems">🛒<br>Your cart is empty.</div>';
  save();
}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)}
function add(id){cart[id]=(cart[id]||0)+1;renderCart();toast('Added “'+by(id).name+'” to cart')}
function openModal(id){const p=by(id);$('#modal').innerHTML=`<div class="img">${art(p.art,p.c)}</div><div class="md"><button class="x" data-close aria-label="Close">✕</button><small style="color:var(--orange);font-weight:600">${p.cat.toUpperCase()}</small><h2>${p.name}</h2><div class="rt"><span>${stars(p.r)}</span> ${p.r} · ${p.n} reviews</div><p>${p.d}</p><div class="big">${money(p.price)}</div><button class="btn full" data-add="${p.id}">Add to cart</button></div>`;document.body.classList.add('modal-open')}
const closeAll=()=>document.body.classList.remove('cart-open','modal-open');

// init
$('#featuredGrid').innerHTML=P.filter(p=>p.feat).slice(0,4).map(card).join('');
$('#bestGrid').innerHTML=[...P].sort((a,b)=>b.n-a.n).slice(0,4).map(card).join('');
$('#catGrid').innerHTML=CATS.map(([n,e])=>`<button class="cat rv" data-cat="${n}"><span>${e}</span>${n}<small>${P.filter(p=>p.cat===n).length} products</small></button>`).join('');
$('#fc').innerHTML='<option value="">All categories</option>'+CATS.map(([n])=>`<option>${n}</option>`).join('');
$('#heroArt').innerHTML=art('bed','#e07b2d');$('#aboutArt').innerHTML=art('bowl','#2f6b50');
['#q','#fc','#fs'].forEach(s=>$(s).addEventListener('input',renderShop));
$('#reset').onclick=()=>{$('#q').value='';$('#fc').value='';$('#fs').value='';renderShop()};

document.addEventListener('click',e=>{
  const t=e.target,g=a=>t.closest(`[${a}]`);
  if(g('data-add')){e.stopPropagation();return add(g('data-add').dataset.add)}
  if(g('data-inc'))cart[g('data-inc').dataset.inc]++;
  else if(g('data-dec')){const i=g('data-dec').dataset.dec;if(--cart[i]<1)delete cart[i]}
  else if(g('data-rm'))delete cart[g('data-rm').dataset.rm];
  else if(g('data-cat')){$('#fc').value=g('data-cat').dataset.cat;renderShop();$('#nav').classList.remove('open');if(!t.closest('a'))$('#shop').scrollIntoView({behavior:'smooth'})}
  else if(g('data-open'))return openModal(g('data-open').dataset.open);
  else if(t.closest('[data-close]')||t.id==='ov')return closeAll();
  else if(t.closest('#cartBtn'))return document.body.classList.add('cart-open');
  else if(t.closest('#burger'))return $('#nav').classList.toggle('open');
  else if(t.closest('#nav a'))return $('#nav').classList.remove('open');
  renderCart();
});
document.addEventListener('keydown',e=>e.key==='Escape'&&closeAll());
$('#checkout').onclick=()=>toast('Demo store — checkout is disabled');
$('#form').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Thanks! Message sent (demo).')};

const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
renderShop();renderCart();
