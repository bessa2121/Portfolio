/* ============================================================
   scripts.js — Portfólio Davi Tavares
   Tema claro/escuro, link ativo no menu e formulário (EmailJS)
   ============================================================ */

/* ── Tema ─────────────────────────────────────────────────── */
(function initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* modo privado */ }
  });
})();

/* ── Link ativo no menu conforme a rolagem ────────────────── */
(function initActiveNav() {
  const links = document.querySelectorAll('[data-nav]');
  const sections = Array.from(links)
    .map(l => document.getElementById(l.dataset.nav))
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const setActive = id => links.forEach(l =>
    l.setAttribute('aria-current', l.dataset.nav === id ? 'true' : 'false'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-35% 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));

  // topo da página: nenhum item ativo
  window.addEventListener('scroll', () => {
    if (window.scrollY < 200) setActive(null);
  }, { passive: true });
})();

/* ── Efeitos (respeitam "reduzir movimento") ──────────────── */
(function initEffects() {
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;

  /* Barra de progresso de leitura */
  const header = document.querySelector('.site-header');
  if (header && !reduce) {
    const bar = document.createElement('div');
    bar.className = 'progress';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);
    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  /* Entrada ao rolar */
  const revealSel = '.sec-head, .featured, .card, .plate, .layer, .about-text, .tl-block, .tl li, .contact-grid > *, .pj-more';
  const targets = document.querySelectorAll(revealSel);
  const isos = document.querySelectorAll('.iso, .xview');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => {
      const sibs = Array.from(el.parentElement.children);
      el.style.setProperty('--d', Math.min(sibs.indexOf(el), 5) * 90 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
    isos.forEach(el => io.observe(el));
  } else {
    isos.forEach(el => el.classList.add('in'));
  }

  /* Contadores */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    const run = el => {
      const end = parseInt(el.dataset.count, 10), dur = 1400, t0 = performance.now();
      const step = now => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(el => { el.textContent = '0'; cio.observe(el); });
  }

  /* Linha do tempo que se preenche ao rolar */
  const tls = Array.from(document.querySelectorAll('.tl'));
  if (tls.length) {
    let ticking = false;
    const fill = () => {
      ticking = false;
      const vh = window.innerHeight;
      tls.forEach(tl => {
        const r = tl.getBoundingClientRect();
        const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height));
        tl.style.setProperty('--fill', p.toFixed(3));
      });
    };
    fill();
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(fill); } }, { passive: true });
    window.addEventListener('resize', fill);
  }
})();

/* ── Cubo de tecnologias: gira sozinho, arraste para girar ─── */
(function initCube() {
  const stage = document.querySelector('.cube-stage');
  const cube = stage && stage.querySelector('.cube');
  if (!cube) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = reduce ? 0 : 0.28;
  let ry = 32, rx = -22, vy = base, dragging = false, lx = 0, ly = 0, raf = 0;
  const apply = () => { cube.style.setProperty('--rx', rx.toFixed(2) + 'deg'); cube.style.setProperty('--ry', ry.toFixed(2) + 'deg'); };
  const loop = () => { if (!dragging) { ry += vy; vy += (base - vy) * 0.03; } apply(); raf = requestAnimationFrame(loop); };
  apply();

  if (!reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !raf) raf = requestAnimationFrame(loop);
        if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
      });
    }, { threshold: 0.05 }).observe(stage);
  }

  stage.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; ly = e.clientY; try { stage.setPointerCapture(e.pointerId); } catch (err) {} });
  stage.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    ry += dx * 0.6; vy = dx * 0.6; rx = Math.max(-70, Math.min(70, rx - dy * 0.4));
    if (reduce || !raf) apply();
  });
  const end = () => { dragging = false; };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
})();

