/* ================================================================
   SHOP.CO — Main JavaScript (Complete E-commerce)
   ================================================================ */



// ================================================================
//  DATA STORE
// ================================================================
const PRODUCTS = [
    { id: 1, name: 'T-shirt with Tape Details', price: 120, oldPrice: null, image: '/images/product1.png', rating: 4.5, category: 'T-Shirts', style: 'Casual', colors: ['#000000', '#F50606'], sizes: ['Small', 'Medium', 'Large'], desc: 'This stylish t-shirt features unique tape details along the sleeves, crafted from premium cotton for all-day comfort.' },
    { id: 2, name: 'Skinny Fit Jeans', price: 240, oldPrice: 260, image: '/images/product2.png', rating: 3.5, discount: 20, category: 'Jeans', style: 'Casual', colors: ['#063AF5'], sizes: ['Medium', 'Large', 'X-Large'], desc: 'Classic skinny fit jeans with a modern wash. Stretchy denim blend for comfort and style.' },
    { id: 3, name: 'Checkered Shirt', price: 180, oldPrice: null, image: '/images/product3.png', rating: 4.5, category: 'Shirts', style: 'Formal', colors: ['#00C12B', '#F50606'], sizes: ['Small', 'Medium', 'Large', 'X-Large'], desc: 'A timeless checkered pattern shirt perfect for both casual and semi-formal occasions.' },
    { id: 4, name: 'Sleeve Striped T-shirt', price: 130, oldPrice: 160, image: '/images/product4.png', rating: 4.5, discount: 30, category: 'T-Shirts', style: 'Casual', colors: ['#F57906'], sizes: ['Small', 'Medium', 'Large'], desc: 'Eye-catching striped sleeves on a comfortable cotton tee. Perfect for everyday wear.' },
    { id: 5, name: 'Vertical Striped Shirt', price: 212, oldPrice: 232, image: '/images/product3.png', rating: 5.0, discount: 20, category: 'Shirts', style: 'Formal', colors: ['#00C12B', '#063AF5'], sizes: ['Medium', 'Large'], desc: 'Elegant vertical stripes on premium fabric. Ideal for office or evening events.' },
    { id: 6, name: 'Courage Graphic T-shirt', price: 145, oldPrice: null, image: '/images/product4.png', rating: 4.0, category: 'T-Shirts', style: 'Casual', colors: ['#F57906', '#000000'], sizes: ['Small', 'Medium', 'Large', 'X-Large'], desc: 'Bold graphic print that makes a statement. Soft and breathable fabric.' },
    { id: 7, name: 'Loose Fit Bermuda Shorts', price: 80, oldPrice: null, image: '/images/product2.png', rating: 3.0, category: 'Shorts', style: 'Gym', colors: ['#063AF5', '#000000'], sizes: ['Medium', 'Large', 'X-Large'], desc: 'Relaxed bermuda shorts perfect for workouts or casual outings.' },
    { id: 8, name: 'Faded Skinny Jeans', price: 210, oldPrice: null, image: '/images/product1.png', rating: 4.5, category: 'Jeans', style: 'Casual', colors: ['#063AF5'], sizes: ['Small', 'Medium', 'Large'], desc: 'Trendy faded wash skinny jeans with comfortable stretch fit.' },
    { id: 9, name: 'Gradient Graphic T-shirt', price: 145, oldPrice: null, image: '/images/product1.png', rating: 3.5, category: 'T-Shirts', style: 'Party', colors: ['#7D06F5', '#F506A4'], sizes: ['Small', 'Medium', 'Large'], desc: 'Vibrant gradient graphic design. Stand out at any party or event.' },
    { id: 10, name: 'Polo with Tipping Details', price: 180, oldPrice: null, image: '/images/product2.png', rating: 4.5, category: 'T-Shirts', style: 'Casual', colors: ['#000000', '#FFFFFF'], sizes: ['Medium', 'Large', 'X-Large'], desc: 'Classic polo with elegant tipping details on collar and sleeves.' },
    { id: 11, name: 'Black Striped T-shirt', price: 120, oldPrice: 150, image: '/images/product3.png', rating: 5.0, discount: 30, category: 'T-Shirts', style: 'Casual', colors: ['#000000'], sizes: ['Small', 'Medium', 'Large', 'X-Large'], desc: 'Minimalist black striped tee. Versatile wardrobe essential.' },
    { id: 12, name: 'One Life Graphic T-shirt', price: 260, oldPrice: 300, image: '/images/product1.png', rating: 4.5, discount: 40, category: 'T-Shirts', style: 'Party', colors: ['#000000', '#F50606'], sizes: ['Medium', 'Large'], desc: 'Premium graphic t-shirt with unique "One Life" design. Soft organic cotton.' },
];

const PROMO_CODES = { 'SHOP20': { discount: 20, type: 'percent' }, 'SAVE50': { discount: 50, type: 'fixed' }, 'WELCOME': { discount: 15, type: 'percent' } };

// ================================================================
//  LOCALSTORAGE HELPERS
// ================================================================
function getCart() { try { return JSON.parse(localStorage.getItem('shopco_cart')) || []; } catch { return []; } }
function saveCart(c) { localStorage.setItem('shopco_cart', JSON.stringify(c)); updateCartBadge(); }
function addToCart(product, qty = 1, size = 'Medium') {
    const cart = getCart();
    const ex = cart.find(i => i.id === product.id && i.size === size);
    if (ex) ex.qty += qty; else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty, size });
    saveCart(cart); return cart;
}
function updateCartBadge() {
    const total = getCart().reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('.cart-badge').forEach(b => { b.textContent = total; b.style.display = total > 0 ? 'flex' : 'none'; });
}
function getWishlist() { try { return JSON.parse(localStorage.getItem('shopco_wishlist')) || []; } catch { return []; } }
function saveWishlist(l) { localStorage.setItem('shopco_wishlist', JSON.stringify(l)); }
function toggleWishlist(id) { const l = getWishlist(); const i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.push(id); saveWishlist(l); return i === -1; }
function isInWishlist(id) { return getWishlist().includes(id); }

