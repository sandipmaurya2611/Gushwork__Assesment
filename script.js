/**
 * Mangalam HDPE Pipes - Product Page
 * Vanilla JavaScript for interactive functionality
 */


document.addEventListener('DOMContentLoaded', () => {
  initImageCarousel();
  initImageZoom();
  initFAQ();
  initProcessTabs();
  initHorizontalCarousels();
  initMobileNav();
  initForms();
});

/* ============ IMAGE CAROUSEL ============ */

/* Main product image carousel with thumbnail navigation */
function initImageCarousel() {
  const mainImage = document.getElementById('mainImage');
  const thumbs = document.querySelectorAll('.carousel__thumb');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  // Product images array (local assets)
  const images = [
    'assets/images/pipe1.jpg',
    'assets/images/pipe2.jpg',
    'assets/images/pipe3.jpg',
    'assets/images/pipe4.jpg',
    'assets/images/pipe5.jpg'
  ];

  let currentIndex = 0;

  function goToImage(index) {
    currentIndex = (index + images.length) % images.length;
    mainImage.src = images[currentIndex];

    // Update thumbnail active state
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentIndex);
    });
  }

  // Thumbnail clicks
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      goToImage(parseInt(thumb.dataset.index));
    });
  });

  // Arrow navigation
  prevBtn.addEventListener('click', () => goToImage(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToImage(currentIndex + 1));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToImage(currentIndex - 1);
    if (e.key === 'ArrowRight') goToImage(currentIndex + 1);
  });
}

/* ============ IMAGE ZOOM ============ */
/* On hovering the main carousel image, shows a zoomed preview
   with a lens indicator on the original image */
function initImageZoom() {
  const carouselMain = document.getElementById('carouselMain');
  const mainImage = document.getElementById('mainImage');
  const zoomLens = document.getElementById('zoomLens');
  const zoomPreview = document.getElementById('zoomPreview');

  const ZOOM_FACTOR = 2.5;

  carouselMain.addEventListener('mouseenter', () => {
    zoomLens.style.display = 'block';
    zoomPreview.style.display = 'block';
    zoomPreview.style.backgroundImage = `url(${mainImage.src})`;
  });

  carouselMain.addEventListener('mouseleave', () => {
    zoomLens.style.display = 'none';
    zoomPreview.style.display = 'none';
  });

  carouselMain.addEventListener('mousemove', (e) => {
    const rect = carouselMain.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position the lens
    const lensW = zoomLens.offsetWidth;
    const lensH = zoomLens.offsetHeight;
    let lensX = x - lensW / 2;
    let lensY = y - lensH / 2;

    // Clamp lens position within image bounds
    lensX = Math.max(0, Math.min(lensX, rect.width - lensW));
    lensY = Math.max(0, Math.min(lensY, rect.height - lensH));

    zoomLens.style.left = lensX + 'px';
    zoomLens.style.top = lensY + 'px';

    // Calculate background position for zoom preview
    const bgW = rect.width * ZOOM_FACTOR;
    const bgH = rect.height * ZOOM_FACTOR;
    const bgX = -(lensX * ZOOM_FACTOR) + (zoomPreview.offsetWidth / 2 - lensW * ZOOM_FACTOR / 2);
    const bgY = -(lensY * ZOOM_FACTOR) + (zoomPreview.offsetHeight / 2 - lensH * ZOOM_FACTOR / 2);

    zoomPreview.style.backgroundSize = `${bgW}px ${bgH}px`;
    zoomPreview.style.backgroundPosition = `${bgX}px ${bgY}px`;
  });
}

/* ============ FAQ ACCORDION ============ */
/* Expandable FAQ items with smooth animation.
   First item is expanded by default */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(i => i.classList.remove('active'));

      // Open clicked item if it wasn't already open
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ============ PROCESS TABS ============ */
/* Tabbed content for manufacturing process steps */
function initProcessTabs() {
  const tabs = document.querySelectorAll('.process__tab');
  const panels = document.querySelectorAll('.process__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabIndex = tab.dataset.tab;

      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update active panel
      panels.forEach(p => p.classList.remove('active'));
      const targetPanel = document.querySelector(`.process__panel[data-panel="${tabIndex}"]`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

/* ============ HORIZONTAL CAROUSELS ============ */
/* Arrow navigation for applications and other horizontal carousels */
function initHorizontalCarousels() {
  // Applications carousel
  const appCarousel = document.getElementById('applicationsCarousel');
  const appPrev = document.getElementById('appPrev');
  const appNext = document.getElementById('appNext');

  if (appCarousel && appPrev && appNext) {
    const scrollAmount = 300;

    appPrev.addEventListener('click', () => {
      appCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    appNext.addEventListener('click', () => {
      appCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  // Make testimonials carousel draggable
  initDragScroll(document.getElementById('testimonialsCarousel'));
  initDragScroll(appCarousel);
}

/* Enable drag-to-scroll for horizontal carousels */
function initDragScroll(element) {
  if (!element) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  element.addEventListener('mousedown', (e) => {
    isDown = true;
    element.style.cursor = 'grabbing';
    startX = e.pageX - element.offsetLeft;
    scrollLeft = element.scrollLeft;
  });

  element.addEventListener('mouseleave', () => {
    isDown = false;
    element.style.cursor = 'grab';
  });

  element.addEventListener('mouseup', () => {
    isDown = false;
    element.style.cursor = 'grab';
  });

  element.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - element.offsetLeft;
    const walk = (x - startX) * 1.5;
    element.scrollLeft = scrollLeft - walk;
  });

  element.style.cursor = 'grab';
}

/* ============ MOBILE NAVIGATION ============ */
/* Hamburger menu toggle for mobile viewport */
function initMobileNav() {
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');

    // Animate hamburger icon
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });
}

/* ============ MODALS ============ */
/* Open and close modal dialogs with smooth animation */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modal when clicking overlay background
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});

/* ============ FORMS ============ */
/* Basic form submission handling */
function initForms() {
  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your quote request has been submitted. We will contact you shortly.');
      contactForm.reset();
    });
  }

  // Catalogue email form
  const catalogueEmailForm = document.getElementById('catalogueEmailForm');
  if (catalogueEmailForm) {
    catalogueEmailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! The catalogue will be sent to your email.');
      catalogueEmailForm.reset();
    });
  }

  // Catalogue modal form
  const catalogueModalForm = document.getElementById('catalogueModalForm');
  if (catalogueModalForm) {
    catalogueModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! The catalogue will be sent to your email.');
      catalogueModalForm.reset();
      closeModal('catalogueModal');
    });
  }

  // Callback modal form
  const callbackModalForm = document.getElementById('callbackModalForm');
  if (callbackModalForm) {
    callbackModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! We will call you back shortly.');
      callbackModalForm.reset();
      closeModal('callbackModal');
    });
  }
}
