/* curriculo.js — botão de imprimir / salvar PDF */
document.querySelectorAll('[data-print]').forEach(btn =>
  btn.addEventListener('click', () => window.print()));