// Auth helpers
function getUser() { try { return JSON.parse(localStorage.getItem('shopco_user')); } catch { return null; } }
function saveUser(u) { localStorage.setItem('shopco_user', JSON.stringify(u)); }
function logout() { localStorage.removeItem('shopco_user'); window.location.href = '/login.html'; }
function getOrders() { try { return JSON.parse(localStorage.getItem('shopco_orders')) || []; } catch { return []; } }
function saveOrders(o) { localStorage.setItem('shopco_orders', JSON.stringify(o)); }

// ================================================================
//  TOAST
// ================================================================
function showToast(msg, type = 'success') {
    let c = document.getElementById('toastContainer');
    if (!c) { c = document.createElement('div'); c.id = 'toastContainer'; c.className = 'toast-container'; document.body.appendChild(c); }
    const t = document.createElement('div'); t.className = `toast toast-${type}`;
    const icons = { success: '✓', error: '✕', wishlist: '♥', info: 'ℹ' };
    t.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ'}</span><span class="toast-message">${msg}</span>`;
    c.appendChild(t); requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}

// ================================================================
//  STARS HELPER
// ================================================================
function starsHTML(r) { return '★'.repeat(Math.floor(r)) + (r % 1 ? '☆' : ''); }

// ================================================================
//  INIT — DOMContentLoaded
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initAuth();
    initMegaMenu();
    initSearch();
    initBackToTop();
    initProductPage();
    initCategoryPage();
    initCartPage();
    initCheckoutPage();
    initConfirmationPage();
    initWishlistPage();
    initAccountPage();
    initLoginPage();
    attachProductCardFeatures();
    initPromoBar();
    initMobileMenu();
    initTestimonials();
    initNewsletter();
    initFilterCollapse();
    initScrollAnimations();
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeQuickView(); });
});

// ================================================================
//  AUTH — Header state
// ================================================================
function initAuth() {
    const user = getUser();
    document.querySelectorAll('.header-actions').forEach(actions => {
        const accountLink = actions.querySelector('a[aria-label="Account"]');
        if (!accountLink) return;
        if (user) {
            accountLink.href = '/account.html';
            accountLink.innerHTML = `<span class="user-avatar-mini">${user.name.charAt(0).toUpperCase()}</span>`;
            // create dropdown
            const dd = document.createElement('div'); dd.className = 'user-dropdown';
            dd.innerHTML = `<div class="user-dropdown-header"><strong>${user.name}</strong><small>${user.email}</small></div>
        <a href="/account.html">👤 My Profile</a><a href="/account.html#orders">📦 My Orders</a>
        <a href="/wishlist.html">♥ Wishlist</a><hr/><a href="#" class="logout-link">🚪 Logout</a>`;
            accountLink.parentElement.style.position = 'relative';
            accountLink.parentElement.appendChild(dd);
            accountLink.addEventListener('mouseenter', () => dd.classList.add('active'));
            accountLink.parentElement.addEventListener('mouseleave', () => dd.classList.remove('active'));
            dd.querySelector('.logout-link').addEventListener('click', e => { e.preventDefault(); logout(); });
        } else {
            accountLink.href = '/login.html';
        }
    });
}

// ================================================================
//  LOGIN PAGE
// ================================================================
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (!loginForm) return;

    // Tab switching
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab === 'login' ? 'loginForm' : 'registerForm').classList.add('active');
        });
    });

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            input.type = input.type === 'password' ? 'text' : 'password';
            btn.textContent = input.type === 'password' ? '👁' : '🙈';
        });
    });

    // Login
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        if (!email || !password) return showToast('Please fill all fields', 'error');
        // Mock login
        const users = JSON.parse(localStorage.getItem('shopco_users') || '[]');
        const found = users.find(u => u.email === email);
        if (found && found.password === password) {
            saveUser({ name: found.name, email: found.email });
            showToast('Welcome back, ' + found.name + '!');
            setTimeout(() => window.location.href = '/', 800);
        } else if (found) {
            showToast('Incorrect password', 'error');
        } else {
            // Auto-login for demo
            saveUser({ name: email.split('@')[0], email });
            showToast('Welcome!');
            setTimeout(() => window.location.href = '/', 800);
        }
    });

    // Register
    registerForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const pw = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;
        if (!name || !email || !pw) return showToast('Please fill all fields', 'error');
        if (pw !== confirm) return showToast('Passwords do not match', 'error');
        if (pw.length < 8) return showToast('Password must be at least 8 characters', 'error');
        // Save user
        const users = JSON.parse(localStorage.getItem('shopco_users') || '[]');
        if (users.find(u => u.email === email)) return showToast('Email already registered', 'error');
        users.push({ name, email, password: pw });
        localStorage.setItem('shopco_users', JSON.stringify(users));
        saveUser({ name, email });
        showToast('Account created! Welcome, ' + name + '! 🎉');
        setTimeout(() => window.location.href = '/', 800);
    });
}

