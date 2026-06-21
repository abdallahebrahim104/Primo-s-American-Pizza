// ===================================================================
// PRIMO'S AMERICAN PIZZA — Site Script (Optimized & Cleaned)
// ===================================================================
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- أنيميشن شريط التقدم وتمديد الـ Preloader ---------- */
  const preloader = document.getElementById('preloader');
  const progressFill = document.querySelector('.progress-bar-fill');
  
  if (preloader && progressFill) {
    // بمجرد بدء قراءة الصفحة، يبدأ الشريط في الاكتمال تلقائياً
    setTimeout(() => {
      progressFill.style.width = '100%';
    }, 100); // تأخير جزء من الثانية لبدء تأثير الحركة البصرية بسلاسة

    // إخفاء الشاشة الترحيبية بالكامل بعد انتهاء نمو الشريط (2.5 ثانية)
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('is-hidden');
      }, 2500); 
    });
  }

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('is-open');
      const isOpen = mainNav.classList.contains('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
      });
    });
  }

  /* ---------- Premium Header Dynamic Blur ---------- */
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    const toggleHeaderShadow = () => {
      if (window.scrollY > 20) {
        siteHeader.classList.add('is-scrolled');
      } else {
        siteHeader.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', toggleHeaderShadow, { passive: true });
    toggleHeaderShadow();
  }

  /* ---------- Dynamic Pizza Category Tabs (IntersectionObserver) ---------- */
  const pizzaTabs = document.querySelectorAll('.pizza-tab');
  const pizzaSections = Array.from(pizzaTabs)
    .map(tab => document.getElementById(tab.dataset.tab))
    .filter(Boolean);

  if (pizzaTabs.length && pizzaSections.length) {
    const setActiveTab = (id) => {
      pizzaTabs.forEach(tab => {
        tab.classList.toggle('is-active', tab.dataset.tab === id);
      });
    };

    const tabObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    pizzaSections.forEach(section => tabObserver.observe(section));
  }

  /* ---------- Premium Reveal-on-Scroll Animation ---------- */
  const animatedItems = document.querySelectorAll('.food-card, .pizza-card, .dessert-card, .list-row, .addon-row');
  
  if ('IntersectionObserver' in window && animatedItems.length) {
    const premiumObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          obs.unobserve(entry.target); 
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    animatedItems.forEach(item => {
      item.classList.add('reveal-item');
      premiumObserver.observe(item);
    });
  }

  /* ---------- Parallax Hero Background ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      hero.style.setProperty('--parallax-y', `${scrolled * 0.35}px`);
    }, { passive: true });
  }

  /* ---------- Active Main Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      const scrollPos = window.scrollY + 220;

      sections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }, { passive: true });
  }
});