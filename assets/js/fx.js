/* fios de ouro, brilho que segue o cursor, barra de leitura e vitrine */
(() => {
  
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'bar' }));
  const prog = () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
  addEventListener('scroll', prog, { passive: true }); prog();
  /* pausa as animações das seções fora da tela */
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '120px' });
  document.querySelectorAll('section, footer').forEach(el => io.observe(el));
  /* vitrine: o 1º toque abre o painel, o 2º amplia */
  const panes = document.querySelectorAll('.pane');
  const open = p => panes.forEach(o => o.classList.toggle('on', o === p));
  panes.forEach(p => {
    const zoom = p.onclick;
    let was = false;
    p.addEventListener('pointerenter', e => e.pointerType === 'mouse' && open(p));
    p.addEventListener('pointerdown', () => was = p.classList.contains('on'));
    p.addEventListener('focus', () => open(p));
    p.onclick = e => { if (was || e.detail === 0) zoom(e); open(p); was = true; };
  });
})();
