/* Bake & Brew — menu data, cart (saved in the browser), and small helpers */
/* ===== MENU — edit products here =====
   cat: category heading | img: photo in /images | options: choices shown in a dropdown (omit if none) */
const HOT_ICED = ['Hot','Iced'];
const PRODUCTS = [
  { id:'americano', cat:'Espresso & Coffee', name:'Americano', price:160, img:'images/americano.jpg', options:HOT_ICED, desc:'Bold espresso with water. Simple and smooth.' },
  { id:'brown-sugar-espresso', cat:'Espresso & Coffee', name:'Brown Sugar Espresso', price:220, img:'images/brown-sugar-espresso.jpg', options:HOT_ICED, desc:'Espresso and milk sweetened with brown sugar.' },
  { id:'cafe-latte', cat:'Espresso & Coffee', name:'Cafe Latte', price:220, img:'images/cafe-latte.jpg', options:HOT_ICED, desc:'Espresso with silky steamed milk.' },
  { id:'cappuccino', cat:'Espresso & Coffee', name:'Cappuccino', price:200, img:'images/cappuccino.jpg', options:HOT_ICED, desc:'Espresso topped with thick, velvety milk foam.' },
  { id:'spanish-latte', cat:'Espresso & Coffee', name:'Spanish Latte', price:225, img:'images/spanish-latte.jpg', options:HOT_ICED, desc:'Sweet and creamy latte made with condensed milk.', fav:true },
  { id:'vanilla-sweet-brew', cat:'Espresso & Coffee', name:'Vanilla Sweet Brew', price:220, img:'images/vanilla-sweet-brew.jpg', options:HOT_ICED, desc:'Espresso with milk and a touch of vanilla sweetness.' },
  { id:'brown-butter-maple-cookie-latte', cat:'Frappuccino – Coffee-Based', name:'Brown Butter Maple Cookie Latte', price:250, img:'images/brown-butter-maple-cookie-latte.jpg', desc:'Iced latte with brown butter and maple, topped with cream and cookie crumbs.' },
  { id:'caramel-frappuccino', cat:'Frappuccino – Coffee-Based', name:'Caramel Frappuccino', price:245, img:'images/caramel-frappuccino.jpg', desc:'Blended coffee with caramel, whipped cream and a caramel drizzle.', fav:true },
  { id:'java-chip-frappuccino', cat:'Frappuccino – Coffee-Based', name:'Java Chip Frappuccino', price:260, img:'images/java-chip-frappuccino.jpg', desc:'Blended coffee with chocolate chips, whipped cream and chocolate drizzle.', fav:true },
  { id:'mocha-cookie-crumble-frappuccino', cat:'Frappuccino – Coffee-Based', name:'Mocha Cookie Crumble Frappuccino', price:260, img:'images/mocha-cookie-crumble-frappuccino.jpg', desc:'Mocha frappé with cookie crumbles, chocolate chips and whipped cream.' },
  { id:'iced-caramel-macchiato', cat:'Frappuccino – Cream-Based', name:'Iced Caramel Macchiato', price:200, img:'images/iced-caramel-macchiato.jpg', desc:'Layered milk, espresso and vanilla finished with caramel drizzle.' },
  { id:'matcha-frappuccino', cat:'Frappuccino – Cream-Based', name:'Matcha Frappuccino', price:220, img:'images/matcha-frappuccino.jpg', desc:'Creamy blended matcha topped with whipped cream and a dusting of matcha.' },
  { id:'strawberries-cream-frappuccino', cat:'Frappuccino – Cream-Based', name:'Strawberries & Cream Frappuccino', price:270, img:'images/strawberries-cream-frappuccino.jpg', desc:'Vanilla cream swirled with strawberry sauce and whipped cream.' },
  { id:'brownie-frappuccino', cat:'Frappuccino – Cream-Based', name:'Chocolate Brownie Frappuccino', price:275, img:'images/brownie-frappuccino.jpg', desc:'Rich chocolate frappé with whipped cream and fudgy brownie bites.' },
  { id:'white-chocolate-mocha', cat:'Frappuccino – Cream-Based', name:'White Chocolate Mocha', price:230, img:'images/white-chocolate-mocha.jpg', desc:'Iced white chocolate mocha with whipped cream and a sweet drizzle.' },
  { id:'mocha-latte', cat:'Frappuccino – Cream-Based', name:'Mocha Latte', price:230, img:'images/mocha-latte.jpg', desc:'Iced milk and espresso with chocolate sauce, whipped cream and syrup.' },
  { id:'classic-lemon-tea', cat:'Teas & Refreshers', name:'Classic Lemon Tea', price:120, img:'images/classic-lemon-tea.jpg', desc:'Fresh iced tea with lemon and a sprig of mint.' },
  { id:'cucumber-lemonade', cat:'Teas & Refreshers', name:'Cucumber Lemonade', price:130, img:'images/cucumber-lemonade.jpg', desc:'Cool, crisp lemonade with cucumber, lime and mint.' },
  { id:'lemony-berry-prosecco-cocktail', cat:'Teas & Refreshers', name:'Lemony Berry Prosecco Cocktail', price:140, img:'images/lemony-berry-prosecco-cocktail.jpg', desc:'Sparkling lemon and berry cocktail served over ice. (Contains alcohol.)' },
  { id:'peach-tea', cat:'Teas & Refreshers', name:'Peach Tea', price:130, img:'images/peach-tea.jpg', desc:'Sweet iced tea with fresh peach and mint.' },
  { id:'strawberry-basil-mocktail', cat:'Teas & Refreshers', name:'Strawberry Basil Mocktail', price:240, img:'images/strawberry-basil-mocktail.jpg', desc:'Sparkling strawberry refresher with fresh basil. Alcohol-free.', fav:true },
  { id:'watermelon-cooler', cat:'Teas & Refreshers', name:'Watermelon Cooler', price:250, img:'images/watermelon-cooler.jpg', desc:'Icy blended watermelon with a squeeze of lemon and mint.' },
  { id:'chocolate-eclair', cat:'Pastries', name:'Chocolate Eclair', price:210, img:'images/chocolate-eclair.jpg', desc:'Choux pastry filled with vanilla cream and glazed in dark chocolate.' },
  { id:'cookies', cat:'Pastries', name:'Cookies', price:120, img:'images/cookies.jpg', desc:'Soft, chunky chocolate chip cookies with walnuts.' },
  { id:'cream-puff', cat:'Pastries', name:'Cream Puff', price:95, img:'images/cream-puff.jpg', desc:'Light choux filled with whipped vanilla cream and dusted with sugar.' },
  { id:'chocolate-chip-waffles', cat:'Pastries', name:'Crispy Chocolate Chip Waffles', price:150, img:'images/chocolate-chip-waffles.jpg', desc:'Golden waffles with chocolate chips, banana, cream and chocolate sauce.' },
  { id:'croissant', cat:'Pastries', name:'Croissant', price:220, img:'images/croissant.jpg', desc:'Buttery, flaky croissant baked fresh every morning.', fav:true },
  { id:'strawberry-crepe', cat:'Pastries', name:'Strawberry Crepe', price:150, img:'images/strawberry-crepe.jpg', desc:'Thin crepe with strawberries, berries, cream and chocolate drizzle.', fav:true },
  { id:'strawberry-danish', cat:'Pastries', name:'Strawberry Danish', price:100, img:'images/strawberry-danish.jpg', desc:'Flaky laminated pastry with custard and fresh strawberries.' },
  { id:'egg-tart', cat:'Pastries', name:'Egg Tart', price:75, img:'images/egg-tart.jpg', desc:'Crisp, flaky shell with silky baked egg custard.' },
  { id:'carrot-cake', cat:'Cakes', name:'Carrot Cake', price:130, img:'images/carrot-cake.jpg', desc:'Spiced carrot cake with cream cheese frosting and walnuts.' },
  { id:'chocolate-fudge-cake', cat:'Cakes', name:'Chocolate Fudge Cake', price:130, img:'images/chocolate-fudge-cake.jpg', desc:'Layers of chocolate cake and mocha cream with fudge drizzle.' },
  { id:'classic-cheesecake', cat:'Cakes', name:'Classic Cheesecake', price:150, img:'images/classic-cheesecake.jpg', desc:'Creamy cheesecake on a graham crust with fresh strawberries.', fav:true },
  { id:'red-velvet-cake', cat:'Cakes', name:'Red Velvet Cake', price:140, img:'images/red-velvet-cake.jpg', desc:'Red velvet layers with silky cream cheese filling and frosting.', fav:true },
  { id:'strawberry-shortcake', cat:'Cakes', name:'Strawberry Shortcake', price:130, img:'images/strawberry-shortcake.jpg', desc:'Light sponge layered with whipped cream and fresh strawberries.' },
  // fav:true = shown under "Customer Favorites" on the home page. Breads can be added the same way.
];
const money = n => '₱' + n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const byId = id => PRODUCTS.find(p => p.id === id);

