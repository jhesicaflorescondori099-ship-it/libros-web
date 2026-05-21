/* ============================================================
   LIBRERÍA DEL ALMA — JavaScript con sistema flip
   ============================================================ */

// ─── Partículas ───────────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function randomParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      o: Math.random() * 0.6 + 0.2,
      gold: Math.random() > 0.6,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: 90 }, randomParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(212,168,83,${p.o})`
        : `rgba(200,190,180,${p.o * 0.4})`;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -5 || p.x > W + 5 || p.y < -5 || p.y > H + 5) {
        Object.assign(p, randomParticle());
        p.x = Math.random() * W;
        p.y = Math.random() * H;
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

// ─── Sistema de Flip ──────────────────────────────────────────
(function initFlip() {
  const cards = document.querySelectorAll('.book-card');

  cards.forEach(card => {
    // Click en la cara frontal → flip
    const front = card.querySelector('.card-front');
    front.addEventListener('click', () => {
      card.classList.add('flipped');
    });

    // Botón "← Volver" en la cara trasera → flip de vuelta
    const backBtn = card.querySelector('.back-close');
    backBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      card.classList.remove('flipped');
    });

    // Click en la cara trasera (fuera del botón) → también vuelve
    const back = card.querySelector('.card-back');
    back.addEventListener('click', (e) => {
      if (e.target === backBtn || backBtn.contains(e.target)) return;
      card.classList.remove('flipped');
    });
  });
})();

// ─── Filtros ──────────────────────────────────────────────────
(function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards   = document.querySelectorAll('.book-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach(card => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
        // Resetear flip al filtrar
        if (!show) card.classList.remove('flipped');
      });
    });
  });
})();

// ─── Scroll Reveal ────────────────────────────────────────────
(function initScrollReveal() {
  const cards = document.querySelectorAll('.book-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card  = entry.target;
        const delay = (parseInt(card.dataset.delay || 0) % 4) * 90;
        setTimeout(() => card.classList.add('visible'), delay);
        observer.unobserve(card);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

  cards.forEach(card => observer.observe(card));
})();

// ─── Autores reveal ───────────────────────────────────────────
(function initAuthorReveal() {
  const cards = document.querySelectorAll('.author-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(c => observer.observe(c));
})();

// ─── Navbar scroll style ──────────────────────────────────────
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.style.background = window.scrollY > 60
      ? 'rgba(8,8,16,0.97)'
      : 'rgba(8,8,16,0.7)';
  });
})();

// ─── Active nav link ──────────────────────────────────────────
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--gold)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();