// ================================================================
//  DYNAMIC PRODUCT PAGE
// ================================================================
function initProductPage() {
    const productInfo = document.querySelector('.product-info h1');
    if (!productInfo) return;
    const params = new URLSearchParams(window.location.search);
    const pid = parseInt(params.get('id'));
    const product = pid ? PRODUCTS.find(p => p.id === pid) : null;

    if (product) {
        productInfo.textContent = product.name;
        document.title = product.name + ' - SHOP.CO';
        const priceEl = document.querySelector('.product-pricing');
        if (priceEl) priceEl.innerHTML = `<span class="price-current">$${product.price}</span>${product.oldPrice ? `<span class="price-original">$${product.oldPrice}</span><span class="discount-badge">-${product.discount}%</span>` : ''}`;
        const ratingEl = document.querySelector('.product-rating');
        if (ratingEl) ratingEl.innerHTML = `<span class="stars">${starsHTML(product.rating)}</span><span class="rating-text">${product.rating}/5</span>`;
        const descEl = document.querySelector('.product-desc');
        if (descEl) descEl.textContent = product.desc || 'Premium quality garment crafted for comfort and style.';
        const mainImg = document.getElementById('mainProductImage');
        if (mainImg) mainImg.src = product.image;
        const breadcrumb = document.querySelector('.breadcrumb .current');
        if (breadcrumb) breadcrumb.textContent = product.category || 'T-Shirts';

        // "You Might Also Like" — show different products
        const relatedGrid = document.querySelector('.products-section:last-of-type .products-grid');
        if (relatedGrid) {
            const related = PRODUCTS.filter(p => p.id !== product.id).sort(() => Math.random() - 0.5).slice(0, 4);
            relatedGrid.innerHTML = related.map(p => `
        <a href="/product.html?id=${p.id}" class="product-card">
          <div class="product-card-image"><img src="${p.image}" alt="${p.name}" /></div>
          <div class="product-card-info"><div class="product-card-name">${p.name}</div>
            <div class="product-card-rating"><span class="stars">${starsHTML(p.rating)}</span><span class="rating-text">${p.rating}/5</span></div>
            <div class="product-card-price"><span class="price-current">$${p.price}</span>${p.oldPrice ? `<span class="price-original">$${p.oldPrice}</span><span class="discount-badge">-${p.discount}%</span>` : ''}</div>
          </div></a>`).join('');
        }
    }

    // Add to cart from product page
    const addBtn = document.querySelector('.product-actions .btn-primary');
    if (addBtn) addBtn.addEventListener('click', e => {
        e.preventDefault();
        const p = product || { id: 99, name: productInfo.textContent, price: 260, image: '/images/product1.png' };
        const size = document.querySelector('.size-option.active')?.textContent || 'Large';
        const qty = parseInt(document.querySelector('.qty-value')?.textContent || '1');
        addToCart(p, qty, size);
        showToast(`${p.name} added to cart!`);
    });

    // Size + Color selectors
    document.querySelectorAll('.size-option').forEach(o => o.addEventListener('click', () => { o.closest('.size-options, .size-selector').querySelectorAll('.size-option').forEach(s => s.classList.remove('active')); o.classList.add('active'); }));
    document.querySelectorAll('.color-option').forEach(o => o.addEventListener('click', () => { o.closest('.color-options, .color-selector').querySelectorAll('.color-option').forEach(s => s.classList.remove('active')); o.classList.add('active'); }));

    // Quantity
    document.querySelectorAll('.quantity-selector').forEach(s => {
        const m = s.querySelector('.qty-minus'), p = s.querySelector('.qty-plus'), v = s.querySelector('.qty-value');
        if (m && p && v) { m.addEventListener('click', () => { if (parseInt(v.textContent) > 1) v.textContent = parseInt(v.textContent) - 1; }); p.addEventListener('click', () => v.textContent = parseInt(v.textContent) + 1); }
    });

    // Tabs
    document.querySelectorAll('.tab-header').forEach(h => h.addEventListener('click', () => {
        document.querySelectorAll('.tab-header').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        h.classList.add('active'); document.getElementById(h.dataset.tab)?.classList.add('active');
    }));

    // Image zoom
    const mainImg = document.getElementById('mainProductImage');
    const imgContainer = mainImg?.closest('.product-main-image');
    if (imgContainer) {
        imgContainer.addEventListener('mousemove', e => { const r = imgContainer.getBoundingClientRect(); mainImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; mainImg.style.transform = 'scale(1.8)'; });
        imgContainer.addEventListener('mouseleave', () => { mainImg.style.transform = 'scale(1)'; });
    }

    // Thumbnails
    document.querySelectorAll('.product-thumb').forEach(t => t.addEventListener('click', () => { document.querySelectorAll('.product-thumb').forEach(th => th.classList.remove('active')); t.classList.add('active'); if (mainImg) mainImg.src = t.dataset.img; }));
}

// ================================================================
//  CART PAGE — Dynamic from localStorage
// ================================================================
function initCartPage() {
    const cartContainer = document.querySelector('.cart-items');
    if (!cartContainer) return;
    renderCartPage();
}