/* Cart items are stored as "id|option" (e.g. "latte|Iced"), or just "id" when there is no option */
const split = key => { const [id,opt] = key.split('|'); return { id, opt }; };
const Cart = {
  get(){ try { return JSON.parse(localStorage.getItem('bb-cart2')) || {}; } catch { return {}; } },
  save(c){ try { localStorage.setItem('bb-cart2', JSON.stringify(c)); } catch {} updateBadge(); },
  add(key){ const c=this.get(); c[key]=(c[key]||0)+1; this.save(c); },
  set(key,q){ const c=this.get(); if(q<=0) delete c[key]; else c[key]=q; this.save(c); },
  clear(){ this.save({}); },
  count(){ return Object.values(this.get()).reduce((a,b)=>a+b,0); },
  total(){ return Object.entries(this.get()).reduce((s,[k,q])=>s+(byId(split(k).id)?.price||0)*q,0); }
};

function updateBadge(){
  document.querySelectorAll('.cart-count').forEach(el => { el.textContent = Cart.count(); });
}
function toast(msg){
  let t=document.getElementById('toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent=msg; t.classList.add('show');
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),1800);
}

/* Menu (product page = grouped by category; home page = first few items) */
function cardHTML(p){
  const opts = p.options ? `<label class="opt"><span class="sr">Choose type for ${p.name}</span>
      <select data-opt="${p.id}">${p.options.map(o=>`<option>${o}</option>`).join('')}</select></label>` : '';
  return `
    <article class="product-card">
      <img class="thumb" src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="body">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <p class="price">${money(p.price)}</p>
        ${opts}
        <button type="button" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to Cart</button>
      </div>
    </article>`;
}
function renderMenu(){
  const el=document.getElementById('menu-grid'); if(!el) return;
  const featured=el.hasAttribute('data-featured');
  if(featured){
    el.innerHTML=PRODUCTS.filter(p=>p.fav).map(cardHTML).join('');
  } else {
    const cats=[...new Set(PRODUCTS.map(p=>p.cat))];
    el.classList.remove('grid');
    const slug=c=>c.replace(/\W+/g,'');
    el.innerHTML=`<nav class="cat-nav" aria-label="Menu categories">${cats.map(c=>`<a href="#cat-${slug(c)}">${c}</a>`).join('')}</nav>`+cats.map(c=>`
      <section class="cat" aria-labelledby="cat-${c.replace(/\W+/g,'')}">
        <h3 class="cat-title" id="cat-${c.replace(/\W+/g,'')}">${c}</h3>
        ${c==='Espresso & Coffee'?'<p class="cat-note">Available hot or iced</p>':''}
        <div class="grid">${PRODUCTS.filter(p=>p.cat===c).map(cardHTML).join('')}</div>
      </section>`).join('');
  }
  el.addEventListener('click',e=>{
    const b=e.target.closest('[data-add]'); if(!b) return;
    const id=b.dataset.add, sel=b.closest('.body').querySelector('select');
    Cart.add(sel ? `${id}|${sel.value}` : id);
    toast(`${byId(id).name}${sel?' ('+sel.value+')':''} added to cart`);
  });
}

