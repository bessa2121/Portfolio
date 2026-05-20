/* ============================================================
   scripts.js — Portfólio Davi Tavares
   ============================================================ */

/* ── Cursor glow ─────────────────────────────────────────── */
(function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx, cy = my;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animGlow() {
    cx += (mx - cx) * 0.08;
    cy += (my - cy) * 0.08;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(animGlow);
  }
  animGlow();
})();

/* ── Animated canvas background ─────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = [
    'rgba(88,166,255,',
    'rgba(163,113,247,',
    'rgba(88,166,255,',
    'rgba(163,113,247,',
    'rgba(97,218,251,',
  ];

  const particles = Array.from({ length: 65 }, () => ({
    x:     Math.random() * 1920,
    y:     Math.random() * 1080,
    r:     Math.random() * 1.4 + 0.3,
    vx:    (Math.random() - 0.5) * 0.12,
    vy:    (Math.random() - 0.5) * 0.12,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: Math.random() * 0.35 + 0.08,
  }));

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);

    // Draw connections first
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          const op = 0.045 * (1 - dist / 130);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(88,166,255,${op})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });

    requestAnimationFrame(drawFrame);
  }
  drawFrame();
})();

/* ── Header scroll effect ─────────────────────────────────── */
(function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
})();

/* ── Reveal on scroll ────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 75);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ── Active nav on scroll ────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('main[id], section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          l.classList.toggle('active', l.dataset.nav === id);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
})();

/* ── Typed text effect (hero subtitle) ─────────────────────── */
(function initTyped() {
  const el = document.getElementById('hero-typed');
  if (!el) return;
  const texts = [
    '// Back-end Developer',
    '// Java & Spring Boot',
    '// Microsserviços & REST',
    '// São Paulo, SP',
  ];
  let ti = 0, ci = 0, deleting = false;
  const speed = { type: 60, delete: 35, pause: 1800 };

  function tick() {
    const current = texts[ti];
    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) {
        deleting = true;
        setTimeout(tick, speed.pause);
        return;
      }
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ti = (ti + 1) % texts.length;
      }
    }
    setTimeout(tick, deleting ? speed.delete : speed.type);
  }
  tick();
})();

function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  const body = item.querySelector('.accordion-body');
  const isOpen = item.classList.contains('open');

  // fecha todos
  document.querySelectorAll('.accordion-item').forEach(i => {
    i.classList.remove('open');
    const b = i.querySelector('.accordion-body');
    if (b) {
      b.style.maxHeight = '0px';
    }
  });

  // abre o clicado
  if (!isOpen) {
    item.classList.add('open');

    // força reflow pra garantir animação suave
    body.offsetHeight;

    body.style.maxHeight = body.scrollHeight + "px";
  }
}

/* ── Inicialização segura ───────────────────────── */
function initAccordion() {
  document.querySelectorAll('.accordion-item.open .accordion-body')
    .forEach(body => {
      body.style.maxHeight = body.scrollHeight + "px";
    });
}

/* ── Quando a página carrega ───────────────────── */
window.addEventListener('load', initAccordion);

/* ── Corrige bugs ao redimensionar (muito importante) ───── */
window.addEventListener('resize', () => {
  document.querySelectorAll('.accordion-item.open .accordion-body')
    .forEach(body => {
      body.style.maxHeight = body.scrollHeight + "px";
    });
});

/* ── Contact Form (EmailJS) ───────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contact-form');

  // Se não existir form ou EmailJS não carregou
  if (!form || typeof emailjs === 'undefined') return;

  // ──────────────────────────────────────────────────
  const EMAILJS_PUBLIC_KEY  = '2j5JLBxZSMwZxVmEb';
  const EMAILJS_SERVICE_ID  = 'service_fbegiab';
  const EMAILJS_TEMPLATE_ID = 'template_aaonlab';
  // ──────────────────────────────────────────────────

  // Inicializa EmailJS
  emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
  });

  // Submit do formulário
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn      = document.getElementById('form-btn');
    const btnText  = document.getElementById('btn-text');
    const iconSend = document.getElementById('btn-icon-send');
    const iconSpin = document.getElementById('btn-icon-spin');
    const feedback = document.getElementById('form-feedback');

    // Estado: enviando
    if (btn) btn.disabled = true;

    if (btnText) {
      btnText.textContent = 'Enviando...';
    }

    if (iconSend) {
      iconSend.style.display = 'none';
    }

    if (iconSpin) {
      iconSpin.style.display = 'inline-flex';
    }

    if (feedback) {
      feedback.style.display = 'none';
    }

    try {
      // Envia o formulário
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        this
      );

      // Sucesso
      if (btnText) {
        btnText.textContent = 'Mensagem enviada!';
      }

      if (iconSpin) {
        iconSpin.style.display = 'none';
      }

      // Limpa form
      this.reset();

      // Redireciona
      setTimeout(() => {
        window.location.href = 'obrigado.html';
      }, 1500);

    } catch (err) {
      console.error('EmailJS error:', err);

      // Estado de erro
      if (iconSpin) {
        iconSpin.style.display = 'none';
      }

      if (iconSend) {
        iconSend.style.display = 'inline-flex';
      }

      if (btn) {
        btn.disabled = false;
      }

      if (btnText) {
        btnText.textContent = 'Enviar mensagem';
      }

      if (feedback) {
        feedback.style.display = 'block';
        feedback.style.background =
          'rgba(232,130,90,0.10)';
        feedback.style.border =
          '1px solid rgba(232,130,90,0.25)';
        feedback.style.color = '#E8825A';
        feedback.textContent =
          '✗ Erro ao enviar. Tente pelo e-mail: dxrktavares3@gmail.com';
      }
    }
  });
})();