/* KKA — shared front-end behaviour (prototype only, no real backend) */

/* ---------- Mobile menu ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }
});

/* ---------- Countdown timers (data-countdown="HH:MM:SS" style, resets daily) ---------- */
function startCountdowns() {
  const els = document.querySelectorAll('[data-countdown]');
  if (!els.length) return;

  function endOfWindow() {
    // Ends at the next 11:59:59 PM local time — simple recurring "today's offer" countdown
    const d = new Date();
    d.setHours(23, 59, 59, 0);
    if (d.getTime() < Date.now()) d.setDate(d.getDate() + 1);
    return d;
  }
  const end = endOfWindow();

  function tick() {
    const diff = Math.max(0, end.getTime() - Date.now());
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    els.forEach(el => {
      const hh = el.querySelector('.cd-h'), mm = el.querySelector('.cd-m'), ss = el.querySelector('.cd-s');
      if (hh) hh.textContent = h;
      if (mm) mm.textContent = m;
      if (ss) ss.textContent = s;
    });
  }
  tick();
  setInterval(tick, 1000);
}
document.addEventListener('DOMContentLoaded', startCountdowns);

/* ---------- Toast ---------- */
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- Occasionally ticking "sold" counters (social proof, prototype only) ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-sold-count]').forEach(el => {
    let base = parseInt(el.getAttribute('data-sold-count'), 10) || 0;
    el.textContent = base;
    setInterval(() => {
      if (Math.random() < 0.4) {
        base += 1;
        el.textContent = base;
      }
    }, 9000);
  });
});

/* =========================================================
   PRODUCT PAGE — options, gallery, inline order → confirmation
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const productForm = document.getElementById('order-panel');
  if (!productForm) return;

  /* Gallery thumb switch */
  document.querySelectorAll('.gallery-thumbs div').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.gallery-thumbs div').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const mainLabel = document.querySelector('.gallery-main span');
      if (mainLabel) mainLabel.textContent = thumb.getAttribute('data-label') || mainLabel.textContent;
    });
  });

  /* Color swatches */
  let selectedColor = null;
  document.querySelectorAll('.swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      selectedColor = sw.getAttribute('data-color');
      const label = document.getElementById('selected-color-label');
      if (label) label.textContent = sw.getAttribute('data-color-bn') || selectedColor;
    });
  });

  /* Size pills */
  let selectedSize = null;
  document.querySelectorAll('.size-pill').forEach(p => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.size-pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      selectedSize = p.textContent.trim();
    });
  });

  /* Quantity */
  let qty = 1;
  const qtyDisplay = document.getElementById('qty-display');
  document.getElementById('qty-plus')?.addEventListener('click', () => {
    qty = Math.min(qty + 1, 10);
    qtyDisplay.textContent = qty;
    updateSummary();
  });
  document.getElementById('qty-minus')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    qtyDisplay.textContent = qty;
    updateSummary();
  });

  /* Payment option pills */
  document.querySelectorAll('.pay-opt').forEach(p => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.pay-opt').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
    });
  });

  const unitPrice = parseInt(productForm.getAttribute('data-price'), 10) || 0;
  const deliveryInside = 70, deliveryOutside = 130;

  function updateSummary() {
    const areaEl = document.getElementById('field-area');
    const delivery = areaEl && areaEl.value === 'outside' ? deliveryOutside : deliveryInside;
    const subtotal = unitPrice * qty;
    const total = subtotal + delivery;
    const sEl = document.getElementById('sum-subtotal');
    const dEl = document.getElementById('sum-delivery');
    const tEl = document.getElementById('sum-total');
    if (sEl) sEl.textContent = '৳' + subtotal;
    if (dEl) dEl.textContent = '৳' + delivery;
    if (tEl) tEl.textContent = '৳' + total;
  }
  document.getElementById('field-area')?.addEventListener('change', updateSummary);
  updateSummary();

  /* ---- Order submit: swap the SAME panel from form -> confirmation ---- */
  const orderBtn = document.getElementById('place-order-btn');
  const formView = document.getElementById('order-form-view');
  const confirmView = document.getElementById('order-confirm-view');

  orderBtn?.addEventListener('click', () => {
    const name = document.getElementById('field-name');
    const phone = document.getElementById('field-phone');
    const address = document.getElementById('field-address');

    if (!name.value.trim() || !phone.value.trim() || !address.value.trim()) {
      showToast('অনুগ্রহ করে সব ঘর পূরণ করুন / Please fill in all fields');
      [name, phone, address].forEach(f => {
        if (!f.value.trim()) f.style.borderColor = 'var(--lava-600)';
      });
      return;
    }
    if (!/^0\d{10}$/.test(phone.value.trim())) {
      showToast('সঠিক ফোন নম্বর দিন (০১XXXXXXXXX) / Enter a valid phone number');
      phone.style.borderColor = 'var(--lava-600)';
      return;
    }

    const areaEl = document.getElementById('field-area');
    const delivery = areaEl.value === 'outside' ? deliveryOutside : deliveryInside;
    const subtotal = unitPrice * qty;
    const total = subtotal + delivery;
    const orderId = 'KKA-' + Math.floor(100000 + Math.random() * 899999);

    document.getElementById('confirm-order-id').textContent = orderId;
    document.getElementById('confirm-name').textContent = name.value.trim();
    document.getElementById('confirm-phone').textContent = phone.value.trim();
    document.getElementById('confirm-address').textContent = address.value.trim();
    document.getElementById('confirm-variant').textContent =
      (selectedSize || '-') + ' / ' + (document.getElementById('selected-color-label')?.textContent || '-') + '  ×' + qty;
    document.getElementById('confirm-total').textContent = '৳' + total;

    formView.classList.add('hide');
    confirmView.classList.add('show');
    confirmView.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('অর্ডার সফল হয়েছে! / Order placed successfully!');
  });

  document.getElementById('order-again-btn')?.addEventListener('click', () => {
    confirmView.classList.remove('show');
    formView.classList.remove('hide');
  });

  /* ---- Sticky mobile order bar shows after hero scrolls past ---- */
  const mobileBar = document.querySelector('.mobile-order-bar');
  const anchor = document.querySelector('.product-detail');
  if (mobileBar && anchor) {
    document.body.classList.add('has-mobile-bar');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => mobileBar.classList.toggle('active', !e.isIntersecting));
    }, { threshold: 0.05 });
    obs.observe(anchor);
    document.getElementById('mobile-order-jump')?.addEventListener('click', () => {
      document.getElementById('order-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});