/* Cart page */
function renderCart(){
  const list=document.getElementById('cart-items'); if(!list) return;
  const c=Cart.get(), keys=Object.keys(c).filter(k=>byId(split(k).id));
  const totalEl=document.getElementById('total');
  const form=document.getElementById('order-form');
  if(!keys.length){
    list.innerHTML='<div class="empty"><p>Your cart is empty.</p><a class="btn" href="product.html">Browse the menu</a></div>';
    totalEl.textContent=money(0); form.querySelector('button').disabled=true; return;
  }
  form.querySelector('button').disabled=false;
  list.innerHTML=keys.map(k=>{const {id,opt}=split(k),p=byId(id),q=c[k];return `
    <div class="cart-row">
      <img class="cart-img" src="${p.img}" alt="">
      <div><strong>${p.name}</strong>${opt?` <span class="tag">${opt}</span>`:''}<br><small>${money(p.price)} each</small></div>
      <div class="qty">
        <button type="button" data-dec="${k}" aria-label="Decrease ${p.name}">−</button>
        <span aria-live="polite">${q}</span>
        <button type="button" data-inc="${k}" aria-label="Increase ${p.name}">+</button>
      </div>
      <div class="line-total"><strong>${money(p.price*q)}</strong><br>
        <button type="button" class="link-btn" data-del="${k}">Remove</button></div>
    </div>`}).join('');
  totalEl.textContent=money(Cart.total());
}
function initCartPage(){
  const list=document.getElementById('cart-items'); if(!list) return;
  list.addEventListener('click',e=>{
    const t=e.target.closest('button'); if(!t) return; const c=Cart.get();
    if(t.dataset.inc) Cart.set(t.dataset.inc,(c[t.dataset.inc]||0)+1);
    if(t.dataset.dec) Cart.set(t.dataset.dec,(c[t.dataset.dec]||0)-1);
    if(t.dataset.del) Cart.set(t.dataset.del,0);
    renderCart();
  });
  const form=document.getElementById('order-form'), u=Auth.current();
  if(u){ form.name.value=u.name; form.phone.value=u.phone||''; }
  else { const n=document.getElementById('login-note'); if(n) n.hidden=false; }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!Auth.current()){ location.href='login.html?next=cart.html'; return; }
    const method=form.pay.value;
    const items=Object.entries(Cart.get()).filter(([k])=>byId(split(k).id)).map(([k,q])=>{const {id,opt}=split(k),p=byId(id);return {name:p.name,opt,qty:q,price:p.price};});
    const order={id:'BB'+Date.now().toString(36).toUpperCase(),name:form.name.value.trim(),phone:form.phone.value.trim(),email:Auth.current().email,method,items,total:Cart.total(),status:'unpaid',date:new Date().toISOString()};
    if(method==='cod'){
      order.status='pay-at-pickup'; Orders.add(order); Cart.clear(); renderCart();
      const msg=document.getElementById('order-msg'); msg.hidden=false;
      msg.textContent=`Thank you, ${order.name}! Order ${order.id} (${money(order.total)}) received. Please pay at pickup. We'll message you when it's ready.`;
      form.reset();
    } else {
      try{ sessionStorage.setItem('bb-pending',JSON.stringify(order)); }catch{}
      location.href='payment.html';
    }
  });
  renderCart();
}



