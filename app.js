/* ============================================
   CUBACIGAR.COM — App.js — Page Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeroCarousel();
  initAccordion();
  initProductZoom();
  initFilterSidebar();
});

/* --- Hero Carousel --- */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('hero-dots');
  if (!slides.length || !dotsContainer) return;

  let current = 0;
  let interval;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    slides[current].classList.remove('active');
    dotsContainer.children[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsContainer.children[current].classList.add('active');
    resetTimer();
  }

  function resetTimer() {
    clearInterval(interval);
    interval = setInterval(() => goTo(current + 1), 6000);
  }

  const prev = document.getElementById('hero-prev');
  const next = document.getElementById('hero-next');
  if (prev) prev.addEventListener('click', () => goTo(current - 1));
  if (next) next.addEventListener('click', () => goTo(current + 1));

  resetTimer();
}

/* --- FAQ Accordion --- */
function initAccordion() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const content = item.querySelector('.accordion-content');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.accordion-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.accordion-content').style.maxHeight = null;
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/* --- Product Image Zoom --- */
function initProductZoom() {
  const zoomContainer = document.getElementById('product-zoom');
  if (!zoomContainer) return;

  const img = zoomContainer.querySelector('img');
  if (!img) return;

  zoomContainer.addEventListener('mousemove', (e) => {
    const rect = zoomContainer.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = 'scale(1.8)';
  });

  zoomContainer.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = 'center center';
  });
}

/* --- Filter Sidebar (Product List Page) --- */
function initFilterSidebar() {
  // Mobile filter toggle
  const filterToggle = document.getElementById('filter-toggle');
  const filterPanel = document.getElementById('filter-panel');
  const filterOverlay = document.getElementById('filter-overlay');
  const filterClose = document.getElementById('filter-close');

  if (filterToggle && filterPanel) {
    filterToggle.addEventListener('click', () => {
      filterPanel.classList.add('open');
      if (filterOverlay) filterOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (filterClose && filterPanel) {
    filterClose.addEventListener('click', closeFilter);
  }
  if (filterOverlay) {
    filterOverlay.addEventListener('click', closeFilter);
  }

  function closeFilter() {
    if (filterPanel) filterPanel.classList.remove('open');
    if (filterOverlay) filterOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // "Load More" expanders in filters
  document.querySelectorAll('.filter-expander').forEach(btn => {
    btn.addEventListener('click', () => {
      const list = btn.previousElementSibling;
      list.classList.toggle('expanded');
      btn.textContent = list.classList.contains('expanded') ? '− Show Less' : '+ Load More';
    });
  });
}

/* --- Quantity Stepper (Product Detail & Cart) --- */
document.addEventListener('click', (e) => {
  if (e.target.closest('.qty-minus')) {
    const stepper = e.target.closest('.qty-stepper');
    const val = stepper.querySelector('.qty-value');
    const n = parseInt(val.textContent);
    if (n > 1) val.textContent = n - 1;
  }
  if (e.target.closest('.qty-plus')) {
    const stepper = e.target.closest('.qty-stepper');
    const val = stepper.querySelector('.qty-value');
    val.textContent = parseInt(val.textContent) + 1;
  }
});