/* ── Relógio de São Paulo (status do hero) ────────────────── */
(function initClock() {
  const el = document.getElementById('clock');
  if (!el || !window.Intl) return;
  const fmt = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
  const tick = () => { el.textContent = 'São Paulo, ' + fmt.format(new Date()); };
  tick();
  setInterval(tick, 20000);
})();

/* ── Lente azul que segue o mouse na foto ─────────────────── */
(function initLens() {
  const photo = document.querySelector('.arch-photo');
  if (!photo) return;
  photo.addEventListener('pointermove', e => {
    const r = photo.getBoundingClientRect();
    photo.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    photo.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
})();

/* ── Paleta de comandos: Ctrl/⌘ + K ───────────────────────── */
(function initPalette() {
  const tools = document.querySelector('.header-tools');
  if (!tools || typeof HTMLDialogElement === 'undefined') return;

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const onHome = !!document.getElementById('projetos');
  const goto = id => () => { if (onHome) { location.hash = id; } else { location.href = 'index.html#' + id; } };
  const open = url => () => window.open(url, '_blank', 'noopener');

  const items = [
    { label: 'Ir para Projetos', hint: 'seção', run: goto('projetos') },
    { label: 'Ir para Stack', hint: 'seção', run: goto('stack') },
    { label: 'Ir para Sobre', hint: 'seção', run: goto('sobre') },
    { label: 'Ir para Contato', hint: 'seção', run: goto('contato') },
    { label: 'Abrir currículo', hint: 'página', run: () => { location.href = 'curriculo.html'; } },
    { label: 'Alternar tema claro/escuro', hint: 'tema', run: () => document.getElementById('theme-toggle')?.click() },
    { label: 'Copiar e-mail', hint: 'dxrktavares3@gmail.com', keep: true, run: function (item, li) {
        navigator.clipboard?.writeText('dxrktavares3@gmail.com');
        li.querySelector('small').textContent = 'copiado!';
        setTimeout(close, 800);
      } },
    { label: 'Abrir GitHub', hint: 'link externo', run: open('https://github.com/bessa2121') },
    { label: 'Abrir LinkedIn', hint: 'link externo', run: open('https://www.linkedin.com/in/davi-tavares-038b472a5/') },
    { label: 'Abrir Instagram', hint: 'link externo', run: open('https://www.instagram.com/tavaresz.dev/') },
  ];

  // botão no cabeçalho
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cmdk-btn';
  btn.setAttribute('aria-label', 'Abrir menu de comandos');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><span>Buscar</span><kbd>' + (isMac ? '⌘' : 'Ctrl') + ' K</kbd>';
  tools.insertBefore(btn, tools.firstChild);

  // diálogo
  const dlg = document.createElement('dialog');
  dlg.className = 'cmdk';
  dlg.setAttribute('aria-label', 'Menu de comandos');
  dlg.innerHTML =
    '<input class="cmdk-input" type="text" placeholder="Para onde você quer ir?" aria-label="Buscar comando" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cmdk-list">' +
    '<ul class="cmdk-list" id="cmdk-list" role="listbox"></ul>' +
    '<p class="cmdk-empty" hidden>Nada encontrado.</p>' +
    '<div class="cmdk-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> navegar</span><span><kbd>Enter</kbd> abrir</span><span><kbd>Esc</kbd> fechar</span></div>';
  document.body.appendChild(dlg);

  const input = dlg.querySelector('.cmdk-input');
  const list = dlg.querySelector('.cmdk-list');
  const empty = dlg.querySelector('.cmdk-empty');
  let shown = [], sel = 0;

  function close() { dlg.close(); }
  function render() {
    const q = input.value.trim().toLowerCase();
    shown = items.filter(i => i.label.toLowerCase().includes(q));
    sel = 0;
    list.innerHTML = '';
    shown.forEach((it, idx) => {
      const li = document.createElement('li');
      li.className = 'cmdk-item'; li.id = 'cmdk-' + idx; li.setAttribute('role', 'option');
      li.innerHTML = '<span></span><small></small>';
      li.firstChild.textContent = it.label; li.lastChild.textContent = it.hint;
      li.addEventListener('click', () => choose(idx));
      li.addEventListener('pointermove', () => { sel = idx; mark(); });
      list.appendChild(li);
    });
    empty.hidden = shown.length > 0;
    mark();
  }
  function mark() {
    Array.from(list.children).forEach((li, i) => li.setAttribute('aria-selected', i === sel ? 'true' : 'false'));
    const cur = list.children[sel];
    if (cur) { input.setAttribute('aria-activedescendant', cur.id); cur.scrollIntoView({ block: 'nearest' }); }
  }
  function choose(idx) {
    const it = shown[idx]; if (!it) return;
    if (it.keep) { it.run(it, list.children[idx]); return; }
    close(); it.run();
  }

  const openPalette = () => { input.value = ''; render(); dlg.showModal(); input.focus(); };
  btn.addEventListener('click', openPalette);
  input.addEventListener('input', render);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(sel); }
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dlg.open ? close() : openPalette();
    }
  });
})();