/* ===== ACCOUNTS =====
   DEMO ONLY: accounts live in this browser's localStorage. Real customers need a server
   (see README-backend.txt). Passwords are salted+hashed, never stored as plain text. */
const Auth = {
  users(){ try { return JSON.parse(localStorage.getItem('bb-users')) || {}; } catch { return {}; } },
  current(){ try { return JSON.parse(localStorage.getItem('bb-session')); } catch { return null; } },
  async hash(pw,salt){
    if(!(window.crypto&&crypto.subtle)) return btoa(salt+pw);
    const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+pw));
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  },
  async signup({name,email,phone,password}){
    email=email.trim().toLowerCase(); const u=this.users();
    if(u[email]) throw new Error('An account with this email already exists. Try logging in.');
    const salt=Math.random().toString(36).slice(2);
    u[email]={name:name.trim(),email,phone:phone.trim(),salt,hash:await this.hash(password,salt)};
    localStorage.setItem('bb-users',JSON.stringify(u));
    this.start(u[email]);
  },
  async login(email,password){
    email=email.trim().toLowerCase(); const rec=this.users()[email];
    if(!rec || rec.hash!==await this.hash(password,rec.salt)) throw new Error('Incorrect email or password.');
    this.start(rec);
  },
  start(r){ localStorage.setItem('bb-session',JSON.stringify({name:r.name,email:r.email,phone:r.phone})); },
  logout(){ localStorage.removeItem('bb-session'); }
};
const Orders = {
  get(){ try { return JSON.parse(localStorage.getItem('bb-orders')) || []; } catch { return []; } },
  add(o){ const a=this.get(); a.push(o); try{ localStorage.setItem('bb-orders',JSON.stringify(a)); }catch{} }
};

