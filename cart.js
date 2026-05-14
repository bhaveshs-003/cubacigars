/* ============================================
   CUBACIGAR.COM — Cart & Checkout System
   localStorage-backed, fully functional
   ============================================ */

const CubaCart = (() => {
  const STORAGE_KEY = 'cubacigar_cart';
  const FREE_SHIP_THRESHOLD = 99;

  // Product image cycle
  const PRODUCT_IMAGES = [
    'images/product-1.png',
    'images/product-2.png',
    'images/product-3.png',
    'images/product-4.png',
  ];

  function getImageForProduct(id) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash) + id.charCodeAt(i);
    return PRODUCT_IMAGES[Math.abs(hash) % PRODUCT_IMAGES.length];
  }

  // --- Storage Fallback for file:// ---
  let memoryCart = [];
  function getCart() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : memoryCart;
    } catch (e) {
      console.warn("Storage access failed, using memory fallback", e);
      return memoryCart;
    }
  }

  function saveCart(items) {
    memoryCart = items;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save to localStorage", e);
    }
    updateCartUI();
    dispatchCartEvent();
  }

  function dispatchCartEvent() {
    window.dispatchEvent(new CustomEvent('cart:updated'));
  }

  // --- Cart Operations ---
  function addItem(product) {
    const items = getCart();
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty += product.qty || 1;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        brand: product.brand || '',
        vitola: product.vitola || '',
        price: parseFloat(product.price),
        qty: product.qty || 1,
        image: product.image || getImageForProduct(product.id),
        aged: product.aged || false,
      });
    }
    saveCart(items);
    openCartDrawer();
    showAddedToast(product.name);
  }

  function removeItem(id) {
    const items = getCart().filter(i => i.id !== id);
    saveCart(items);
  }

  function updateQty(id, qty) {
    const items = getCart();
    const item = items.find(i => i.id === id);
    if (item) {
      item.qty = Math.max(1, qty);
      saveCart(items);
    }
  }

  function clearCart() {
    memoryCart = [];
    try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
    updateCartUI();
    dispatchCartEvent();
  }

  function getSubtotal() {
    return getCart().reduce((sum, i) => sum + (i.price * i.qty), 0);
  }

  function getCount() {
    return getCart().reduce((sum, i) => sum + i.qty, 0);
  }

  // --- UI Updates ---
  function updateCartUI() {
    // Badge count
    const countEl = document.getElementById('cart-count');
    const count = getCount();
    if (countEl) {
      countEl.textContent = count;
      countEl.style.display = count > 0 ? 'flex' : 'none';
    }

    // Cart drawer contents
    const itemsContainer = document.getElementById('cart-items');
    const items = getCart();
    if (!itemsContainer) return;

    if (items.length === 0) {
      itemsContainer.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--color-muted)">
          <p style="font-size:1rem;margin-bottom:0.5rem">Your cart is empty</p>
          <p style="font-size:0.875rem">Add some exceptional cigars to get started.</p>
        </div>`;
    } else {
      itemsContainer.innerHTML = items.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <img class="cart-item__image" src="${item.image}" alt="${item.name}" onerror="this.style.background='var(--color-bg-card)'">
          <div class="cart-item__details">
            <div class="cart-item__name">${item.name}</div>
            <div class="cart-item__vitola">${item.vitola}</div>
            <div class="cart-item__bottom">
              <div class="qty-stepper">
                <button class="qty-minus" data-id="${item.id}">−</button>
                <span class="qty-value">${item.qty}</span>
                <button class="qty-plus" data-id="${item.id}">+</button>
              </div>
              <div class="cart-item__price">$${(item.price * item.qty).toFixed(2)}</div>
            </div>
          </div>
          <button class="cart-item__remove" data-id="${item.id}" title="Remove" style="color:var(--color-muted);font-size:1.25rem;padding:0.25rem;cursor:pointer;background:none;border:none;position:absolute;top:0.5rem;right:0;line-height:1">×</button>
        </div>`).join('');
    }

    // Subtotal
    const subtotalEl = document.querySelector('.cart-subtotal__amount');
    const subtotal = getSubtotal();
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    // Shipping progress bar
    const fillEl = document.querySelector('.cart-shipping-bar__fill');
    const shipTextEl = document.querySelector('.cart-shipping-bar span');
    if (fillEl) {
      const pct = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
      fillEl.style.width = pct + '%';
    }
    if (shipTextEl) {
      if (subtotal >= FREE_SHIP_THRESHOLD) {
        shipTextEl.innerHTML = '✓ <strong style="color:var(--color-gold)">FREE SHIPPING</strong> unlocked!';
      } else {
        const remaining = (FREE_SHIP_THRESHOLD - subtotal).toFixed(2);
        shipTextEl.textContent = `Add $${remaining} more for FREE SHIPPING`;
      }
    }
  }

  // --- Toast notification ---
  function showAddedToast(name) {
    const existing = document.getElementById('cart-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.style.cssText = `
      position:fixed;bottom:2rem;right:2rem;z-index:10000;
      background:var(--color-bg-surface);border:1px solid var(--color-gold);
      border-radius:var(--border-radius);padding:1rem 1.5rem;
      font-family:var(--font-ui);font-size:0.8125rem;color:var(--color-cream);
      box-shadow:0 8px 32px rgba(0,0,0,0.4);
      display:flex;align-items:center;gap:0.75rem;
      animation:fadeUp 0.3s ease forwards;max-width:360px;
    `;
    toast.innerHTML = `<span style="color:var(--color-gold);font-size:1.25rem">✓</span> <span><strong>${name.substring(0, 40)}${name.length > 40 ? '…' : ''}</strong> added to cart</span>`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
  }

  // --- Cart event delegation ---
  function initCartEvents() {
    document.addEventListener('click', (e) => {
      // Qty buttons in cart drawer
      const minus = e.target.closest('.cart-item .qty-minus');
      const plus = e.target.closest('.cart-item .qty-plus');
      const remove = e.target.closest('.cart-item__remove');

      if (minus) {
        const id = minus.dataset.id;
        const item = getCart().find(i => i.id === id);
        if (item) updateQty(id, item.qty - 1);
      }
      if (plus) {
        const id = plus.dataset.id;
        const item = getCart().find(i => i.id === id);
        if (item) updateQty(id, item.qty + 1);
      }
      if (remove) {
        const id = remove.dataset.id;
        removeItem(id);
      }

      // "Add to Cart" clicks anywhere on the site
      const addBtn = e.target.closest('[data-add-to-cart]');
      if (addBtn) {
        e.preventDefault();
        
        // Find quantity if there's a stepper nearby (e.g. on product.html)
        let qty = parseInt(addBtn.dataset.productQty || '1');
        const stepper = addBtn.parentElement.querySelector('.qty-stepper');
        if (stepper) {
          const qtyVal = stepper.querySelector('.qty-value');
          if (qtyVal) qty = parseInt(qtyVal.textContent) || 1;
        }

        const product = {
          id: addBtn.dataset.productId || addBtn.dataset.addToCart,
          name: addBtn.dataset.productName || 'Premium Cigar',
          brand: addBtn.dataset.productBrand || '',
          vitola: addBtn.dataset.productVitola || '',
          price: addBtn.dataset.productPrice || '0',
          qty: qty,
          image: addBtn.dataset.productImage || '',
          aged: addBtn.dataset.productAged === 'true',
        };
        addItem(product);
      }
      
      // Global checkout button click
      const checkoutBtn = e.target.closest('.cart-drawer__footer .btn-gold');
      if (checkoutBtn) {
        if (getCart().length === 0) return;
        window.location.href = 'checkout.html';
      }
    });
  }

  // --- Cart drawer open/close ---
  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // --- Initialize ---
  function init() {
    if (window.CubaCartInitialized) return;
    window.CubaCartInitialized = true;
    
    initCartEvents();
    memoryCart = getCart(); // Load initial state
    
    // Update UI immediately and with a slight delay to ensure components.js is done
    updateCartUI();
    setTimeout(updateCartUI, 100);
    setTimeout(updateCartUI, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { addItem, removeItem, updateQty, clearCart, getCart, getSubtotal, getCount, getImageForProduct, PRODUCT_IMAGES };
})();