function renderCartPage() {
    const cartContainer = document.querySelector('.cart-items');
    if (!cartContainer) return;
    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🛒</div><h2>Your Cart is Empty</h2><p>Looks like you haven't added anything yet.</p><a href="/category.html" class="btn btn-primary">Start Shopping</a></div>`;
        ['subtotal', 'discount', 'delivery', 'total'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '$0'; });
        return;
    }

    cartContainer.innerHTML = cart.map((item, i) => `
    <div class="cart-item" data-index="${i}">
      <div class="cart-item-image"><img src="${item.image}" alt="${item.name}" /></div>
      <div class="cart-item-details">
        <div class="cart-item-top">
          <div><div class="cart-item-name">${item.name}</div><div class="cart-item-meta">Size: ${item.size}</div></div>
          <button class="cart-item-delete" data-index="${i}">🗑️</button>
        </div>
        <div class="cart-item-bottom">
          <span class="cart-item-price">$${item.price}</span>
          <div class="cart-quantity"><button class="qty-minus" data-index="${i}">−</button><span class="qty-val">${item.qty}</span><button class="qty-plus" data-index="${i}">+</button></div>
        </div>
      </div>
    </div>`).join('');

    // Event listeners
    cartContainer.querySelectorAll('.qty-minus').forEach(b => b.addEventListener('click', () => { const cart = getCart(); const idx = parseInt(b.dataset.index); if (cart[idx].qty > 1) { cart[idx].qty--; saveCart(cart); renderCartPage(); } }));
    cartContainer.querySelectorAll('.qty-plus').forEach(b => b.addEventListener('click', () => { const cart = getCart(); const idx = parseInt(b.dataset.index); cart[idx].qty++; saveCart(cart); renderCartPage(); }));
    cartContainer.querySelectorAll('.cart-item-delete').forEach(b => b.addEventListener('click', () => { const cart = getCart(); cart.splice(parseInt(b.dataset.index), 1); saveCart(cart); renderCartPage(); showToast('Item removed', 'info'); }));

    updateCartSummary();
}

function updateCartSummary() {
    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const discount = Math.round(subtotal * 0.2);
    const delivery = subtotal > 500 ? 0 : 15;
    const total = subtotal - discount + delivery;
    const els = { subtotal: document.getElementById('subtotal'), discount: document.getElementById('discount'), delivery: document.getElementById('delivery'), total: document.getElementById('total') };
    if (els.subtotal) els.subtotal.textContent = `$${subtotal}`;
    if (els.discount) els.discount.textContent = `-$${discount}`;
    if (els.delivery) els.delivery.textContent = delivery > 0 ? `$${delivery}` : 'Free';
    if (els.total) els.total.textContent = `$${total}`;
}

// Promo code
document.addEventListener('DOMContentLoaded', () => {
    const promoBtn = document.getElementById('promoApply');
    const promoIn = document.getElementById('promoInput');
    if (promoBtn && promoIn) promoBtn.addEventListener('click', () => {
        const code = promoIn.value.trim().toUpperCase();
        if (PROMO_CODES[code]) { showToast(`Promo "${code}" applied!`); promoBtn.textContent = 'Applied ✓'; }
        else if (!code) showToast('Enter a promo code', 'error');
        else showToast(`Invalid code "${code}"`, 'error');
    });
});

// ================================================================
//  EXPOSE GLOBALS for main2.js
// ================================================================
window.PRODUCTS = PRODUCTS;
window.PROMO_CODES = PROMO_CODES;
window.getCart = getCart;
window.saveCart = saveCart;
window.addToCart = addToCart;
window.updateCartBadge = updateCartBadge;
window.getWishlist = getWishlist;
window.saveWishlist = saveWishlist;
window.toggleWishlist = toggleWishlist;
window.isInWishlist = isInWishlist;
window.getUser = getUser;
window.saveUser = saveUser;
window.logout = logout;
window.getOrders = getOrders;
window.saveOrders = saveOrders;
window.showToast = showToast;
window.starsHTML = starsHTML;
window.showQuickView = showQuickView;
window.closeQuickView = closeQuickView;
window.attachProductCardFeatures = attachProductCardFeatures;

/* ================================================================
   Part 2: Checkout, Wishlist, Account, Category, Mega Menu
   ================================================================ */