function renderAuthNav(){
  const ul=document.querySelector('header.site nav ul'); if(!ul) return;
  const u=Auth.current(), li=document.createElement('li');
  li.innerHTML = u ? `<a href="#" id="logout-link">Log out (${u.name.split(' ')[0].replace(/</g,'')})</a>` : `<a href="login.html"${/login|signup/.test(location.pathname)?' aria-current="page"':''}>Log in</a>`;
  ul.appendChild(li);
  const lo=document.getElementById('logout-link');
  if(lo) lo.addEventListener('click',e=>{ e.preventDefault(); Auth.logout(); location.href='index.html'; });
}
function nextUrl(){ const n=new URLSearchParams(location.search).get('next'); return /^[\w-]+\.html$/.test(n||'')?n:'index.html'; }
function initAuthPages(){
  const lf=document.getElementById('login-form'), sf=document.getElementById('signup-form');
  const f=lf||sf; if(!f) return;
  const err=document.getElementById('auth-error');
  if(Auth.current()){ location.replace(nextUrl()); return; }
  f.addEventListener('submit',async e=>{
    e.preventDefault(); err.hidden=true;
    try{
      if(sf){
        if(f.password.value.length<8) throw new Error('Password must be at least 8 characters.');
        if(f.password.value!==f.confirm.value) throw new Error('Passwords do not match.');
        await Auth.signup({name:f.name.value,email:f.email.value,phone:f.phone.value,password:f.password.value});
      } else await Auth.login(f.email.value,f.password.value);
      location.href=nextUrl();
    }catch(x){ err.textContent=x.message; err.hidden=false; }
  });
}

/* ===== PAYMENT PAGE =====
   DEMO: simulates a payment. To accept real money, replace simulatePayment() with a call to
   YOUR server, which creates a PayMongo/Xendit checkout session and returns its URL. */
const METHODS={gcash:'GCash',maya:'Maya',card:'Credit / Debit Card'};
function luhn(n){ let s=0,d=false; for(let i=n.length-1;i>=0;i--){ let x=+n[i]; if(d){x*=2;if(x>9)x-=9;} s+=x; d=!d; } return n.length>=13 && s%10===0; }
function simulatePayment(order){
  /* REAL VERSION (needs a backend):
     const r = await fetch('/api/create-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId:order.id,items:order.items,method:order.method})});
     const {checkoutUrl} = await r.json(); location.href = checkoutUrl; */
  return new Promise(res=>setTimeout(res,1500));
}
function initPaymentPage(){
  const box=document.getElementById('pay-box'); if(!box) return;
  let order=null; try{ order=JSON.parse(sessionStorage.getItem('bb-pending')); }catch{}
  if(!Auth.current()){ location.replace('login.html?next=cart.html'); return; }
  if(!order){ box.innerHTML='<div class="empty"><p>No order to pay for.</p><a class="btn" href="cart.html">Back to cart</a></div>'; return; }
  document.getElementById('pay-summary').innerHTML=order.items.map(i=>`<div class="sum-row"><span>${i.qty} × ${i.name}${i.opt?' ('+i.opt+')':''}</span><span>${money(i.price*i.qty)}</span></div>`).join('')
    +`<div class="total-line"><span>Total</span><span>${money(order.total)}</span></div>`;
  document.getElementById('pay-method').textContent=METHODS[order.method];
  const card=order.method==='card';
  document.getElementById('card-fields').hidden=!card;
  document.getElementById('wallet-fields').hidden=card;
  document.getElementById('wallet-name').textContent=METHODS[order.method];
  const f=document.getElementById('pay-form'), err=document.getElementById('pay-error');
  f.number.addEventListener('input',()=>{ f.number.value=f.number.value.replace(/\D/g,'').slice(0,19).replace(/(.{4})/g,'$1 ').trim(); });
  f.addEventListener('submit',async e=>{
    e.preventDefault(); err.hidden=true;
    if(card){
      const n=f.number.value.replace(/\s/g,'');
      if(!luhn(n)){ err.textContent='Please check your card number.'; err.hidden=false; return; }
      if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.expiry.value)){ err.textContent='Expiry should look like MM/YY.'; err.hidden=false; return; }
    } else if(!/^(09|\+639)\d{9}$/.test(f.wallet.value.replace(/\s/g,''))){ err.textContent='Enter a valid mobile number (e.g. 09123456789).'; err.hidden=false; return; }
    const btn=f.querySelector('button'); btn.disabled=true; btn.textContent='Processing…';
    await simulatePayment(order);
    order.status='paid (demo)'; Orders.add(order); Cart.clear();
    try{ sessionStorage.removeItem('bb-pending'); }catch{}
    box.innerHTML=`<div class="notice" role="status"><h3>Payment received 🎉</h3><p>Thank you, ${order.name}! Order <strong>${order.id}</strong> (${money(order.total)}) is confirmed. We'll message you at ${order.phone} when it's ready for pickup.</p><a class="btn" href="index.html">Back to home</a></div>`;
  });
}

document.addEventListener('DOMContentLoaded',()=>{ renderAuthNav(); updateBadge(); renderMenu(); initCartPage(); initAuthPages(); initPaymentPage(); });
