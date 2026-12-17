/* ABELLOT.net — interaccions SPA */
(function () {
  'use strict';

  // Any dinàmic al footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Language selector
  var langButtons = document.querySelectorAll('.lang-btn');
  var currentLang = 'ca';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var translations = {
    ca: {
      tagline: 'Estudi web petit, resultats grans',
      xmas_greeting: 'Bon Nadal i un pròsper any 2027!',
      h1_line1: 'Webs estàtiques.',
      h1_line2: 'Senzilles.',
      h1_line3: 'Ràpides.',
      description: 'ABELLOT.net dissenya pàgines web estàtiques: ràpides, clares i sense complicacions. Tot el que necessites, res que sobri.',
      cta: 'Parlem-ne',
      footer_desc: 'Disseny web estàtic, senzill i ràpid'
    },
    es: {
      tagline: 'Estudio web pequeño, resultados grandes',
      xmas_greeting: '¡Feliz Navidad y un próspero año 2027!',
      h1_line1: 'Webs estáticas.',
      h1_line2: 'Sencillas.',
      h1_line3: 'Rápidas.',
      description: 'ABELLOT.net diseña páginas web estáticas: rápidas, claras y sin complicaciones. Todo lo que necesitas, nada que sobre.',
      cta: 'Hablemos',
      footer_desc: 'Diseño web estático, sencillo y rápido'
    },
    en: {
      tagline: 'Small web studio, big results',
      xmas_greeting: 'Merry Christmas and a prosperous New Year 2027!',
      h1_line1: 'Static websites.',
      h1_line2: 'Simple.',
      h1_line3: 'Fast.',
      description: 'ABELLOT.net designing static websites: fast, clear, and uncomplicated. Everything you need, nothing extra.',
      cta: 'Talk to us',
      footer_desc: 'Static web design, simple and fast'
    }
  };

  function setLanguage(lang) {
    currentLang = lang;
    var t = translations[lang];
    
    // Update language buttons
    langButtons.forEach(function(btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
      if (isActive) {
        btn.classList.remove('bg-cream/80', 'text-ink', 'border', 'border-ink/20', 'hover:bg-ink/10');
        btn.classList.add('bg-ink', 'text-cream');
      } else {
        btn.classList.remove('bg-ink', 'text-cream');
        btn.classList.add('bg-cream/80', 'text-ink', 'border', 'border-ink/20', 'hover:bg-ink/10');
      }
    });

    // Update content
    var taglineEl = document.querySelector('[data-i18n="tagline"]');
    if (taglineEl) taglineEl.textContent = t.tagline;

    var xmasEl = document.querySelector('[data-i18n="xmas-greeting"]');
    if (xmasEl) xmasEl.textContent = t.xmas_greeting;
    fitXmasGreeting();

    var h1Line1 = document.querySelector('[data-i18n="h1-line1"]');
    var h1Line2 = document.querySelector('[data-i18n="h1-line2"]');
    var h1Line3 = document.querySelector('[data-i18n="h1-line3"]');
    if (h1Line1) h1Line1.textContent = t.h1_line1;
    if (h1Line2) h1Line2.textContent = t.h1_line2;
    if (h1Line3) h1Line3.textContent = t.h1_line3;

    var descEl = document.querySelector('[data-i18n="description"]');
    if (descEl) descEl.textContent = t.description;

    var ctaEl = document.querySelector('[data-i18n="cta"]');
    if (ctaEl) ctaEl.innerHTML = t.cta;

    var footerDesc = document.querySelector('[data-i18n="footer-desc"]');
    if (footerDesc) footerDesc.textContent = t.footer_desc;

    // Update document lang
    document.documentElement.lang = lang;
  }

  langButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var lang = this.getAttribute('data-lang');
      setLanguage(lang);
    });
  });

  // Nadal: salutació i neu només en temporada (desembre → 7 de gener)
  var now = new Date();
  var isXmas = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 7);
  if (isXmas) document.body.classList.add('xmas');

  // El missatge ha de cabre sencer en una línia en qualsevol dels tres idiomes
  var xmasGreeting = document.querySelector('[data-i18n="xmas-greeting"]');

  function fitXmasGreeting() {
    if (!xmasGreeting || !isXmas) return;
    // Mesuram amb alineació esquerra: el text centrat pot sobresortir pels
    // dos costats i scrollWidth no donaria l'amplada real del contingut.
    xmasGreeting.style.textAlign = 'left';
    xmasGreeting.style.fontSize = '';
    var base = parseFloat(window.getComputedStyle(xmasGreeting).fontSize) || 24;
    var available = xmasGreeting.clientWidth;
    var content = xmasGreeting.scrollWidth;
    xmasGreeting.style.textAlign = '';
    if (available > 4 && content > available) {
      xmasGreeting.style.fontSize = Math.max(12, Math.floor(base * (available - 4) / content)) + 'px';
    }
  }

  if (isXmas) {
    fitXmasGreeting();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitXmasGreeting);
    }
    window.addEventListener('resize', function () {
      window.requestAnimationFrame(fitXmasGreeting);
    }, { passive: true });
  }

  var snow = document.querySelector('.snow');
  if (snow && isXmas && !reduceMotion) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 90; i++) {
      var flake = document.createElement('div');
      flake.className = 'snowflake';
      // Mides molt variades: molts flocs petits i alguns de ben grossos
      var size = 4 + Math.pow(Math.random(), 2) * 16;
      var dur = 10 + (size - 4) * 0.4 + Math.random() * 5;
      flake.style.setProperty('--x', (Math.random() * 100).toFixed(2) + '%');
      flake.style.setProperty('--size', size.toFixed(1) + 'px');
      flake.style.setProperty('--dur', dur.toFixed(1) + 's');
      flake.style.setProperty('--delay', '-' + (Math.random() * dur).toFixed(1) + 's');
      flake.style.setProperty('--drift', ((Math.random() * 2 - 1) * (15 + size)).toFixed(0) + 'px');
      flake.style.setProperty('--opacity', (0.35 + Math.random() * 0.6).toFixed(2));
      flake.style.setProperty('--blur', ((size - 4) / 16 * 1.2).toFixed(1) + 'px');
      frag.appendChild(flake);
    }
    snow.appendChild(frag);

    // Distància de caiguda segons l'alçada real del hero (mòbil inclòs)
    function setFall() {
      snow.style.setProperty('--fall', (snow.clientHeight + 60) + 'px');
    }
    setFall();
    window.addEventListener('resize', setFall, { passive: true });
  }

  // Slideshow de l'abella: crossfade automàtic entre les il·lustracions
  var slides = document.querySelectorAll('.bee-slide');
  if (slides.length > 1 && !reduceMotion) {
    var slideIndex = 0;
    setInterval(function () {
      slides[slideIndex].classList.remove('active');
      slideIndex = (slideIndex + 1) % slides.length;
      slides[slideIndex].classList.add('active');
    }, 3500);
  }

  // Reveal on scroll (IntersectionObserver)
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // Parallax suau dels blobs del hero
  var parallaxEls = document.querySelectorAll('.parallax');
  if (parallaxEls.length && !reduceMotion) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-speed')) || 0.2;
        el.style.transform = 'translateY(' + (y * speed) + 'px)';
      });
    }, { passive: true });
  }

  // Smooth scroll per a ancores (scroll-hint → footer)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var id = a.getAttribute('href');
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          ev.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', id);
        }
      }
    });
  });

  // Grid pointer highlight - follows mouse on hero section
  var gridBg = document.querySelector('.grid-bg');
  var heroSection = document.getElementById('inici');
  if (gridBg && heroSection && !reduceMotion) {
    heroSection.addEventListener('mousemove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var mx = ((e.clientX - rect.left) / rect.width) * 100;
      var my = ((e.clientY - rect.top) / rect.height) * 100;
      gridBg.style.setProperty('--mx', mx + '%');
      gridBg.style.setProperty('--my', my + '%');
      gridBg.classList.add('active');
    });
    heroSection.addEventListener('mouseleave', function () {
      gridBg.classList.remove('active');
    });
  }
})();