// ================================================================
//  CHECKOUT PAGE
// ================================================================
function initCheckoutPage() {
    const checkoutSection = document.querySelector('.checkout-section');
    if (!checkoutSection) return;

    const cart = getCart();
    const itemsList = document.getElementById('checkoutItems');
    if (itemsList) {
        itemsList.innerHTML = cart.map(i => `<div class="checkout-item"><img src="${i.image}" alt="" /><div><strong>${i.name}</strong><small>Size: ${i.size} × ${i.qty}</small></div><span>$${i.price * i.qty}</span></div>`).join('') || '<p>No items</p>';
    }

    // Calculate totals
    function calcTotals() {
        const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const delivery = document.querySelector('input[name="delivery"]:checked')?.value;
        const shipCost = delivery === 'express' ? 15 : delivery === 'overnight' ? 25 : 0;
        const tax = Math.round(subtotal * 0.08);
        const total = subtotal + shipCost + tax;
        const e = id => document.getElementById(id);
        if (e('checkSubtotal')) e('checkSubtotal').textContent = '$' + subtotal;
        if (e('checkShipping')) e('checkShipping').textContent = shipCost > 0 ? '$' + shipCost : 'Free';
        if (e('checkTax')) e('checkTax').textContent = '$' + tax;
        if (e('checkTotal')) e('checkTotal').textContent = '$' + total;
        return { subtotal, shipCost, tax, total };
    }
    calcTotals();
    document.querySelectorAll('input[name="delivery"]').forEach(r => r.addEventListener('change', () => {
        document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('active'));
        r.closest('.delivery-option').classList.add('active');
        calcTotals();
    }));

    // Step navigation
    function goToStep(n) {
        document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
        document.getElementById('step' + n)?.classList.add('active');
        document.querySelectorAll('.step-dot').forEach(d => { d.classList.toggle('active', parseInt(d.dataset.step) <= n); });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Step 1 → 2
    document.getElementById('shippingForm')?.addEventListener('submit', e => { e.preventDefault(); goToStep(2); });
    // Step 2 → 3
    document.getElementById('goToReview')?.addEventListener('click', () => {
        // Populate review
        const rs = document.getElementById('reviewShipping');
        if (rs) rs.innerHTML = `<p>${document.getElementById('shipFirst').value} ${document.getElementById('shipLast').value}</p><p>${document.getElementById('shipAddress').value}</p><p>${document.getElementById('shipCity').value}, ${document.getElementById('shipState').value} ${document.getElementById('shipZip').value}</p><p>${document.getElementById('shipPhone').value}</p>`;
        const rp = document.getElementById('reviewPayment');
        const activeTab = document.querySelector('.payment-tab.active');
        if (rp) rp.innerHTML = `<p>${activeTab?.textContent || 'Credit Card'}</p>`;
        const ri = document.getElementById('reviewItems');
        if (ri) ri.innerHTML = cart.map(i => `<div class="review-item"><img src="${i.image}" alt="" /><span>${i.name} × ${i.qty}</span><span>$${i.price * i.qty}</span></div>`).join('');
        goToStep(3);
    });
    document.getElementById('backToShipping')?.addEventListener('click', () => goToStep(1));
    document.getElementById('backToPayment')?.addEventListener('click', () => goToStep(2));
    document.querySelectorAll('.edit-link[data-goto]').forEach(l => l.addEventListener('click', () => goToStep(parseInt(l.dataset.goto))));

    // Payment tabs
    document.querySelectorAll('.payment-tab').forEach(tab => tab.addEventListener('click', () => {
        document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.payment-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('panel-' + tab.dataset.payment)?.classList.add('active');
    }));

    // Card number formatting
    document.getElementById('cardNumber')?.addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim(); });
    document.getElementById('cardExpiry')?.addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').replace(/^(.{2})/, '$1/').slice(0, 5); });

    // Place Order
    document.getElementById('placeOrder')?.addEventListener('click', () => {
        const totals = calcTotals();
        const orderId = 'SHOP-' + Date.now().toString().slice(-8);
        const order = {
            id: orderId, date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            items: [...cart], total: totals.total, status: 'processing',
            shipping: {
                name: document.getElementById('shipFirst')?.value + ' ' + document.getElementById('shipLast')?.value,
                address: document.getElementById('shipAddress')?.value, city: document.getElementById('shipCity')?.value,
                phone: document.getElementById('shipPhone')?.value
            },
            payment: document.querySelector('.payment-tab.active')?.textContent || 'Credit Card'
        };
        const orders = getOrders(); orders.push(order); saveOrders(orders);
        localStorage.setItem('shopco_last_order', JSON.stringify(order));
        saveCart([]); // Clear cart
        window.location.href = '/order-confirmation.html';
    });
}

// ================================================================
//  ORDER CONFIRMATION PAGE
// ================================================================
function initConfirmationPage() {
    const confCard = document.querySelector('.confirmation-card');
    if (!confCard) return;
    const order = JSON.parse(localStorage.getItem('shopco_last_order') || 'null');
    if (!order) return;

    document.getElementById('orderId').textContent = '#' + order.id;
    const cs = document.getElementById('confShipping');
    if (cs) cs.innerHTML = `<p>${order.shipping.name}</p><p>${order.shipping.address}</p><p>${order.shipping.city}</p>`;
    document.getElementById('confPayment').innerHTML = `<p>${order.payment}</p>`;
    const d = new Date(); d.setDate(d.getDate() + 7);
    document.getElementById('confDelivery').innerHTML = `<p>${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p><p>Standard Delivery</p>`;
    document.getElementById('confItems').innerHTML = order.items.map(i => `<div class="conf-item"><img src="${i.image}" alt="" /><span>${i.name} × ${i.qty}</span><span>$${i.price * i.qty}</span></div>`).join('');
    document.getElementById('confTotal').textContent = '$' + order.total;
}

// ================================================================
//  WISHLIST PAGE
// ================================================================
function initWishlistPage() {
    const grid = document.getElementById('wishlistGrid');
    if (!grid) return;
    const wishlist = getWishlist();
    const items = PRODUCTS.filter(p => wishlist.includes(p.id));
    const empty = document.getElementById('wishlistEmpty');

    if (items.length === 0) { grid.style.display = 'none'; if (empty) empty.style.display = 'flex'; document.getElementById('wishlistCount').textContent = '0 items'; return; }
    if (empty) empty.style.display = 'none'; grid.style.display = 'grid';
    document.getElementById('wishlistCount').textContent = items.length + ' items';

    grid.innerHTML = items.map(p => `
    <div class="wishlist-card" data-id="${p.id}">
      <div class="wishlist-card-image"><img src="${p.image}" alt="${p.name}" /><button class="wishlist-remove" data-id="${p.id}">✕</button></div>
      <div class="product-card-info"><div class="product-card-name">${p.name}</div>
        <div class="product-card-rating"><span class="stars">${starsHTML(p.rating)}</span><span class="rating-text">${p.rating}/5</span></div>
        <div class="product-card-price"><span class="price-current">$${p.price}</span>${p.oldPrice ? `<span class="price-original">$${p.oldPrice}</span>` : ''}</div>
      </div>
      <button class="btn btn-primary btn-full btn-sm wishlist-add-cart" data-id="${p.id}">Add to Cart</button>
    </div>`).join('');

    grid.querySelectorAll('.wishlist-remove').forEach(b => b.addEventListener('click', () => { toggleWishlist(parseInt(b.dataset.id)); initWishlistPage(); showToast('Removed from wishlist', 'info'); }));
    grid.querySelectorAll('.wishlist-add-cart').forEach(b => b.addEventListener('click', () => { const p = PRODUCTS.find(x => x.id === parseInt(b.dataset.id)); if (p) { addToCart(p); showToast(p.name + ' added to cart!'); } }));
}

