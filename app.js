const products = [
{id:1, name:"Çift Çekişli Traktör 85HP", category:"Traktör", price:
1450000, img:"assets/images/tractor.svg", badge:"Yeni"},
{id:2, name:"Üçlü Kulaklı Pulluk", category:"Ekipman", price: 120000,
img:"assets/images/plow.svg", badge:"Popüler"},
{id:3, name:"Balya Makinesi", category:"Ekipman", price: 890000,
img:"assets/images/baler.svg"},
{id:4, name:"Tandem Römork 4 Ton", category:"Ekipman", price: 240000,
img:"assets/images/trailer.svg", badge:"Stokta"},
{id:5, name:"Mibzer (8 Sıra)", category:"Ekipman", price: 310000,
img:"assets/images/seed_drill.svg"},
{id:6, name:"Diskaro / Tırmık", category:"Ekipman", price: 180000,
img:"assets/images/harrow.svg"},
];
const state = {
search: '',
category: '',
sort: '',
cart: JSON.parse(localStorage.getItem('cart') || '[]')
};
const fmt = new Intl.NumberFormat('tr-TR', { style:'currency',
currency:'TRY' });
function renderProducts(){
const grid = document.getElementById('productGrid');
let list = products
.filter(p => (state.category ? p.category === state.category : true))
.filter(p => p.name.toLowerCase().includes(state.search.toLowerCase()));
if(state.sort === 'price-asc') list = list.sort((a,b)=>a.price-b.price);
if(state.sort === 'price-desc') list = list.sort((a,b)=>b.price-a.price);
if(state.sort === 'name-asc') list =
list.sort((a,b)=>a.name.localeCompare(b.name,'tr'));
grid.innerHTML = '';
list.forEach(p => {
const el = document.createElement('div');
el.className = 'card';
el.innerHTML = `
 <div class="thumb"><img src="${p.img}" alt="${p.name}"></div>
 <div class="content">
 <div style="display:flex;justify-content:space-between;alignitems:center;">
 <strong>${p.name}</strong>
${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
 </div>
<div class="price">${fmt.format(p.price)}</div>
 <div class="controls">
 <input type="number" min="1" value="1" />
 <button class="btn primary">Sepete Ekle</button>
 </div>
 </div>
 `;
const qtyInput = el.querySelector('input');
el.querySelector('button').addEventListener('click', ()=>{
addToCart(p.id, parseInt(qtyInput.value||'1',10));
});
grid.appendChild(el);
});
}
function addToCart(productId, qty){
const item = state.cart.find(i=>i.id===productId);
if(item) item.qty += qty;
else state.cart.push({id:productId, qty});
localStorage.setItem('cart', JSON.stringify(state.cart));
renderCart();
openCart();
}
function renderCart(){
const box = document.getElementById('cartItems');
box.innerHTML = '';
if(state.cart.length===0){
box.innerHTML = `<div class="empty">Sepetiniz boş.</div>`;
}else{
state.cart.forEach(ci=>{
const p = products.find(x=>x.id===ci.id);
const el = document.createElement('div');
el.className = 'cart-item';
el.innerHTML = `
 <img src="${p.img}" alt="${p.name}"/>
 <div>
 <div style="font-weight:600">${p.name}</div>
 <div>${fmt.format(p.price)} ×
 <input type="number" min="1" value="${ci.qty}" style="width:
60px;border:1px solid #dfe7df;border-radius:8px;padding:4px"/>
 </div>
 </div>
 <button class="btn">Sil</button>
 `;
const qtyIn = el.querySelector('input');
qtyIn.addEventListener('change', ()=>{
ci.qty = Math.max(1, parseInt(qtyIn.value||'1',10));
localStorage.setItem('cart', JSON.stringify(state.cart));
updateTotal();
});
el.querySelector('button').addEventListener('click', ()=>{
state.cart = state.cart.filter(x=>x.id!==ci.id);
localStorage.setItem('cart', JSON.stringify(state.cart));
renderCart();
});
box.appendChild(el);
});
}
updateTotal();
}
function updateTotal(){
const total = state.cart.reduce((sum, ci)=>{
const p = products.find(x=>x.id===ci.id);
return sum + p.price * ci.qty;
}, 0);
document.getElementById('cartTotal').textContent = fmt.format(total);
}
function openCart(){ document.getElementById('cartPanel').style.display =
'flex'; }
function closeCart(){ document.getElementById('cartPanel').style.display =
'none'; }
window.addEventListener('DOMContentLoaded', ()=>{
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('searchInput').addEventListener('input', (e)=>{
state.search=e.target.value; renderProducts(); });
document.getElementById('categoryFilter').addEventListener('change',
(e)=>{ state.category=e.target.value; renderProducts(); });
document.getElementById('sortSelect').addEventListener('change', (e)=>{
state.sort=e.target.value; renderProducts(); });
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
document.getElementById('checkoutBtn').addEventListener('click', ()=>{
alert('Teşekkürler! (Demo) Siparişiniz alınmıştır.');
state.cart = [];
localStorage.setItem('cart', JSON.stringify(state.cart));
renderCart();
});
document.getElementById('contactForm').addEventListener('submit', (e)=>{
e.preventDefault();
const data = Object.fromEntries(new FormData(e.target).entries());
const messages =
JSON.parse(localStorage.getItem('contact_messages')||'[]');
messages.push({...data, createdAt: new Date().toISOString()});
localStorage.setItem('contact_messages', JSON.stringify(messages));
document.getElementById('contactMsg').style.display = 'inline-block';
e.target.reset();
});
renderProducts();
renderCart();
});