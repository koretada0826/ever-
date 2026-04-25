(() => {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('gnav');

  /* ---------- Header scroll state ---------- */
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('is-open');
    nav.classList.toggle('is-open');
  });
  nav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle?.classList.remove('is-open');
      nav.classList.remove('is-open');
    });
  });

  /* ---------- Hero: split title into characters for stagger + glitch ---------- */
  const titleLines = document.querySelectorAll('#heroTitle .line');
  titleLines.forEach((line, lineIdx) => {
    const text = line.textContent;
    line.textContent = '';
    [...text].forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = ch === ' ' ? ' ' : ch;
      span.setAttribute('data-c', ch);
      const delay = 0.9 + lineIdx * 0.25 + i * 0.045;
      span.style.animationDelay = `${delay}s`;
      // Glitch ghosts use independent delay so they pulse later, after char is in
      span.style.setProperty('--glitch-delay', `${delay + 1.2}s`);
      line.appendChild(span);
    });
  });

  /* ---------- Hero: parallax tilt on cursor ---------- */
  const parallaxTarget = document.querySelector('[data-parallax]');
  const hero = document.getElementById('hero');
  if (parallaxTarget && hero && window.matchMedia('(pointer: fine)').matches) {
    let raf = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tx = px * -16;
      ty = py * -10;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('mouseleave', () => {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      parallaxTarget.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };
  }

  /* ---------- REC timer ---------- */
  const recTime = document.getElementById('recTime');
  if (recTime) {
    const start = performance.now();
    const tick = () => {
      const ms = performance.now() - start;
      const total = Math.floor(ms / 1000);
      const h = String(Math.floor(total / 3600)).padStart(2, '0');
      const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
      const s = String(total % 60).padStart(2, '0');
      recTime.textContent = `${h}:${m}:${s}`;
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* ---------- Hero curtain: random brief glitch flashes after entrance ---------- */
  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) {
    setTimeout(() => {
      const flash = () => {
        heroTitle.classList.add('is-flashing');
        setTimeout(() => heroTitle.classList.remove('is-flashing'), 120 + Math.random() * 120);
        setTimeout(flash, 2500 + Math.random() * 4000);
      };
      flash();
    }, 3500);
  }

  /* ---------- Section fade-in ---------- */
  const targets = document.querySelectorAll('.section, .mission-card, .service-item, .support-card');
  targets.forEach(el => el.classList.add('fade-in'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(el => io.observe(el));
})();
