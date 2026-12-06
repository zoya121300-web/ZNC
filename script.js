const PRODUCTS = [
  {
    "id": 1,
    "name": "Ivory Heritage Bridal",
    "category": "Bridal",
    "price": 42000,
    "description": "Ivory hand-embellished bridal ensemble with a flowing silhouette.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 2,
    "name": "Royal Plum Walima",
    "category": "Bridal",
    "price": 48000,
    "description": "A regal plum formal with intricate detailing and a graceful train.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 3,
    "name": "Rose Gold Nikkah",
    "category": "Bridal",
    "price": 39500,
    "description": "Soft rose-gold occasionwear with delicate handcrafted accents.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 4,
    "name": "Pearl White Couture",
    "category": "Bridal",
    "price": 50000,
    "description": "A luminous white couture look designed for timeless celebrations.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 5,
    "name": "Midnight Velvet Bride",
    "category": "Bridal",
    "price": 45000,
    "description": "Deep velvet tones and refined embellishment for an evening ceremony.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 6,
    "name": "Blush Garden Bridal",
    "category": "Bridal",
    "price": 42500,
    "description": "Romantic blush hues with floral-inspired embroidery.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 7,
    "name": "Emerald Majesty",
    "category": "Bridal",
    "price": 48500,
    "description": "A statement emerald ensemble with luxurious texture.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 8,
    "name": "Champagne Heirloom",
    "category": "Bridal",
    "price": 46000,
    "description": "Champagne-toned formalwear with heirloom-inspired craftsmanship.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 9,
    "name": "Lilac Dream Gown",
    "category": "Formal",
    "price": 28500,
    "description": "An airy lilac formal with elegant movement and subtle sparkle.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 10,
    "name": "Amethyst Evening",
    "category": "Formal",
    "price": 32000,
    "description": "A polished purple evening look with refined tailoring.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 11,
    "name": "Sapphire Grace",
    "category": "Formal",
    "price": 29500,
    "description": "A sophisticated sapphire ensemble for special occasions.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 12,
    "name": "Golden Hour Saree",
    "category": "Formal",
    "price": 35000,
    "description": "A modern saree look with a soft metallic finish.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 13,
    "name": "Pearl Mist Peshwas",
    "category": "Formal",
    "price": 31000,
    "description": "A flowing peshwas in a delicate pearl palette.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 14,
    "name": "Velvet Rose Suit",
    "category": "Formal",
    "price": 27500,
    "description": "A rich rose velvet outfit with a contemporary cut.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 15,
    "name": "Silver Moon Ensemble",
    "category": "Formal",
    "price": 33000,
    "description": "A silver-toned statement outfit with graceful detailing.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 16,
    "name": "Noor Embroidered Set",
    "category": "Formal",
    "price": 29000,
    "description": "A beautifully detailed set made for memorable evenings.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 17,
    "name": "Lavender Luxe Kurta",
    "category": "Pret",
    "price": 25000,
    "description": "An elevated everyday kurta in a calm lavender shade.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 18,
    "name": "Ivory Daylight Set",
    "category": "Pret",
    "price": 22000,
    "description": "A clean ivory two-piece with understated finishing.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 19,
    "name": "Plum Edit Co-ord",
    "category": "Pret",
    "price": 28000,
    "description": "A versatile plum co-ord with a modern silhouette.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 20,
    "name": "Sage Serenity Suit",
    "category": "Pret",
    "price": 24000,
    "description": "A fresh sage outfit for effortless day-to-day style.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 21,
    "name": "Bluebell Printed Set",
    "category": "Pret",
    "price": 23000,
    "description": "A refined printed set with a relaxed, polished feel.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 22,
    "name": "Cotton Cloud Kurta",
    "category": "Pret",
    "price": 20000,
    "description": "A breathable cotton kurta with minimal detailing.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 23,
    "name": "Rosewood Everyday",
    "category": "Pret",
    "price": 26000,
    "description": "A warm rosewood look for smart everyday dressing.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 24,
    "name": "Monochrome Muse",
    "category": "Pret",
    "price": 29500,
    "description": "A crisp monochrome outfit with clean contemporary lines.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 25,
    "name": "Khaadi Safaya Classic",
    "category": "Safaya",
    "price": 32000,
    "description": "A graceful safaya-inspired ensemble with delicate texture.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 26,
    "name": "Khaadi Safaya Pearl",
    "category": "Safaya",
    "price": 35000,
    "description": "A pearl-toned safaya look with elegant finishing.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 27,
    "name": "Khaadi Safaya Lilac",
    "category": "Safaya",
    "price": 33000,
    "description": "Soft lilac tones paired with refined traditional detail.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 28,
    "name": "Khaadi Safaya Noor",
    "category": "Safaya",
    "price": 38000,
    "description": "A luminous traditional look for intimate celebrations.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 29,
    "name": "Zara Inspired Minimal",
    "category": "Modern",
    "price": 30000,
    "description": "A minimal, fashion-forward silhouette with clean lines.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 30,
    "name": "Zara Inspired Tailored Set",
    "category": "Modern",
    "price": 34000,
    "description": "A sharp tailored set with a modern luxury mood.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 31,
    "name": "Zara Inspired Evening",
    "category": "Modern",
    "price": 42000,
    "description": "A sleek evening outfit with understated sophistication.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 32,
    "name": "Zara Inspired Soft Edit",
    "category": "Modern",
    "price": 28000,
    "description": "A relaxed premium look in a soft neutral palette.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 33,
    "name": "The Signature Kaftan",
    "category": "Modern",
    "price": 39000,
    "description": "A fluid kaftan with a confident, effortless finish.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 34,
    "name": "Aubergine Silk Edit",
    "category": "Modern",
    "price": 45000,
    "description": "A rich aubergine look with a subtle silk-like sheen.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 35,
    "name": "Ivory Occasion Cape",
    "category": "Formal",
    "price": 36000,
    "description": "A graceful cape silhouette for refined occasions.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 36,
    "name": "Dusk Embroidered Gown",
    "category": "Formal",
    "price": 47000,
    "description": "A dramatic gown with elegant surface detailing.",
    "image": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 37,
    "name": "Violet Bloom Lehenga",
    "category": "Bridal",
    "price": 49500,
    "description": "A statement lehenga in a romantic violet palette.",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 38,
    "name": "The ZNC Reception Look",
    "category": "Bridal",
    "price": 50000,
    "description": "A modern reception ensemble with couture-inspired detail.",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 39,
    "name": "Soft Gold Festive Set",
    "category": "Formal",
    "price": 25000,
    "description": "A festive set in warm gold tones with delicate accents.",
    "image": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=82"
  },
  {
    "id": 40,
    "name": "The Atelier Three-Piece",
    "category": "Pret",
    "price": 30000,
    "description": "A versatile three-piece set with premium finishing.",
    "image": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=82"
  }
];
const $ = s => document.querySelector(s);
const money = n => 'PKR ' + Number(n).toLocaleString('en-PK');
let cart = JSON.parse(localStorage.getItem('znc-cart')||'[]');
let wishlist = JSON.parse(localStorage.getItem('znc-wishlist')||'[]');
let visible = 12;
const grid=$('#product-grid');
function save(){localStorage.setItem('znc-cart',JSON.stringify(cart));localStorage.setItem('znc-wishlist',JSON.stringify(wishlist));updateCounts()}
function updateCounts(){$('#cart-count').textContent=cart.reduce((a,x)=>a+x.qty,0);$('#wish-count').textContent=wishlist.length;$('#drawer-count').textContent=cart.reduce((a,x)=>a+x.qty,0)+' items'}
function filtered(){let q=$('#search').value.toLowerCase(),cat=$('#category').value,sort=$('#sort').value;let a=PRODUCTS.filter(p=>(cat==='All'||p.category===cat)&&(p.name+' '+p.description+' '+p.category).toLowerCase().includes(q));if(sort==='low')a.sort((x,y)=>x.price-y.price);if(sort==='high')a.sort((x,y)=>y.price-x.price);return a}
function render(){let a=filtered();$('#result-count').textContent=a.length+' pieces';grid.innerHTML=a.slice(0,visible).map(p=>`<article class="product-card"><div class="product-photo"><img loading="lazy" src="${p.image}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80'"><button class="wish-btn ${wishlist.includes(p.id)?'active':''}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?'♥':'♡'}</button><span class="product-tag">${p.category.toUpperCase()}</span></div><div class="product-meta"><span class="category">ZNC / ${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">ADD TO BAG +</button></div></div></article>`).join('')||'<div class="empty">No pieces found. Try another search.</div>';$('#load-more').style.display=visible>=a.length?'none':'flex'}
function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function add(id){let row=cart.find(x=>x.id===id);row?row.qty++:cart.push({id,qty:1});save();renderCart();toast('Added to your bag')}
function toggleWish(id){wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();render();renderWish();toast(wishlist.includes(id)?'Saved to wishlist':'Removed from wishlist')}
function openDrawer(which){$('#overlay').classList.add('show');$('#cart-drawer').classList.toggle('open',which==='cart');$('#wish-drawer').classList.toggle('open',which==='wish')}
function closeAll(){$('#overlay').classList.remove('show');document.querySelectorAll('.drawer').forEach(x=>x.classList.remove('open'));$('#checkout-modal').classList.remove('show')}
function renderCart(){let holder=$('#cart-items');if(!cart.length){holder.innerHTML='<div class="empty">Your bag is waiting for something beautiful.</div>'}else holder.innerHTML=cart.map(x=>{let p=PRODUCTS.find(p=>p.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><div><b>${money(p.price*x.qty)}</b><button class="remove" data-remove="${p.id}">×</button></div></div>`}).join('');$('#subtotal').textContent=money(cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0));updateCounts()}
function renderWish(){let holder=$('#wish-items');holder.innerHTML=wishlist.length?wishlist.map(id=>{let p=PRODUCTS.find(p=>p.id===id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty"><button data-add="${p.id}">Add to bag</button></div></div><button class="remove" data-unwish="${p.id}">×</button></div>`}).join(''):'<div class="empty">Your saved pieces will appear here.</div>'}
grid.addEventListener('click',e=>{let a=e.target.closest('[data-add]'),w=e.target.closest('[data-wish]');if(a)add(+a.dataset.add);if(w)toggleWish(+w.dataset.wish)});
document.addEventListener('click',e=>{let q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]'),u=e.target.closest('[data-unwish]');if(q){let x=cart.find(x=>x.id===+q.dataset.qty);x.qty+=+q.dataset.delta;if(x.qty<1)cart=cart.filter(y=>y!==x);save();renderCart()}if(r){cart=cart.filter(x=>x.id!==+r.dataset.remove);save();renderCart()}if(u)toggleWish(+u.dataset.unwish)});
['search','category','sort'].forEach(id=>$('#'+id).addEventListener(id==='search'?'input':'change',()=>{visible=12;render()}));
$('#load-more').onclick=()=>{visible=40;render()};$('#cart-open').onclick=()=>{renderCart();openDrawer('cart')};$('#wishlist-open').onclick=()=>{renderWish();openDrawer('wish')};$('#overlay').onclick=closeAll;document.querySelectorAll('.close-drawer').forEach(b=>b.onclick=closeAll);
$('#checkout').onclick=()=>{if(!cart.length){toast('Your bag is empty');return}$('#checkout-modal').classList.add('show')};$('.modal-close').onclick=()=>$('#checkout-modal').classList.remove('show');
$('#checkout-form').addEventListener('submit',e=>{e.preventDefault();let f=new FormData(e.target),summary=cart.map(x=>{let p=PRODUCTS.find(p=>p.id===x.id);return `${p.name} x ${x.qty} — ${money(p.price*x.qty)}`}).join('%0D%0A'),total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);let body=`Hello ZNC,%0D%0AI would like to enquire about this order:%0D%0A${summary}%0D%0ATotal: ${money(total)}%0D%0A%0D%0AName: ${encodeURIComponent(f.get('name'))}%0D%0AEmail: ${encodeURIComponent(f.get('email'))}%0D%0APhone: ${encodeURIComponent(f.get('phone'))}%0D%0AAddress: ${encodeURIComponent(f.get('address'))}`;location.href=`mailto:zoya121300@gmail.com?subject=ZNC%20Order%20Enquiry&body=${body}`;});
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();let f=new FormData(e.target);let body=`Name: ${f.get('name')}%0D%0AEmail: ${f.get('email')}%0D%0ASubject: ${f.get('subject')}%0D%0A%0D%0A${encodeURIComponent(f.get('message'))}`;location.href=`mailto:zoya121300@gmail.com?subject=ZNC%20Website%20Enquiry&body=${body}`;$('#contact-status').textContent='Your email app should open with the enquiry ready to send.'});
$('.menu-toggle').onclick=()=>$('#nav').classList.toggle('show');document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('show'));
$('#year').textContent=new Date().getFullYear();render();renderCart();renderWish();