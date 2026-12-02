/* ==========================================
    CONFIGURATION & INITIALIZATION
    ========================================== */

// Project data. Replace image URLs with screenshots when the real projects are ready.
const projectsData = [
  {
    id: 1,
    title: "Digital Experience Platform",
    description: "Проектирование и разработка веб-платформы для управления цифровыми контентом с AI-интеграцией.",
    tags: ["Web Design", "Frontend", "AI"],
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Рабочее пространство с интерфейсами цифрового продукта"
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "Создание интуитивного интерфейса мобильного приложения для финансовых операций.",
    tags: ["UI/UX", "Mobile", "Development"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Банковская карта и смартфон для финтех-приложения"
  },
  {
    id: 3,
    title: "Telegram Bot System",
    description: "Разработка комплексной системы автоматизации через Telegram Bot API с микросервисами.",
    tags: ["Bot API", "Automation", "Backend"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Робот как визуальная метафора автоматизации"
  },
  {
    id: 4,
    title: "Design System v2",
    description: "Построение масштабируемой системы дизайна для корпоративного веб-портала.",
    tags: ["Design System", "Components", "Documentation"],
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Макеты интерфейса и элементы дизайн-системы"
  },
  {
    id: 5,
    title: "E-commerce Dashboard",
    description: "Создание аналитической панели управления с визуализацией данных в реальном времени.",
    tags: ["Dashboard", "Analytics", "Data Viz"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Экран с аналитическими графиками и данными"
  }
];

// Respect prefers-reduced-motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
  document.documentElement.classList.add('reduce-motion');
}

/* ==========================================
    CIRCULAR CAROUSEL COMPONENT
    ========================================== */

class CircularCarousel {
  constructor(containerId, projectsData) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.track = this.container.querySelector('#carousel-track');
    this.prevBtn = this.container.querySelector('#carousel-prev');
    this.nextBtn = this.container.querySelector('#carousel-next');
    this.indicatorsContainer = this.container.querySelector('#carousel-indicators');

    this.projects = projectsData;
    this.currentIndex = 0;
    this.isAnimating = false;

    this.init();
  }

  init() {
    if (!this.projects || this.projects.length === 0) {
      this.showEmptyState();
      return;
    }

    this.renderCarousel();
    this.attachEventListeners();
    this.updateCarousel();
  }

  renderCarousel() {
    this.track.innerHTML = '';

    this.projects.forEach((project, index) => {
      const item = document.createElement('div');
      item.className = 'carousel-item';
      item.innerHTML = `
        <div class="project-card">
           <div class="project-image">
             <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" decoding="async">
           </div>
          <div class="project-info">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="project-tags">
              ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
      this.track.appendChild(item);
    });

    // Render indicators
    this.indicatorsContainer.innerHTML = '';
    this.projects.forEach((_, index) => {
      const indicator = document.createElement('button');
      indicator.className = 'carousel-indicator';
      indicator.setAttribute('aria-label', `Go to project ${index + 1}`);
      indicator.addEventListener('click', () => this.goToSlide(index));
      this.indicatorsContainer.appendChild(indicator);
    });
  }

  attachEventListeners() {
    this.prevBtn?.addEventListener('click', () => this.prev());
    this.nextBtn?.addEventListener('click', () => this.next());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    // Swipe navigation for touch devices
    this.attachSwipe();
  }

  attachSwipe() {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onStart = (e) => {
      const touch = e.touches ? e.touches[0] : e;
      startX = touch.clientX;
      startY = touch.clientY;
      tracking = true;
    };

    const onEnd = (e) => {
      if (!tracking) return;
      tracking = false;

      const touch = e.changedTouches ? e.changedTouches[0] : e;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      // Ignore taps and mostly-vertical gestures (page scroll)
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

      if (dx < 0) this.next();
      else this.prev();
    };

    this.track.addEventListener('pointerdown', onStart, { passive: true });
    this.track.addEventListener('pointerup', onEnd, { passive: true });
    this.track.addEventListener('pointercancel', () => { tracking = false; });
  }

  updateCarousel() {
    const items = this.track.querySelectorAll('.carousel-item');
    const indicators = this.indicatorsContainer.querySelectorAll('.carousel-indicator');

    items.forEach((item, index) => {
      item.classList.remove('prev-item', 'active-item', 'next-item');

      if (index === this.currentIndex) {
        item.classList.add('active-item');
      } else if (index === (this.currentIndex - 1 + this.projects.length) % this.projects.length) {
        item.classList.add('prev-item');
      } else if (index === (this.currentIndex + 1) % this.projects.length) {
        item.classList.add('next-item');
      }
    });

    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === this.currentIndex);
    });
  }

  next() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.currentIndex = (this.currentIndex + 1) % this.projects.length;
    this.updateCarousel();
    setTimeout(() => { this.isAnimating = false; }, 600);
  }

  prev() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.currentIndex = (this.currentIndex - 1 + this.projects.length) % this.projects.length;
    this.updateCarousel();
    setTimeout(() => { this.isAnimating = false; }, 600);
  }

  goToSlide(index) {
    if (this.isAnimating || index === this.currentIndex) return;
    this.isAnimating = true;
    this.currentIndex = index;
    this.updateCarousel();
    setTimeout(() => { this.isAnimating = false; }, 600);
  }

  showEmptyState() {
    this.track.innerHTML = `
      <div class="projects-empty-state">
        <div class="empty-icon">📦</div>
        <h3 class="empty-title">Coming Soon</h3>
        <p class="empty-desc">Проекты в разработке. Скоро они будут опубликованы здесь.</p>
      </div>
    `;
    this.indicatorsContainer.style.display = 'none';
    this.prevBtn.style.display = 'none';
    this.nextBtn.style.display = 'none';
  }
}

/* ==========================================
    TELEGRAM LINK SYNCHRONIZATION
    ========================================== */

function syncTelegramLinks() {
  if (!window.siteConfig || !window.siteConfig.telegramUrl) {
    console.warn('siteConfig.telegramUrl not configured. Using placeholder.');
    return;
  }

  const telegramUrl = window.siteConfig.telegramUrl;
  
  // Update all Telegram links
  document.querySelectorAll('[data-telegram]').forEach(link => {
    link.setAttribute('href', telegramUrl);
    
    // Disable if still placeholder
    if (telegramUrl.includes('USERNAME')) {
      link.style.pointerEvents = 'none';
      link.setAttribute('title', 'Telegram username not configured');
    }
  });
}

/* ==========================================
    MOBILE MENU TOGGLE
    ========================================== */

function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.setAttribute('aria-expanded', !isExpanded);
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      navLinks.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      navLinks.setAttribute('aria-expanded', 'false');
    }
  });

  // Close menu when tapping outside of it (mobile)
  document.addEventListener('click', (e) => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    if (!isExpanded) return;
    if (menuToggle.contains(e.target) || navLinks.contains(e.target)) return;

    menuToggle.setAttribute('aria-expanded', 'false');
    navLinks.setAttribute('aria-expanded', 'false');
  });
}

/* ==========================================
    SCROLL-TRIGGERED ANIMATIONS
    ========================================== */

function initScrollAnimations() {
  if (prefersReducedMotion) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const selectors = [
    '.about .section-label', '.about .section-title',
    '.about .about-text', '.about .pillar',
    '.services .section-label', '.services .section-title',
    '.services .section-desc', '.services .service-card', '.services .ai-multiplier',
    '.skills .section-label', '.skills .skills-tags', '.skills .skills-note',
    '.projects .section-label', '.projects .section-title', '.projects-carousel-wrapper',
    '.approach .section-label', '.approach .section-title',
    '.approach .section-desc', '.approach .step-card',
    '.contact .contact-box'
  ];

  document.querySelectorAll(selectors.join(', ')).forEach(el => observer.observe(el));
}

/* ==========================================
    SMOOTH SCROLL & ANCHOR HANDLING
    ========================================== */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (!target) return;

      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });
}

/* ==========================================
    ACTIVE NAVIGATION HIGHLIGHTING
    ========================================== */

function initActiveNavigation() {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================
    PARALLAX / DEPTH EFFECT ON GEOMETRIC SVG
    ========================================== */

function initGeometricParallax() {
  const svg = document.querySelector('.geometric-svg');
  if (!svg) return;

  // The SVG is hidden on phones and the effect is meaningless without a cursor
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReducedMotion || !hasFinePointer) return;

  // Guard against stacking duplicate listeners if this is called again on resize
  if (svg.dataset.parallaxBound === 'true') return;
  svg.dataset.parallaxBound = 'true';

  document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const moveX = (clientX - centerX) * 0.01;
    const moveY = (clientY - centerY) * 0.01;

    svg.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });

  document.addEventListener('mouseleave', () => {
    svg.style.transform = 'translate(0, 0)';
  });
}

/* ==========================================
    CARD HOVER EFFECTS (DESYNCHRONIZED)
    ========================================== */

function initCardHoverEffects() {
  const cards = document.querySelectorAll(
    '.service-card, .pillar, .step-card'
  );

  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 400ms cubic-bezier(.22, 1, .36, 1)';
    });
  });
}

/* ==========================================
    PERFORMANCE: LAZY LOAD CONSIDERATION
    ========================================== */

function initLazyLoadIfNeeded() {
  document.querySelectorAll('img').forEach(img => {
    img.setAttribute('loading', 'lazy');
  });
}

/* ==========================================
    MAIN INITIALIZATION
    ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  syncTelegramLinks();
  initMobileMenu();
  
  // Initialize carousel
  new CircularCarousel('projects', projectsData);
  
  initScrollAnimations();
  initSmoothScroll();
  initActiveNavigation();
  initGeometricParallax();
  initCardHoverEffects();
  initLazyLoadIfNeeded();

  console.log('✓ qqmoredd portfolio initialized');
  console.log('✓ Telegram config:', window.siteConfig?.telegramUrl);
  console.log('✓ Projects carousel loaded with', projectsData.length, 'projects');
});