// ================================================================
//  ACCOUNT PAGE
// ================================================================
function initAccountPage() {
    const sidebar = document.querySelector('.account-nav');
    if (!sidebar) return;
    const user = getUser();

    if (user) {
        const nameEl = document.getElementById('accountName'); if (nameEl) nameEl.textContent = user.name;
        const emailEl = document.getElementById('accountEmail'); if (emailEl) emailEl.textContent = user.email;
        const avatar = document.querySelector('.account-avatar'); if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();
    }

    // Tab switching
    sidebar.querySelectorAll('.account-nav-item:not(.logout)').forEach(item => item.addEventListener('click', e => {
        e.preventDefault();
        sidebar.querySelectorAll('.account-nav-item').forEach(i => i.classList.remove('active')); item.classList.add('active');
        document.querySelectorAll('.account-tab').forEach(t => t.classList.remove('active'));
        document.getElementById('tab-' + item.dataset.tab)?.classList.add('active');
    }));

    // Hash-based tab
    if (window.location.hash === '#orders') sidebar.querySelector('[data-tab="orders"]')?.click();

    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', e => { e.preventDefault(); logout(); });

    // Profile form
    document.getElementById('profileForm')?.addEventListener('submit', e => { e.preventDefault(); showToast('Profile updated!'); });
    document.getElementById('passwordForm')?.addEventListener('submit', e => { e.preventDefault(); showToast('Password changed!'); });

    // Wishlist in account — reuse logic
    const accGrid = document.getElementById('accountWishlistGrid');
    if (accGrid) {
        const wishlist = getWishlist();
        const items = PRODUCTS.filter(p => wishlist.includes(p.id));
        const empty = document.getElementById('accountWishlistEmpty');
        if (items.length === 0) { accGrid.style.display = 'none'; if (empty) empty.style.display = 'flex'; }
        else {
            if (empty) empty.style.display = 'none'; accGrid.style.display = 'grid';
            accGrid.innerHTML = items.map(p => `<a href="/product.html?id=${p.id}" class="product-card"><div class="product-card-image"><img src="${p.image}" alt="${p.name}" /></div><div class="product-card-info"><div class="product-card-name">${p.name}</div><div class="product-card-price"><span class="price-current">$${p.price}</span></div></div></a>`).join('');
        }
    }
}

// ================================================================
//  MEGA MENU
// ================================================================
function initMegaMenu() {
    document.querySelectorAll('.nav-links > a:first-child').forEach(link => {
        if (!link.textContent.includes('Shop')) return;
        link.setAttribute('href', '/category.html');
        let mega = link.parentElement.querySelector('.mega-menu');
        if (!mega) {
            mega = document.createElement('div'); mega.className = 'mega-menu';
            mega.innerHTML = `<div class="mega-menu-inner"><div class="mega-col"><h5>Categories</h5><a href="/category.html?cat=T-Shirts">T-Shirts</a><a href="/category.html?cat=Shirts">Shirts</a><a href="/category.html?cat=Jeans">Jeans</a><a href="/category.html?cat=Shorts">Shorts</a></div><div class="mega-col"><h5>Dress Style</h5><a href="/category.html?style=Casual">Casual</a><a href="/category.html?style=Formal">Formal</a><a href="/category.html?style=Party">Party</a><a href="/category.html?style=Gym">Gym</a></div><div class="mega-col"><h5>Quick Links</h5><a href="/category.html?sale=true">🔥 On Sale</a><a href="/category.html?new=true">✨ New Arrivals</a><a href="/category.html">📦 All Products</a></div></div>`;
            link.parentElement.style.position = 'relative';
            link.parentElement.appendChild(mega);
        }
        let timeout;
        link.addEventListener('mouseenter', () => { clearTimeout(timeout); mega.classList.add('active'); });
        link.addEventListener('mouseleave', () => { timeout = setTimeout(() => mega.classList.remove('active'), 200); });
        mega.addEventListener('mouseenter', () => clearTimeout(timeout));
        mega.addEventListener('mouseleave', () => { timeout = setTimeout(() => mega.classList.remove('active'), 200); });
    });
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
        const t = link.textContent.trim();
        if (t === 'On Sale') link.href = '/category.html?sale=true';
        else if (t === 'New Arrivals') link.href = '/category.html?new=true';
        else if (t === 'Brands') link.href = '/category.html?brand=true';
    });
}

