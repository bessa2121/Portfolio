(() => {
  const ar = document.querySelector('.ar'), nodes = [...ar.querySelectorAll('.ar-n')];
  let cur = 1, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches, seen = false;
  const show = i => {
    cur = i;
    nodes.forEach((n, j) => n.setAttribute('aria-selected', i === j));
    ar.querySelectorAll('.ar-p').forEach(p => p.hidden = p.dataset.k !== nodes[i].dataset.k);
  };
  nodes.forEach((n, i) => n.addEventListener('click', () => { auto = false; show(i); }));
  ar.querySelectorAll('.ar-t').forEach(t => {
    const mark = () => {
      auto = false;
      const u = t.dataset.u.split('|'), p = t.closest('.ar-p');
      p.querySelectorAll('.ar-t').forEach(o => o.classList.toggle('sel', o === t));
      p.querySelectorAll('.ar-u span').forEach(s => { s.classList.toggle('lit', u.includes(s.dataset.n)); s.classList.toggle('dim', !u.includes(s.dataset.n)); });
    };
    ['click', 'pointerenter', 'focus'].forEach(e => t.addEventListener(e, mark));
    const clear = () => { const p = t.closest('.ar-p'); t.classList.remove('sel'); p.querySelectorAll('.ar-u span').forEach(s => s.classList.remove('lit', 'dim')); };
    ['pointerleave', 'blur'].forEach(e => t.addEventListener(e, clear));
  });
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(ar);
  setInterval(() => auto && seen && show((cur + 1) % nodes.length), 4000);
})();
/* terminal do "Sobre": as linhas entram quando aparece na tela */
const term = document.querySelector('.term');
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { term.classList.add('run'); o.disconnect(); } }, { threshold: .3 }).observe(term);
