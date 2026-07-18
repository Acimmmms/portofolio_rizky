/* ======================================================
   PORTFOLIO — SCRIPT.JS
   Handles: Canvas BG, Cursor, Preloader, Navbar,
            Typewriter, Scroll Reveal, Skill Bars,
            Skill Filter, Counter, Contact Form,
            Back-to-top
====================================================== */

'use strict';

/* ---- 1. CANVAS PARTICLE BACKGROUND ---- */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); buildParticles(); });

  function rand(min, max) { return Math.random() * (max - min) + min; }

  const COLORS = [
    [99, 102, 241],   // indigo
    [34, 211, 238],   // cyan
    [139, 92, 246],   // purple
    [236, 72, 153],   // pink
  ];

  function buildParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    for (let i = 0; i < count; i++) {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      particles.push({
        x:  rand(0, canvas.width),
        y:  rand(0, canvas.height),
        r:  rand(0.6, 1.8),
        dx: rand(-0.15, 0.15),
        dy: rand(-0.15, 0.15),
        a:  rand(0.2, 0.6),
        color,
      });
    }
  }
  buildParticles();

  function connectParticles() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.15;
          const [r, g, b] = particles[i].color;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    connectParticles();
    particles.forEach(p => {
      const [r, g, b] = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${p.a})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    animId = requestAnimationFrame(draw);
  }
  draw();
})();


/* ---- 2. CUSTOM CURSOR ---- */
(function initCursor() {
  const dot     = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  if (!dot || !outline) return;

  let mx = 0, my = 0, ox = 0, oy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateCursor() {
    ox += (mx - ox) * 0.12;
    oy += (my - oy) * 0.12;
    outline.style.left = ox + 'px';
    outline.style.top  = oy + 'px';
    requestAnimationFrame(animateCursor);
  })();

  document.addEventListener('mouseleave', () => {
    dot.style.opacity     = '0';
    outline.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity     = '1';
    outline.style.opacity = '1';
  });
})();


/* ---- 3. PRELOADER ---- */
(function initPreloader() {
  const loader = document.getElementById('preloader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 5000);
  });
})();


/* ---- 4. NAVBAR ---- */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!navbar) return;

  // Scroll style
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  }, { passive: true });

  // Mobile toggle
  toggle && toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks && navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle && toggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Active link on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 100;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');
      const link   = document.querySelector(`.nav-link[data-section="${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }
})();


/* ---- 5. TYPEWRITER ---- */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const words = [
    'Web Developer',
    'UI/UX Enthusiast',
    'PHP Developer',
    'Problem Solver',
    'Full Stack Dev',
  ];

  let wIdx = 0, cIdx = 0, deleting = false;

  function type() {
    const word = words[wIdx];
    el.textContent = deleting
      ? word.substring(0, cIdx--)
      : word.substring(0, cIdx++);

    let delay = deleting ? 60 : 110;

    if (!deleting && cIdx > word.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && cIdx < 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 800);
})();


/* ---- 6. SCROLL REVEAL ---- */
(function initReveal() {
  const items = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => observer.observe(item));
})();


/* ---- 7. SKILL BARS ---- */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.width + '%';
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(f => observer.observe(f));
})();


/* ---- 8. SKILL CATEGORY FILTER ---- */
(function initSkillFilter() {
  const catBtns = document.querySelectorAll('.skill-cat');
  const cards   = document.querySelectorAll('.skill-card');
  if (!catBtns.length) return;

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;
      cards.forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (show) {
          card.classList.remove('hidden');
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });
})();


/* ---- 9. ANIMATED COUNTERS ---- */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '+';
        const dur    = 1500;
        const start  = performance.now();

        function update(ts) {
          const elapsed = ts - start;
          const progress = Math.min(elapsed / dur, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ---- 10. CONTACT FORM ---- */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
      shakeForm();
      return;
    }

    // Email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      form.email.focus();
      form.email.style.borderColor = '#ef4444';
      setTimeout(() => { form.email.style.borderColor = ''; }, 2000);
      return;
    }

    // Simulate submit
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Sending...</span>';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.innerHTML = '<span>Kirim Pesan</span><i class="fa-solid fa-paper-plane"></i>';
      btn.disabled = false;
      success && success.classList.add('show');
      setTimeout(() => success && success.classList.remove('show'), 5000);
    }, 1500);
  });

  function shakeForm() {
    form.style.animation = 'shake 0.4s ease';
    setTimeout(() => { form.style.animation = ''; }, 400);
  }
})();

// Shake keyframe injection
(function injectShakeAnim() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);
})();


/* ---- 11. BACK TO TOP ---- */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ---- 12. GLITCH EFFECT ON HERO TITLE ---- */
(function initGlitch() {
  const title = document.querySelector('.hero-title');
  if (!title) return;

  title.addEventListener('mouseenter', () => {
    let iteration = 0;
    const original = title.innerHTML;
    const chars    = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';

    const interval = setInterval(() => {
      title.querySelectorAll('.gradient-text').forEach(span => {
        if (iteration < 6) {
          span.textContent = span.textContent
            .split('')
            .map((c, i) => {
              if (i < iteration) return span.dataset.original?.[i] || c;
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        }
      });
      iteration++;
      if (iteration > 8) {
        clearInterval(interval);
        title.innerHTML = original;
      }
    }, 60);
  });
})();


/* ---- 13. SECTION PARALLAX (subtle) ---- */
(function initParallax() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero    = document.querySelector('.hero-visual');
    if (hero) {
      hero.style.transform = `translateY(${scrollY * 0.04}px)`;
    }
  }, { passive: true });
})();


/* ---- 15. NAV ACTIVE LINK HIGHLIGHT (scroll spy) ---- */
(function initNavHighlight() {
  const links    = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');
  if (!links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { threshold: 0.4, rootMargin: '-20% 0px -60% 0px' });

  sections.forEach(sec => observer.observe(sec));
})();


/* ---- 14. TILT EFFECT ON PROJECT CARDS ---- */
(function initTilt() {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotX   = ((y - cy) / cy) * -8;
      const rotY   = ((x - cx) / cx) *  8;
      card.style.transform     = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;
      card.style.transition    = 'box-shadow 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });
})();


/* ---- 15. skipped (nav highlight removed) ---- */;