// ================================================================
//  CATEGORY PAGE
// ================================================================
function initCategoryPage() {
    const grid = document.querySelector('.category-grid');
    if (!grid) return;
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get('cat'), paramStyle = params.get('style'), paramSale = params.get('sale'), paramNew = params.get('new');
    const pageTitle = document.querySelector('.category-products-header h2');
    const breadcrumbCur = document.querySelector('.breadcrumb .current');
    if (paramCat) { if (pageTitle) pageTitle.textContent = paramCat; if (breadcrumbCur) breadcrumbCur.textContent = paramCat; }
    else if (paramStyle) { if (pageTitle) pageTitle.textContent = paramStyle; if (breadcrumbCur) breadcrumbCur.textContent = paramStyle; }
    else if (paramSale) { if (pageTitle) pageTitle.textContent = 'On Sale'; if (breadcrumbCur) breadcrumbCur.textContent = 'On Sale'; }
    else if (paramNew) { if (pageTitle) pageTitle.textContent = 'New Arrivals'; if (breadcrumbCur) breadcrumbCur.textContent = 'New Arrivals'; }

    let currentPage = 1; const perPage = 9;
    function getFiltered() {
        let f = [...PRODUCTS];
        if (paramCat) f = f.filter(p => p.category === paramCat);
        if (paramStyle) f = f.filter(p => p.style === paramStyle);
        if (paramSale) f = f.filter(p => p.oldPrice);
        const activeCat = document.querySelector('.filter-item.active');
        if (activeCat) { const c = activeCat.querySelector('span')?.textContent; if (c) f = f.filter(p => p.category === c); }
        const pr = document.getElementById('priceRange'); if (pr) f = f.filter(p => p.price <= parseInt(pr.value));
        const colors = [...document.querySelectorAll('.color-filter.active')]; // skip complex color matching for now
        const sizes = [...document.querySelectorAll('.size-filter.active')].map(s => s.textContent);
        if (sizes.length) f = f.filter(p => p.sizes.some(ps => sizes.includes(ps)));
        const sort = document.querySelector('.sort-select');
        if (sort) { const v = sort.value; if (v === 'Price: Low to High') f.sort((a, b) => a.price - b.price); else if (v === 'Price: High to Low') f.sort((a, b) => b.price - a.price); else if (v === 'Newest') f.sort((a, b) => b.id - a.id); else f.sort((a, b) => b.rating - a.rating); }
        return f;
    }
    function render() {
        const f = getFiltered(), totalPages = Math.ceil(f.length / perPage), start = (currentPage - 1) * perPage;
        const page = f.slice(start, start + perPage);
        grid.innerHTML = page.length ? page.map(p => `<a href="/product.html?id=${p.id}" class="product-card" data-product-id="${p.id}"><div class="product-card-image"><img src="${p.image}" alt="${p.name}" /></div><div class="product-card-info"><div class="product-card-name">${p.name}</div><div class="product-card-rating"><span class="stars">${starsHTML(p.rating)}</span><span class="rating-text">${p.rating}/5</span></div><div class="product-card-price"><span class="price-current">$${p.price}</span>${p.oldPrice ? `<span class="price-original">$${p.oldPrice}</span><span class="discount-badge">-${p.discount}%</span>` : ''}</div></div></a>`).join('') : '<div style="grid-column:1/-1;text-align:center;padding:60px;color:rgba(0,0,0,0.4)"><h3>No products found</h3><p>Try adjusting filters</p></div>';
        const countEl = document.querySelector('.results-count');
        if (countEl) countEl.textContent = f.length > 0 ? `Showing ${start + 1}-${Math.min(start + perPage, f.length)} of ${f.length} Products` : 'No products found';
        const pag = document.querySelector('.pagination');
        if (pag && totalPages > 1) {
            let h = `<button class="prev" ${currentPage === 1 ? 'disabled' : ''}>← Previous</button>`;
            for (let i = 1; i <= totalPages; i++) h += `<button class="${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
            h += `<button class="next" ${currentPage === totalPages ? 'disabled' : ''}>Next →</button>`;
            pag.innerHTML = h;
            pag.querySelectorAll('button[data-page]').forEach(b => b.addEventListener('click', () => { currentPage = parseInt(b.dataset.page); render(); }));
            pag.querySelector('.prev')?.addEventListener('click', () => { if (currentPage > 1) { currentPage--; render(); } });
            pag.querySelector('.next')?.addEventListener('click', () => { if (currentPage < totalPages) { currentPage++; render(); } });
        } else if (pag) pag.innerHTML = '';
        attachProductCardFeatures();
    }

    document.querySelectorAll('.filter-item').forEach(i => { i.style.cursor = 'pointer'; i.addEventListener('click', () => { const sec = i.closest('.filter-section'); const was = i.classList.contains('active'); sec.querySelectorAll('.filter-item').forEach(x => x.classList.remove('active')); if (!was) i.classList.add('active'); currentPage = 1; render(); }); });
    document.querySelector('.sort-select')?.addEventListener('change', () => { currentPage = 1; render(); });
    const pr = document.getElementById('priceRange');
    if (pr) { let d; pr.addEventListener('input', () => { document.getElementById('priceValue').textContent = '$' + pr.value; clearTimeout(d); d = setTimeout(() => { currentPage = 1; render(); }, 300); }); }
    document.querySelectorAll('.size-filter').forEach(s => s.addEventListener('click', () => { s.classList.toggle('active'); currentPage = 1; render(); }));
    document.querySelectorAll('.color-filter').forEach(c => c.addEventListener('click', () => { c.classList.toggle('active'); currentPage = 1; render(); }));
    render();
}

// ================================================================
//  SHARED UI HELPERS
// ================================================================
function initSearch() {
    document.querySelectorAll('.search-bar input, .mobile-search').forEach(input => {
        const wrap = input.closest('.search-bar') || input.parentElement;
        let dd = wrap.querySelector('.search-dropdown');
        if (!dd) { dd = document.createElement('div'); dd.className = 'search-dropdown'; wrap.style.position = 'relative'; wrap.appendChild(dd); }
        input.addEventListener('input', () => {
            const q = input.value.trim().toLowerCase();
            if (q.length < 2) { dd.classList.remove('active'); return; }
            const r = PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).slice(0, 5);
            dd.innerHTML = r.length ? r.map(p => `<a href="/product.html?id=${p.id}" class="search-result-item"><img src="${p.image}" alt="" /><div class="search-result-info"><div class="search-result-name">${p.name}</div><div class="search-result-price">$${p.price}</div></div></a>`).join('') : '<div class="search-no-results">No products found</div>';
            dd.classList.add('active');
        });
        input.addEventListener('blur', () => setTimeout(() => dd.classList.remove('active'), 200));
    });
}

function initBackToTop() {
    const btn = document.createElement('button'); btn.className = 'back-to-top'; btn.innerHTML = '↑'; document.body.appendChild(btn);
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initPromoBar() {
    const close = document.getElementById('closePromo'), bar = document.getElementById('promoBar');
    if (close && bar) close.addEventListener('click', () => { bar.style.transform = 'translateY(-100%)'; bar.style.opacity = '0'; setTimeout(() => bar.style.display = 'none', 300); });
}

function initMobileMenu() {
    const toggle = document.getElementById('menuToggle'), nav = document.getElementById('mobileNav');
    if (toggle && nav) toggle.addEventListener('click', () => { nav.classList.toggle('open'); toggle.textContent = nav.classList.contains('open') ? '✕' : '☰'; });
}

function initTestimonials() {
    const track = document.getElementById('testimonialsTrack'), prev = document.getElementById('testimPrev'), next = document.getElementById('testimNext');
    if (!track) return;
    let pos = 0; const w = 400;
    next?.addEventListener('click', () => { pos = Math.min(pos + w, track.scrollWidth - track.parentElement.offsetWidth); track.style.transform = `translateX(-${pos}px)`; });
    prev?.addEventListener('click', () => { pos = Math.max(pos - w, 0); track.style.transform = `translateX(-${pos}px)`; });
}

function initNewsletter() {
    document.querySelectorAll('.newsletter-form').forEach(f => f.addEventListener('submit', e => {
        e.preventDefault(); const email = f.querySelector('input[type="email"]');
        if (!email?.value?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return showToast('Enter a valid email', 'error');
        showToast('Subscribed! 🎉'); email.value = '';
    }));
}

function initFilterCollapse() {
    document.querySelectorAll('.filter-section h4').forEach(h => { h.style.cursor = 'pointer'; h.addEventListener('click', () => h.closest('.filter-section').classList.toggle('open')); });
}

function attachProductCardFeatures() {
    document.querySelectorAll('.product-card').forEach(card => {
        const name = card.querySelector('.product-card-name')?.textContent;
        const product = PRODUCTS.find(p => p.name === name);
        if (!product) return;
        const imgWrap = card.querySelector('.product-card-image');
        if (!imgWrap || imgWrap.dataset.enhanced) return;
        imgWrap.dataset.enhanced = 'true'; imgWrap.style.position = 'relative';
        const heart = document.createElement('button'); heart.className = `wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`; heart.innerHTML = '♥';
        heart.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); const added = toggleWishlist(product.id); heart.classList.toggle('active', added); showToast(added ? 'Added to wishlist' : 'Removed from wishlist', 'wishlist'); });
        imgWrap.appendChild(heart);
        const overlay = document.createElement('div'); overlay.className = 'product-card-overlay';
        overlay.innerHTML = `<button class="overlay-btn quick-view-btn" title="Quick View">👁</button><button class="overlay-btn add-cart-btn" title="Add to Cart">🛒</button>`;
        imgWrap.appendChild(overlay);
        overlay.querySelector('.quick-view-btn').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); showQuickView(product); });
        overlay.querySelector('.add-cart-btn').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); addToCart(product); showToast(product.name + ' added to cart!'); });
    });
}

function showQuickView(p) {
    let m = document.getElementById('quickViewModal');
    if (!m) { m = document.createElement('div'); m.id = 'quickViewModal'; m.className = 'modal-overlay'; document.body.appendChild(m); }
    m.innerHTML = `<div class="modal-content quick-view-modal"><button class="modal-close" id="closeQV">✕</button><div class="quick-view-body"><div class="quick-view-image"><img src="${p.image}" alt="" /></div><div class="quick-view-info"><h2>${p.name}</h2><div class="product-card-rating"><span class="stars">${starsHTML(p.rating)}</span><span class="rating-text">${p.rating}/5</span></div><div class="product-card-price" style="margin:16px 0"><span class="price-current">$${p.price}</span>${p.oldPrice ? `<span class="price-original">$${p.oldPrice}</span>` : ''}</div><p style="color:rgba(0,0,0,0.6);line-height:1.7">${p.desc || 'Premium quality.'}</p><div style="display:flex;gap:12px;margin-top:20px"><button class="btn btn-primary quick-add-cart" style="flex:1">Add to Cart</button></div><a href="/product.html?id=${p.id}" style="display:inline-block;margin-top:12px;font-weight:600;text-decoration:underline">View Full Details →</a></div></div></div>`;
    m.classList.add('active'); document.body.style.overflow = 'hidden';
    m.querySelector('#closeQV').addEventListener('click', closeQuickView);
    m.addEventListener('click', e => { if (e.target === m) closeQuickView(); });
    m.querySelector('.quick-add-cart').addEventListener('click', () => { addToCart(p); showToast(p.name + ' added to cart!'); closeQuickView(); });
}
function closeQuickView() { const m = document.getElementById('quickViewModal'); if (m) { m.classList.remove('active'); document.body.style.overflow = ''; } }

function initScrollAnimations() {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; obs.unobserve(e.target); } }), { threshold: 0.1 });
    document.querySelectorAll('.products-section, .browse-style, .testimonials, .newsletter').forEach(s => { s.style.opacity = '0'; s.style.transform = 'translateY(30px)'; s.style.transition = 'opacity 0.6s ease, transform 0.6s ease'; obs.observe(s); });
}
