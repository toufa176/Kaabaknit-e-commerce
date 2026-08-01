 /* Kaaba Knit Apparel — shared storefront behaviour */
(() => {
  'use strict';

  const WHATSAPP = '8801815420635';
  const PHONE = '+8801815420635';
  const CATALOG = [
    { id: 1, name: 'Classic Ribbed Knit Panjabi', bn: 'ক্লাসিক রিবড নিট পাঞ্জাবি', category: 'apparel', type: 'Panjabi', price: 1290, oldPrice: 1610, badge: '35% ছাড়' },
    { id: 2, name: 'Comfort Fit Knit Kurti', bn: 'কমফোর্ট ফিট নিট কুর্তি', category: 'apparel', type: 'Kurti', price: 990, oldPrice: 1250, badge: 'নতুন' },
    { id: 3, name: 'Everyday Knit Set', bn: 'এভরিডে নিট সেট', category: 'apparel', type: 'Knit set', price: 1450, oldPrice: 1800 },
    { id: 4, name: 'Winter Knit Abaya', bn: 'উইন্টার নিট আবায়া', category: 'apparel', type: 'Abaya', price: 1850, oldPrice: 2300, badge: 'হট' },
    { id: 5, name: 'Soft Touch Knit Kurti', bn: 'সফট টাচ নিট কুর্তি', category: 'apparel', type: 'Kurti', price: 850, oldPrice: 1050 },
    { id: 6, name: 'Formal Knit Panjabi', bn: 'ফরমাল নিট পাঞ্জাবি', category: 'apparel', type: 'Panjabi', price: 1590, oldPrice: 1990, badge: 'নতুন' },
    { id: 7, name: 'Two-Piece Knit Coord Set', bn: 'টু-পিস নিট কো-অর্ড সেট', category: 'apparel', type: 'Knit set', price: 1690, oldPrice: 2100 },
    { id: 8, name: 'Premium Winter Abaya', bn: 'প্রিমিয়াম উইন্টার আবায়া', category: 'apparel', type: 'Abaya', price: 2150, oldPrice: 2650, badge: 'হট' },
    { id: 9, name: 'USB Rechargeable Mini Fan', bn: 'ইউএসবি রিচার্জেবল মিনি ফ্যান', category: 'electronics', type: 'Electronics', price: 690, oldPrice: 850, badge: 'নতুন' },
    { id: 10, name: 'LED Desk Lamp', bn: 'এলইডি ডেস্ক ল্যাম্প', category: 'electronics', type: 'Electronics', price: 990, oldPrice: 1200 },
    { id: 11, name: 'Arabic Calligraphy Gift Frame', bn: 'আরবি ক্যালিগ্রাফি গিফট ফ্রেম', category: 'gift', type: 'Gift item', price: 790, oldPrice: 990 },
    { id: 12, name: 'Premium Gift Box', bn: 'প্রিমিয়াম গিফট বক্স', category: 'gift', type: 'Gift item', price: 1190, oldPrice: 1450, badge: 'জনপ্রিয়' }
  ];
  const currency = value => `৳${Number(value).toLocaleString('en-US')}`;
  const productImages = {
    1: ['images/Black%20%26%20white%20grameen%20check.jpeg', 'images/black%20and%20white%20grameen%20check%20trouser.jpeg', 'images/black%26white%20gramen%20check.jpeg'],
    2: ['images/black%26%20White%20strip%20trouser.jpeg', 'images/black%26white%20strip%20trouser.jpeg', 'images/black%26white%20strip%20trousers.jpeg'],
    3: ['images/blue%20trouser.jpeg', 'images/blue%20Trouser%20%282%29.jpeg', 'images/blue%20trouser%20back%20pocket.jpeg'],
    4: ['images/navy%20blue%20trouser.jpeg'],
    5: ['images/women%20flare%20pant%20white.jpeg'],
    6: ['images/detachable%20collar%20black.jpeg', 'images/detachable%20collar%20green.jpeg', 'images/detachable%20collar%20maroon.jpeg', 'images/detachable%20collar%20navy.jpeg', 'images/detachable%20collar%20white.jpeg'],
    7: ['images/caligraphy%202.jpeg', 'images/caligraphy%203.jpeg', 'images/calligraphy%204.jpeg', 'images/caligraphy%205.jpeg'],
    8: ['images/black%26%20White%20strip%20trouserss.jpeg'],
  };
  const productImage = (id, index = 0) => (productImages[id] || [])[index] || (productImages[id] || [])[0];
  const escapeHtml = value => String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  const getCart = () => { try { return JSON.parse(localStorage.getItem('kka-cart') || '[]'); } catch { return []; } };
  const saveCart = cart => localStorage.setItem('kka-cart', JSON.stringify(cart));
  const product = id => CATALOG.find(item => item.id === Number(id));

  function toast(message) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.append(el); }
    el.textContent = message; el.classList.add('show'); clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2800);
  }
  window.showToast = toast;

  function addToCart(item, quantity = 1, variant = '') {
    const cart = getCart();
    const key = `${item.id}:${variant}`;
    const existing = cart.find(line => line.key === key);
    if (existing) existing.quantity += quantity;
    else cart.push({ key, id: item.id, name: item.name, price: item.price, quantity, variant });
    saveCart(cart); updateCartUI(); toast('পণ্যটি অর্ডার লিস্টে যোগ হয়েছে / Added to your order');
  }

  function cartTotal() { return getCart().reduce((sum, line) => sum + line.price * line.quantity, 0); }
  function updateCartUI() {
    const cart = getCart(), count = cart.reduce((sum, line) => sum + line.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = count);
    const lines = document.getElementById('kka-cart-lines');
    if (!lines) return;
    lines.innerHTML = cart.length ? cart.map(line => `<li><span><strong>${line.name}</strong><small>${line.variant || 'Standard'} × ${line.quantity}</small></span><span>${currency(line.price * line.quantity)} <button type="button" class="cart-remove" data-cart-remove="${line.key}" aria-label="Remove ${line.name}">×</button></span></li>`).join('') : '<li class="cart-empty">আপনার অর্ডার লিস্ট খালি / Your order list is empty.</li>';
    document.getElementById('kka-cart-total').textContent = currency(cartTotal());
    document.querySelectorAll('[data-cart-remove]').forEach(button => button.addEventListener('click', () => {
      saveCart(getCart().filter(line => line.key !== button.dataset.cartRemove)); updateCartUI();
    }));
  }

  function setupFloatingActions() {
    document.body.insertAdjacentHTML('beforeend', `<div class="quick-actions" aria-label="Quick contact"><a class="quick-action quick-cart" href="#kka-cart" aria-label="View selected products">🛒<span data-cart-count>0</span></a><a class="quick-action quick-whatsapp" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">✆</a><a class="quick-action quick-call" href="tel:${PHONE}" aria-label="Call ${PHONE}">☎</a></div><aside class="cart-drawer" id="kka-cart" aria-label="Selected products"><div class="cart-drawer-head"><strong>আপনার অর্ডার / Your order</strong><a href="#" class="cart-close" aria-label="Close order list">×</a></div><ul id="kka-cart-lines"></ul><div class="cart-total"><span>Subtotal</span><strong id="kka-cart-total">৳0</strong></div><a class="btn btn-primary btn-block" href="product.html#order-panel">চেকআউটে যান / Checkout</a></aside>`);
    document.querySelector('.quick-cart').addEventListener('click', event => { event.preventDefault(); document.getElementById('kka-cart').classList.add('open'); });
    document.querySelector('.cart-close').addEventListener('click', event => { event.preventDefault(); document.getElementById('kka-cart').classList.remove('open'); });
    updateCartUI();
  }

  function setupMenuAndCountdown() {
    document.querySelector('.menu-toggle')?.addEventListener('click', () => document.querySelector('.nav-links')?.classList.toggle('open'));
    const targets = document.querySelectorAll('[data-countdown]');
    if (!targets.length) return;
    const tick = () => { const end = new Date(); end.setHours(23, 59, 59, 999); const seconds = Math.max(0, Math.floor((end - Date.now()) / 1000)); const h = String(Math.floor(seconds / 3600)).padStart(2, '0'), m = String(Math.floor(seconds % 3600 / 60)).padStart(2, '0'), s = String(seconds % 60).padStart(2, '0'); targets.forEach(el => { el.querySelector('.cd-h')?.replaceChildren(h); el.querySelector('.cd-m')?.replaceChildren(m); el.querySelector('.cd-s')?.replaceChildren(s); }); };
    tick(); setInterval(tick, 1000);
  }

  function setupShop() {
    const grid = document.getElementById('product-grid'); if (!grid) return;
    const count = document.getElementById('product-count'); const filters = document.querySelectorAll('[data-category-filter]');
    const render = () => { const selected = [...filters].filter(input => input.checked).map(input => input.value); const items = CATALOG.filter(item => !selected.length || selected.includes(item.category));
      grid.innerHTML = items.map(item => `<article class="card product-card" data-category="${item.category}"><a href="product.html?id=${item.id}" class="product-card-link"><div class="card-media">${item.badge ? `<span class="badge">${item.badge}</span>` : ''}${productImage(item.id) ? `<img src="${productImage(item.id)}" alt="${escapeHtml(item.name)}" loading="lazy">` : '<span>Product photo coming soon</span>'}</div><div class="card-body"><h3>${item.name}</h3><span class="bn-name">${item.bn}</span><div class="price-row"><span class="price">${currency(item.price)}</span><span class="price-old">${currency(item.oldPrice)}</span></div><div class="stars">★★★★★</div></div></a><button type="button" class="btn btn-outline add-product" data-add-product="${item.id}">+ অর্ডার লিস্টে যোগ করুন</button></article>`).join('');
      count.textContent = `${items.length}টি পণ্য দেখাচ্ছে / Showing ${items.length} products`;
      grid.querySelectorAll('[data-add-product]').forEach(button => button.addEventListener('click', () => addToCart(product(button.dataset.addProduct))));
    };
    filters.forEach(input => input.addEventListener('change', render)); render();
  }

  function setupProduct() {
    const panel = document.getElementById('order-panel'); if (!panel) return;
    const id = new URLSearchParams(location.search).get('id') || 1; const item = product(id) || product(1);
    const title = document.querySelector('.pd-title'); if (title) title.innerHTML = `${item.name}<span class="bn">${item.bn}</span>`;
    const price = document.querySelector('.pd-price'); if (price) price.innerHTML = `${currency(item.price)} <span class="old">${currency(item.oldPrice)}</span>`;
    panel.dataset.price = item.price;
    const photos = productImages[item.id] || [];
    const galleryMain = document.querySelector('.gallery-main');
    const galleryThumbs = document.querySelector('.gallery-thumbs');
    if (galleryMain && galleryThumbs && photos.length) {
      const showPhoto = index => { galleryMain.innerHTML = `<img src="${productImage(item.id, index)}" alt="${escapeHtml(item.name)}">`; galleryThumbs.querySelectorAll('[data-photo]').forEach(thumb => thumb.classList.toggle('active', Number(thumb.dataset.photo) === index)); };
      galleryThumbs.innerHTML = photos.map((_, index) => `<div class="${index === 0 ? 'active' : ''}" data-photo="${index}" role="button" tabindex="0" aria-label="View photo ${index + 1}"><img src="${productImage(item.id, index)}" alt=""></div>`).join('');
      galleryThumbs.querySelectorAll('[data-photo]').forEach(thumb => { const choose = () => showPhoto(Number(thumb.dataset.photo)); thumb.addEventListener('click', choose); thumb.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(); } }); });
      showPhoto(0);
    }
    const apparelOptions = document.querySelectorAll('.option-group');
    if (item.category !== 'apparel') apparelOptions.forEach(group => group.style.display = 'none');
    let quantity = 1, selectedSize = document.querySelector('.size-pill.active')?.textContent.trim() || 'L', selectedColor = document.querySelector('.swatch.active')?.dataset.color || 'Green';
    const qtyDisplay = document.getElementById('qty-display');
    const refreshQty = () => { if (qtyDisplay) qtyDisplay.textContent = quantity; };
    document.getElementById('qty-plus')?.addEventListener('click', () => { quantity = Math.min(10, quantity + 1); refreshQty(); });
    document.getElementById('qty-minus')?.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); refreshQty(); });
    document.querySelectorAll('.size-pill').forEach(el => el.addEventListener('click', () => { document.querySelectorAll('.size-pill').forEach(pill => pill.classList.remove('active')); el.classList.add('active'); selectedSize = el.textContent.trim(); }));
    document.querySelectorAll('.swatch[data-color]').forEach(el => el.addEventListener('click', () => { document.querySelectorAll('.swatch[data-color]').forEach(swatch => swatch.classList.remove('active')); el.classList.add('active'); selectedColor = el.dataset.color; document.getElementById('selected-color-label').textContent = el.dataset.colorBn || selectedColor; }));
    const addButton = document.createElement('button'); addButton.type = 'button'; addButton.className = 'btn btn-outline btn-lg'; addButton.textContent = '+ আরও পণ্য যোগ করুন / Add to order';
    document.querySelector('.order-actions')?.prepend(addButton);
    addButton.addEventListener('click', () => addToCart(item, quantity, `${selectedSize} / ${selectedColor}`));
    const note = document.createElement('div'); note.className = 'field'; note.innerHTML = '<label for="field-notes">অতিরিক্ত নির্দেশনা / Order note (optional)</label><textarea id="field-notes" rows="3" maxlength="500" placeholder="রং, ডেলিভারি বা অন্য কোনো বিশেষ অনুরোধ লিখুন"></textarea>';
    document.getElementById('field-address')?.closest('.field')?.insertAdjacentElement('afterend', note);
    const summary = document.querySelector('.order-summary');
    const renderCheckout = () => { const cart = getCart(); const current = { key: `checkout:${item.id}:${selectedSize}/${selectedColor}`, id: item.id, name: item.name, price: item.price, quantity, variant: `${selectedSize} / ${selectedColor}` }; const orderLines = cart.length ? cart : [current]; const area = document.getElementById('field-area')?.value === 'outside' ? 130 : 70; const subtotal = orderLines.reduce((sum, line) => sum + line.price * line.quantity, 0); if (summary) summary.innerHTML = `<div class="checkout-lines">${orderLines.map(line => `<div class="row"><span>${line.name} × ${line.quantity}</span><span>${currency(line.price * line.quantity)}</span></div>`).join('')}</div><div class="row"><span>ডেলিভারি চার্জ / Delivery</span><span>${currency(area)}</span></div><div class="row total"><span>সর্বমোট / Total</span><span>${currency(subtotal + area)}</span></div>`; };
    document.getElementById('field-area')?.addEventListener('change', renderCheckout); renderCheckout();
    document.getElementById('place-order-btn')?.addEventListener('click', () => { const name = document.getElementById('field-name'), phone = document.getElementById('field-phone'), address = document.getElementById('field-address'), notes = document.getElementById('field-notes'); if (![name, phone, address].every(field => field.value.trim())) return toast('নাম, ফোন ও পূর্ণ ঠিকানা দিন / Please complete the required fields'); if (!/^01\d{9}$/.test(phone.value.trim())) return toast('সঠিক ১১ সংখ্যার ফোন নম্বর দিন / Enter a valid 11-digit phone number'); const cart = getCart(); if (!cart.length) addToCart(item, quantity, `${selectedSize} / ${selectedColor}`); document.getElementById('order-form-view')?.classList.add('hide'); document.getElementById('order-confirm-view')?.classList.add('show'); document.getElementById('confirm-order-id').textContent = `KKA-${Math.floor(100000 + Math.random() * 900000)}`; document.getElementById('confirm-name').textContent = name.value.trim(); document.getElementById('confirm-phone').textContent = phone.value.trim(); document.getElementById('confirm-address').textContent = address.value.trim(); document.getElementById('confirm-variant').textContent = getCart().map(line => `${line.name} × ${line.quantity}`).join(', '); document.getElementById('confirm-total').textContent = currency(cartTotal() + (document.getElementById('field-area').value === 'outside' ? 130 : 70)); const existingNote = document.getElementById('confirm-note-row'); if (notes.value.trim()) { if (existingNote) existingNote.remove(); document.getElementById('confirm-address').closest('.row').insertAdjacentHTML('afterend', `<div class="row" id="confirm-note-row"><span>নির্দেশনা / Note</span><strong></strong></div>`); document.querySelector('#confirm-note-row strong').textContent = notes.value.trim(); } else existingNote?.remove(); toast('অর্ডার প্রস্তুত হয়েছে / Order is ready for confirmation'); });
  }

  function setupReviews() {
    const summary = document.querySelector('.rating-summary'); if (!summary) return;
    const storageKey = 'kka-customer-reviews';
    const getReviews = () => { try { return JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { return []; } };
    const saveReviews = reviews => localStorage.setItem(storageKey, JSON.stringify(reviews));
    summary.insertAdjacentHTML('afterend', `<section class="customer-review-section" aria-labelledby="customer-review-title"><div class="section-head"><span class="tag-eyebrow">Share your experience</span><h2 class="heading-stitch" id="customer-review-title">আপনার রিভিউ লিখুন / Write a review</h2></div><form class="customer-review-form" id="customer-review-form"><input type="hidden" id="review-edit-id"><div class="field"><label for="review-name">নাম / Your name</label><input id="review-name" required maxlength="60" placeholder="আপনার নাম লিখুন"></div><div class="field"><label for="review-rating">রেটিং / Rating</label><select id="review-rating" required><option value="5">★★★★★ — 5</option><option value="4">★★★★☆ — 4</option><option value="3">★★★☆☆ — 3</option><option value="2">★★☆☆☆ — 2</option><option value="1">★☆☆☆☆ — 1</option></select></div><div class="field"><label for="review-text">রিভিউ / Review</label><textarea id="review-text" required minlength="10" maxlength="500" rows="4" placeholder="পণ্যের মান ও সার্ভিস সম্পর্কে লিখুন"></textarea></div><div class="review-form-actions"><button type="submit" class="btn btn-primary">রিভিউ প্রকাশ করুন / Publish review</button><button type="button" id="review-cancel-edit" class="btn btn-outline" hidden>বাতিল / Cancel</button></div></form><div id="customer-reviews" class="grid grid-3" aria-live="polite"></div></section>`);
    const form = document.getElementById('customer-review-form'), name = document.getElementById('review-name'), rating = document.getElementById('review-rating'), text = document.getElementById('review-text'), editId = document.getElementById('review-edit-id'), cancel = document.getElementById('review-cancel-edit'), list = document.getElementById('customer-reviews');
    const reset = () => { form.reset(); editId.value = ''; cancel.hidden = true; form.querySelector('[type="submit"]').textContent = 'রিভিউ প্রকাশ করুন / Publish review'; };
    const render = () => { const reviews = getReviews(); list.innerHTML = reviews.length ? reviews.map(review => `<article class="review-card customer-review"><div class="review-top"><div class="avatar">${escapeHtml(review.name.slice(0, 1).toUpperCase())}</div><div><div class="review-name">${escapeHtml(review.name)}<span class="bn">আপনার রিভিউ / Your review</span></div><div class="stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div></div></div><p></p><div class="review-actions"><button type="button" class="review-edit" data-review-edit="${review.id}">Edit</button><button type="button" class="review-delete" data-review-delete="${review.id}">Delete</button></div></article>`).join('') : '<p class="small no-customer-reviews">আপনার লেখা রিভিউ এখানে দেখা যাবে / Your published reviews will appear here.</p>';
      reviews.forEach(review => { const card = list.querySelector(`[data-review-edit="${review.id}"]`)?.closest('.customer-review'); if (card) card.querySelector('p').textContent = review.text; });
      list.querySelectorAll('[data-review-edit]').forEach(button => button.addEventListener('click', () => { const review = getReviews().find(item => item.id === button.dataset.reviewEdit); if (!review) return; name.value = review.name; rating.value = review.rating; text.value = review.text; editId.value = review.id; cancel.hidden = false; form.querySelector('[type="submit"]').textContent = 'রিভিউ আপডেট করুন / Update review'; form.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
      list.querySelectorAll('[data-review-delete]').forEach(button => button.addEventListener('click', () => { const review = getReviews().find(item => item.id === button.dataset.reviewDelete); if (!review || !confirm(`Delete your review, ${review.name}?`)) return; saveReviews(getReviews().filter(item => item.id !== review.id)); reset(); render(); toast('রিভিউটি মুছে ফেলা হয়েছে / Review deleted'); }));
    };
    form.addEventListener('submit', event => { event.preventDefault(); const reviews = getReviews(); const record = { id: editId.value || `review-${Date.now()}`, name: name.value.trim(), rating: Number(rating.value), text: text.value.trim() }; const index = reviews.findIndex(item => item.id === record.id); if (index >= 0) reviews[index] = record; else reviews.unshift(record); saveReviews(reviews); reset(); render(); toast(index >= 0 ? 'রিভিউ আপডেট হয়েছে / Review updated' : 'রিভিউ প্রকাশ হয়েছে / Review published'); });
    cancel.addEventListener('click', reset); render();
  }

  document.addEventListener('DOMContentLoaded', () => { setupMenuAndCountdown(); setupFloatingActions(); setupShop(); setupProduct(); setupReviews(); });
})();
