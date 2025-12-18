const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}

// Simple cart implementation using localStorage
function getCart(){
    try{
        return JSON.parse(localStorage.getItem('cart') || '[]');
    }catch(e){
        return [];
    }
}

function saveCart(cart){
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount(){
    const cart = getCart();
    const qty = cart.reduce((s,i)=>s+ (i.qty||0),0);
    document.querySelectorAll('.cart-count').forEach(el=> el.textContent = qty);
}

function showToast(text){
    let t = document.getElementById('toast');
    if(!t){
        t = document.createElement('div');
        t.id = 'toast';
        document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add('show');
    setTimeout(()=> t.classList.remove('show'), 2000);
}

function parsePrice(text){
    if(!text) return 0;
    const n = text.toString().replace(/[^0-9\.]/g,'');
    return parseFloat(n) || 0;
}

function extractProductData(el){
    // el is element inside .pro or product detail
    const pro = el.closest('.pro') || el.closest('.single-pro-details') || el.closest('section');
    let img = '';
    let title = '';
    let price = 0;

    if(pro){
        const imgEl = pro.querySelector('img') || document.querySelector('#main-img');
        if(imgEl) img = imgEl.src || imgEl.getAttribute('src') || '';
        const titleEl = pro.querySelector('.des h5') || pro.querySelector('h4') || pro.querySelector('h2');
        if(titleEl) title = titleEl.textContent.trim();
        const priceEl = pro.querySelector('.des h4') || pro.querySelector('h2') || pro.querySelector('h4');
        if(priceEl) price = parsePrice(priceEl.textContent);
    }
    return {img,title,price};
}

function addToCartFromElement(el, qty=1){
    const {img,title,price} = extractProductData(el);
    if(!title) return;
    const cart = getCart();
    const id = title + '|' + img;
    const existing = cart.find(i=>i.id===id);
    if(existing){
        existing.qty = (existing.qty||0) + qty;
    }else{
        cart.push({id,title,price,img,qty:qty});
    }
    saveCart(cart);
    showToast('تمت الإضافة إلى السلة');
}

// Event delegation for add-to-cart buttons and icons
document.addEventListener('click', function(e){
    const target = e.target;

// Render cart page if present
function renderCartPage(){
    const container = document.getElementById('cart-items');
    if(!container) return;
    const cart = getCart();
    container.innerHTML = '';
    let subtotal = 0;
    cart.forEach(item=>{
        const row = document.createElement('tr');
        const itemTotal = (item.price || 0) * (item.qty || 0);
        subtotal += itemTotal;
        row.innerHTML = `
            <td><button class="remove-item" data-id="${item.id}">×</button></td>
            <td><img src="${item.img}" alt="" style="width:80px"></td>
            <td>${item.title}</td>
            <td>${item.price.toFixed(2)}</td>
            <td><input class="item-qty" data-id="${item.id}" type="number" min="1" value="${item.qty}"></td>
            <td class="item-subtotal">${itemTotal.toFixed(2)}</td>
        `;
        container.appendChild(row);
    });
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    if(subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
    if(totalEl) totalEl.textContent = subtotal.toFixed(2);

    // attach listeners for remove and qty
    container.querySelectorAll('.remove-item').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const id = btn.dataset.id;
            const c = getCart().filter(i=>i.id!==id);
            saveCart(c);
            renderCartPage();
        });
    });
    container.querySelectorAll('.item-qty').forEach(inp=>{
        inp.addEventListener('change', ()=>{
            const id = inp.dataset.id;
            const val = parseInt(inp.value) || 1;
            const c = getCart();
            const it = c.find(i=>i.id===id);
            if(it){
                it.qty = val;
                saveCart(c);
                renderCartPage();
            }
        });
    });
}

// Initialize
updateCartCount();
renderCartPage();

// Check if style.css loaded: if not, warn in console and show temporary banner
function checkCssLoaded(){
    const bodyMargin = window.getComputedStyle(document.body).marginTop;
    if(bodyMargin !== '0px'){
        console.warn('Warning: stylesheet may not be loaded (body margin != 0).');
        // show brief banner to the user
        const b = document.createElement('div');
        b.textContent = 'تنبيه: يبدو أن تنسيق الموقع لم يُحمّل. قم بعمل تحديث الصفحة (Ctrl+F5).';
        b.style.position = 'fixed';
        b.style.top = '0';
        b.style.left = '0';
        b.style.right = '0';
        b.style.background = '#ffcc00';
        b.style.color = '#000';
        b.style.padding = '8px 12px';
        b.style.textAlign = 'center';
        b.style.zIndex = 99999;
        document.documentElement.appendChild(b);
        setTimeout(()=> b.remove(), 6000);
    }
}
window.addEventListener('load', checkCssLoaded);

// Checkout functionality
document.getElementById('checkout-btn').addEventListener('click', function() {
    document.getElementById('checkout-section').style.display = 'block';
});

document.getElementById('checkout-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.getElementById('customer-name').value;
    const email = document.getElementById('customer-email').value;
    const address = document.getElementById('customer-address').value;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const items = cart.map(item => ({ productId: item.id, qty: item.quantity }));

    try {
        const response = await fetch('http://localhost:4000/api/checkout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ items, customer: { name, email, address } })
        });
        const data = await response.json();
        if (data.url) {
            window.location.href = data.url;
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
});
