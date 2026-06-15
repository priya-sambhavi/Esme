/* =============================================================
   MEERA JEWELS — Cart Logic
   cart.js  (loaded on every page after products.js)
   ============================================================= */

// ── CONFIGURATION — change these to go live ───────────────────
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // Replace with: 91 + 10-digit mobile number
const SHOP_NAME       = 'Meera Jewels';

// ── CART CLASS ────────────────────────────────────────────────
class Cart {
  constructor() {
    this._items = this._load();
    this._open  = false;
    this._allProducts = []; // populated once products load
    this._init();
  }

  // ── Persistence ──────────────────────────────────────────
  _load() {
    try {
      return JSON.parse(localStorage.getItem('meeraCart') || '[]');
    } catch { return []; }
  }

  _save() {
    try {
      localStorage.setItem('meeraCart', JSON.stringify(this._items));
    } catch { /* storage full, continue */ }
  }

  // ── Public API ───────────────────────────────────────────
  setProducts(products) {
    this._allProducts = products;
  }

  add(product) {
    const existing = this._items.find(i => i.id === product.id);
    if (existing) {
      existing.qty = Math.min(existing.qty + 1, 99);
    } else {
      this._items.push({
        id:        product.id,
        name:      product.name,
        price:     Number(product.price),
        photo:     product.photo,
        category:  product.category,
        qty:       1
      });
    }
    this._save();
    this._render();
    this.open();
    this._flashAdded(product.id);
  }

  remove(id) {
    this._items = this._items.filter(i => i.id !== id);
    this._save();
    this._render();
    if (this._items.length === 0) this._hideFab();
  }

  setQty(id, qty) {
    qty = parseInt(qty, 10);
    if (isNaN(qty) || qty <= 0) { this.remove(id); return; }
    const item = this._items.find(i => i.id === id);
    if (item) { item.qty = Math.min(qty, 99); this._save(); this._render(); }
  }

  get count()  { return this._items.reduce((s, i) => s + i.qty, 0); }
  get total()  { return this._items.reduce((s, i) => s + i.price * i.qty, 0); }
  get isEmpty(){ return this._items.length === 0; }

  open() {
    this._open = true;
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this._open = false;
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  // ── WhatsApp URL ─────────────────────────────────────────
  whatsappURL() {
    if (this.isEmpty) return null;
    let msg = `Namaste! I would like to place an order from *${SHOP_NAME}*:\n\n`;
    this._items.forEach(item => {
      const lineTotal = (item.price * item.qty).toLocaleString('en-IN');
      msg += `• ${item.qty}× ${item.name} — ₹${lineTotal}\n`;
    });
    msg += `\n*Total: ₹${this.total.toLocaleString('en-IN')}*`;
    msg += `\n\nKindly confirm availability. Thank you 🙏`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  // ── Rendering ─────────────────────────────────────────────
  _render() {
    this._renderBadges();
    this._renderItems();
    this._renderFooter();
    this._renderFab();
  }

  _renderBadges() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.count;
      el.style.display = this.count > 0 ? 'flex' : 'none';
    });
  }

  _renderItems() {
    const el = document.getElementById('cart-items');
    if (!el) return;

    if (this.isEmpty) {
      el.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <p class="cart-empty-title">Your cart is empty</p>
          <p class="cart-empty-sub">Add some beautiful pieces to get started!</p>
        </div>`;
      return;
    }

    el.innerHTML = this._items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.photo}" alt="${item.name}" class="cart-item-img" loading="lazy">
        <div class="cart-item-body">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-unit-price">₹${item.price.toLocaleString('en-IN')} each</p>
          <div class="cart-item-qty-row">
            <button class="qty-btn" onclick="cart.setQty('${item.id}', ${item.qty - 1})" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="cart.setQty('${item.id}', ${item.qty + 1})" aria-label="Increase quantity">+</button>
            <span class="cart-item-line-total">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
          </div>
        </div>
        <button class="cart-item-remove" onclick="cart.remove('${item.id}')" aria-label="Remove ${item.name}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>`).join('');
  }

  _renderFooter() {
    const footer  = document.getElementById('cart-footer');
    const totalEl = document.getElementById('cart-total');
    const waBtn   = document.getElementById('whatsapp-btn');

    if (!footer) return;

    if (this.isEmpty) {
      footer.hidden = true;
      return;
    }

    footer.hidden = false;
    if (totalEl) totalEl.textContent = '₹' + this.total.toLocaleString('en-IN');
    if (waBtn) {
      const url = this.whatsappURL();
      waBtn.href = url || '#';
      waBtn.setAttribute('aria-disabled', !url);
    }
  }

  _renderFab() {
    const fab      = document.getElementById('fab-cart');
    const fabCount = document.getElementById('fab-count');
    if (!fab) return;
    if (this.count > 0) {
      fab.style.display = 'flex';
      if (fabCount) fabCount.textContent = this.count;
    } else {
      fab.style.display = 'none';
    }
  }

  _hideFab() {
    const fab = document.getElementById('fab-cart');
    if (fab) fab.style.display = 'none';
  }

  _flashAdded(productId) {
    const btn = document.querySelector(`.product-card[data-id="${productId}"] .add-to-cart-btn`);
    if (!btn || btn.disabled) return;
    const orig = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.classList.add('added');
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('added');
      btn.disabled = false;
    }, 1500);
  }

  // ── Init event listeners ─────────────────────────────────
  _init() {
    // Run once DOM is ready
    const setup = () => {
      this._render();

      // Cart open/close via event delegation
      document.addEventListener('click', e => {
        if (e.target.closest('.cart-toggle')) {
          this._open ? this.close() : this.open();
        }
        if (e.target.closest('#cart-overlay')) this.close();
        if (e.target.closest('#cart-close'))   this.close();
        if (e.target.closest('#fab-cart'))      this.open();
      });

      // Close on Escape
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && this._open) this.close();
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }
  }
}

// ── Singleton cart instance (global) ─────────────────────────
const cart = new Cart();

// ── Global handler (called from product card HTML) ────────────
// Defined here so both index.html and catalog.html can use it.
// Requires _allProducts to be set via cart.setProducts() after loading.
function handleAddToCart(productId) {
  const product = cart._allProducts.find(p => p.id === productId);
  if (product) cart.add(product);
}
