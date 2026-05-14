/* ============================================
   CUBACIGAR.COM — Shared Components
   ============================================ */

// SVG Icons (inline, Lucide-style thin stroke)
const ICONS = {
  phone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.16 12.84 19.79 19.79 0 0 1 2.09 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.68 2.36a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.76.32 1.55.55 2.36.68A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  cart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  chevronLeft: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  chevronRight: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  x: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  facebook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>`,
  youtube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  truck: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
  award: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  clock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
};

/**
 * Injects the header into #site-header
 */
function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.innerHTML = `
    <div class="header-utility">
      <div class="container">
        <div class="header-utility__left">
          <a href="tel:9413106027" class="phone-link">${ICONS.phone} 941.310.6027</a>
          <a href="https://lp.constantcontactpages.com/su/DTiyXqo" target="_blank" rel="noopener">${ICONS.mail} Subscribe</a>
        </div>
        <div class="header-utility__right">
          <a href="login.html">${ICONS.user} Login</a>
          <a href="register.html">Register</a>
        </div>
      </div>
    </div>
    <div class="header-main">
      <div class="container">
        <a href="index.html" class="header-logo">
          <div>
            <div class="header-logo__text">CUBACIGAR</div>
            <div class="header-logo__tagline">EST. 1995 &middot; MASTER TOBACCONIST</div>
          </div>
        </a>
        <nav class="main-nav" aria-label="Main navigation">
          <ul class="main-nav__list">
            <li class="main-nav__item"><a href="index.html" class="main-nav__link">Home</a></li>
            <li class="main-nav__item"><a href="about.html" class="main-nav__link">About Us</a></li>
            <li class="main-nav__item">
              <a href="product_list.html" class="main-nav__link">Cigars <span class="caret">▾</span></a>
              <div class="mega-dropdown" id="mega-dropdown">
                <div class="mega-dropdown__col">
                  <div class="mega-dropdown__title">Shop</div>
                  <a href="product_list.html" class="mega-dropdown__link">All Cigars</a>
                  <a href="product_list.html?new=1" class="mega-dropdown__link">Certified Aged Cigars</a>
                  <a href="product_list.html?featured=1" class="mega-dropdown__link">Sales &amp; Deals</a>
                </div>
                <div class="mega-dropdown__col">
                  <div class="mega-dropdown__title">Top Brands</div>
                  <a href="product_list.html?product_brand=R%26D+Cigars" class="mega-dropdown__link">R&amp;D Cigars</a>
                  <a href="product_list.html?product_brand=Tatuaje" class="mega-dropdown__link">Tatuaje</a>
                  <a href="product_list.html?product_brand=Padr%C3%B3n" class="mega-dropdown__link">Padrón</a>
                  <a href="product_list.html?product_brand=Arturo+Fuente" class="mega-dropdown__link">Arturo Fuente</a>
                  <a href="product_list.html?product_brand=La+Flor+Dominicana" class="mega-dropdown__link">La Flor Dominicana</a>
                  <a href="product_list.html?product_brand=Foundation+Cigar+Co." class="mega-dropdown__link">Foundation Cigar Co.</a>
                  <a href="product_list.html?product_brand=PG+Cigars" class="mega-dropdown__link">PG Cigars</a>
                  <a href="product_list.html?product_brand=Dunbarton+Tobacco+%26+Trust" class="mega-dropdown__link">Dunbarton Tobacco &amp; Trust</a>
                </div>
                <div class="mega-dropdown__col">
                  <div class="mega-dropdown__title">Line</div>
                  <a href="product_list.html?line=PA%2FCT+Broadleaf+Capa+Especial" class="mega-dropdown__link">PA/CT Broadleaf Capa Especial</a>
                  <a href="product_list.html?line=Havana+VI" class="mega-dropdown__link">Havana VI</a>
                  <a href="product_list.html?line=Family+Reserve" class="mega-dropdown__link">Family Reserve</a>
                  <a href="product_list.html?line=1964+Anniversary+Series" class="mega-dropdown__link">1964 Anniversary Series</a>
                  <a href="product_list.html?line=1926+Serie" class="mega-dropdown__link">1926 Serie</a>
                  <a href="product_list.html?line=Padr%C3%B3n+Series" class="mega-dropdown__link">Padrón Series</a>
                </div>
              </div>
            </li>
            <li class="main-nav__item"><a href="product_list.html?new=1" class="main-nav__link">Certified Aged</a></li>
            <li class="main-nav__item"><a href="product_list.html?featured=1" class="main-nav__link">Sales &amp; Deals</a></li>
            <li class="main-nav__item"><a href="contact.html" class="main-nav__link">Contact Us</a></li>
          </ul>
        </nav>
        <div class="header-cart">
          <button class="header-cart__btn" id="cart-toggle" aria-label="Open cart">
            ${ICONS.cart}
            <span class="header-cart__count" id="cart-count">0</span>
          </button>
          <button class="hamburger" id="hamburger" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Injects the footer into #site-footer
 */
function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
    <div class="footer-warning">
      We do not sell to anyone under 21 years of age. No cigarettes, vape, or e-cigs — Premium cigars only.
    </div>
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="footer-col__logo">CUBACIGAR</div>
            <p class="footer-col__tagline">A curated collection of aged, boutique and extraordinary cigars by a Certified Master Tobacconist.</p>
            <address class="footer-col__address">
              ALTOC, Inc.<br>
              4123 Peachland Blvd. C4#457<br>
              Port Charlotte, FL 33954<br>
              <a href="tel:9413106027" style="color:var(--color-gold)">941.310.6027</a><br>
              <a href="mailto:Jorge@cubacigar.com" style="color:var(--color-gold)">Jorge@cubacigar.com</a>
            </address>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <a href="product_list.html" class="footer-col__link">All Cigars</a>
            <a href="product_list.html?new=1" class="footer-col__link">Certified Aged Cigars</a>
            <a href="product_list.html?featured=1" class="footer-col__link">Sales &amp; Deals</a>
          </div>
          <div class="footer-col">
            <h4>Information</h4>
            <a href="about.html" class="footer-col__link">About Us</a>
            <a href="faq.html" class="footer-col__link">Mail Order FAQ</a>
            <a href="contact.html" class="footer-col__link">Contact Us</a>
            <a href="#" class="footer-col__link">Privacy Policy &amp; Terms</a>
          </div>
          <div class="footer-col">
            <h4>Tobacconist University</h4>
            <a href="https://tobacconistuniversity.org/faq.php" target="_blank" class="footer-col__link">Tobacconist FAQ</a>
            <a href="https://tobacconistuniversity.org/glossary.php" target="_blank" class="footer-col__link">Glossary</a>
            <a href="https://tobacconistuniversity.org/certification.php" target="_blank" class="footer-col__link">Get Certified</a>
            <a href="https://cigarschool.tobacconistuniversity.org/courses/cigars-101" target="_blank" class="footer-col__link">Cigars 101</a>
          </div>
          <div class="footer-col footer-col--newsletter">
            <h4>Newsletter</h4>
            <p style="font-size:0.8125rem;color:var(--color-muted);margin-bottom:var(--space-md);line-height:1.6">Subscribe for exclusive aged releases and boutique cigar alerts.</p>
            <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Thank you for subscribing!'); this.reset();">
              <input type="email" placeholder="your@email.com" class="input-field" required style="padding:0.6rem 0.8rem;font-size:0.875rem;margin-bottom:var(--space-sm)">
              <button type="submit" class="btn btn-gold btn-sm btn-block">SUBSCRIBE</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-social">
      <a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
      <a href="https://www.youtube.com" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>
      <a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <span>&copy; ${new Date().getFullYear()} ALTOC, Inc. All rights reserved.</span>
        <span>You must be 21+ to purchase. ID verification required.</span>
      </div>
    </div>
  `;
}

/**
 * Age Gate Modal
 */
function renderAgeGate() {
  const isVerified = 
    document.cookie.includes('age_verified=true') || 
    localStorage.getItem('age_verified') === 'true' ||
    sessionStorage.getItem('age_session_verified') === 'true';

  if (isVerified) return;

  const gate = document.createElement('div');
  gate.className = 'age-gate';
  gate.id = 'age-gate';
  gate.innerHTML = `
    <div class="age-gate__card">
      <div class="age-gate__logo">CUBACIGAR</div>
      <p class="age-gate__headline">"The Finest Aged Cigars, Curated by a Master Tobacconist"</p>
      <div class="age-gate__actions">
        <button class="btn btn-gold btn-lg" id="age-yes">I AM 21 OR OLDER</button>
        <button class="btn btn-outline btn-lg" id="age-no">I AM NOT</button>
      </div>
      <label class="age-gate__remember" style="display:flex;align-items:center;justify-content:center;gap:0.5rem;margin-top:var(--space-md);font-family:var(--font-ui);font-size:0.8125rem;cursor:pointer">
        <input type="checkbox" id="age-remember"> Remember me
      </label>
      <p class="age-gate__disclaimer">
        You must be at least 21 years of age to enter this site. By clicking "I AM 21 OR OLDER" you confirm you meet the minimum age requirement.
      </p>
    </div>
  `;
  document.body.prepend(gate);
  document.body.style.overflow = 'hidden';

  document.getElementById('age-yes').addEventListener('click', () => {
    const remember = document.getElementById('age-remember').checked;
    
    // Always set session verification
    try { sessionStorage.setItem('age_session_verified', 'true'); } catch(e) {}
    
    if (remember) {
      // Set long-term persistence
      try { localStorage.setItem('age_verified', 'true'); } catch(e) {}
      document.cookie = 'age_verified=true; max-age=' + (365 * 24 * 60 * 60) + '; path=/';
    } else {
      // Session-only cookie
      document.cookie = 'age_verified=true; path=/';
    }

    gate.style.opacity = '0';
    setTimeout(() => { gate.remove(); document.body.style.overflow = ''; }, 300);
  });

  document.getElementById('age-no').addEventListener('click', () => {
    window.location.href = 'https://www.google.com';
  });
}

/**
 * Cart Drawer
 */
function renderCartDrawer() {
  const overlay = document.createElement('div');
  overlay.className = 'cart-overlay';
  overlay.id = 'cart-overlay';
  document.body.appendChild(overlay);

  const drawer = document.createElement('div');
  drawer.className = 'cart-drawer';
  drawer.id = 'cart-drawer';
  drawer.innerHTML = `
    <div class="cart-drawer__header">
      <span class="cart-drawer__title">Your Cart</span>
      <button class="cart-drawer__close" id="cart-close">${ICONS.x}</button>
    </div>
    <div class="cart-drawer__items" id="cart-items">
      <div style="text-align:center;padding:3rem 1rem;color:var(--color-muted)">
        <p style="font-size:1rem;margin-bottom:0.5rem">Your cart is empty</p>
        <p style="font-size:0.875rem">Add some exceptional cigars to get started.</p>
      </div>
    </div>
    <div class="cart-drawer__footer">
      <div class="cart-shipping-bar">
        <span>FREE SHIPPING on orders over $99</span>
        <div class="cart-shipping-bar__progress"><div class="cart-shipping-bar__fill" style="width:0%"></div></div>
      </div>
      <div class="cart-subtotal">
        <span>Subtotal</span>
        <span class="cart-subtotal__amount">$0.00</span>
      </div>
      <button class="btn btn-gold btn-block btn-lg">PROCEED TO CHECKOUT</button>
    </div>
  `;
  document.body.appendChild(drawer);

  overlay.addEventListener('click', closeCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
}

function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/**
 * Mobile Nav Drawer
 */
function renderMobileNav() {
  const overlay = document.createElement('div');
  overlay.className = 'mobile-nav__overlay';
  overlay.id = 'mobile-overlay';
  document.body.appendChild(overlay);

  const nav = document.createElement('div');
  nav.className = 'mobile-nav';
  nav.id = 'mobile-nav';
  nav.innerHTML = `
    <button class="mobile-nav__close" id="mobile-close">${ICONS.x}</button>
    <a href="index.html" class="mobile-nav__link">Home</a>
    <a href="about.html" class="mobile-nav__link">About Us</a>
    <a href="product_list.html" class="mobile-nav__link">All Cigars</a>
    <div class="mobile-nav__subnav">
      <a href="product_list.html?new=1" class="mobile-nav__link">Certified Aged Cigars</a>
      <a href="product_list.html?featured=1" class="mobile-nav__link">Sales &amp; Deals</a>
    </div>
    <div class="mobile-nav__subnav" style="margin-bottom:0.5rem">
      <a href="product_list.html?product_brand=R%26D+Cigars" class="mobile-nav__link">R&amp;D Cigars</a>
      <a href="product_list.html?product_brand=Tatuaje" class="mobile-nav__link">Tatuaje</a>
      <a href="product_list.html?product_brand=Padr%C3%B3n" class="mobile-nav__link">Padrón</a>
      <a href="product_list.html?product_brand=Arturo+Fuente" class="mobile-nav__link">Arturo Fuente</a>
      <a href="product_list.html?product_brand=La+Flor+Dominicana" class="mobile-nav__link">La Flor Dominicana</a>
      <a href="product_list.html?product_brand=Foundation+Cigar+Co." class="mobile-nav__link">Foundation Cigar Co.</a>
      <a href="product_list.html?product_brand=PG+Cigars" class="mobile-nav__link">PG Cigars</a>
      <a href="product_list.html?product_brand=Dunbarton+Tobacco+%26+Trust" class="mobile-nav__link">Dunbarton Tobacco &amp; Trust</a>
    </div>
    <a href="contact.html" class="mobile-nav__link">Contact Us</a>
    <a href="login.html" class="mobile-nav__link">Login</a>
    <a href="register.html" class="mobile-nav__link">Register</a>
    <a href="https://lp.constantcontactpages.com/su/DTiyXqo" target="_blank" class="mobile-nav__link">Subscribe</a>
  `;
  document.body.appendChild(nav);

  const close = () => {
    nav.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };
  overlay.addEventListener('click', close);
  document.getElementById('mobile-close').addEventListener('click', close);
}

/**
 * Intersection Observer for fade-up animations
 */
function initFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

/**
 * Init all shared components
 */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  renderAgeGate();
  renderCartDrawer();
  renderMobileNav();

  // Cart toggle
  setTimeout(() => {
    const cartToggle = document.getElementById('cart-toggle');
    if (cartToggle) cartToggle.addEventListener('click', openCart);

    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        document.getElementById('mobile-nav').classList.toggle('open');
        document.getElementById('mobile-overlay').classList.toggle('open');
        document.body.style.overflow = document.getElementById('mobile-nav').classList.contains('open') ? 'hidden' : '';
      });
    }
  }, 50);

  // Load cart script dynamically if not present
  if (!document.querySelector('script[src="cart.js"]')) {
    const s = document.createElement('script');
    s.src = 'cart.js';
    document.head.appendChild(s);
  }

  // Fade-up animations
  initFadeUp();
});