/* ── Formulário de contato (EmailJS) ──────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const EMAILJS_PUBLIC_KEY  = '2j5JLBxZSMwZxVmEb';
  const EMAILJS_SERVICE_ID  = 'service_fbegiab';
  const EMAILJS_TEMPLATE_ID = 'template_aaonlab';
  const FALLBACK_MAIL       = 'dxrktavares3@gmail.com';

  const btn      = document.getElementById('form-btn');
  const btnText  = document.getElementById('btn-text');
  const iconSend = document.getElementById('btn-icon-send');
  const iconSpin = document.getElementById('btn-icon-spin');
  const feedback = document.getElementById('form-feedback');

  /* painel "POST /contato" espelha o que está sendo digitado */
  const rq = { from_name: document.getElementById('rq-nome'), from_email: document.getElementById('rq-email'), message: document.getElementById('rq-msg') };
  const rqStatus = document.getElementById('req-status');
  const showField = (el, value, max) => {
    if (!el) return;
    const v = value.replace(/\s+/g, ' ').trim();
    el.textContent = v ? (v.length > max ? v.slice(0, max) + '…' : v) : '…';
    el.classList.toggle('ph', !v);
  };
  const syncReq = () => {
    showField(rq.from_name, form.elements.from_name.value, 28);
    showField(rq.from_email, form.elements.from_email.value, 32);
    showField(rq.message, form.elements.message.value, 54);
  };
  const setReq = (text, cls) => { if (rqStatus) { rqStatus.textContent = text; rqStatus.className = cls; } };
  form.addEventListener('input', () => { syncReq(); setReq('aguardando', 'idle'); });
  syncReq();

  const setLoading = on => {
    btn.disabled = on;
    btnText.textContent = on ? 'Enviando...' : 'Enviar mensagem';
    iconSend.hidden = on;
    iconSpin.hidden = !on;
  };
  const say = (type, text) => {
    feedback.className = 'form-feedback ' + type;
    feedback.textContent = text;
  };

  if (typeof emailjs !== 'undefined') emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    // campo-isca: robôs preenchem, pessoas não
    if (form.elements.website && form.elements.website.value) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (typeof emailjs === 'undefined') {
      say('err', 'Não consegui enviar agora. Escreva para ' + FALLBACK_MAIL + '.');
      return;
    }

    setLoading(true);
    setReq('enviando…', 'sending');
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      setReq('201 Created', 'ok');
      form.reset();
      say('ok', 'Mensagem enviada. Obrigado pelo contato!');
      setTimeout(() => { window.location.href = 'obrigado.html'; }, 1200);
    } catch (err) {
      console.error('EmailJS error:', err);
      setReq('500 erro', 'err');
      say('err', 'Não foi possível enviar. Escreva para ' + FALLBACK_MAIL + '.');
      setLoading(false);
    }
  });
})();
