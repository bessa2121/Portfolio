const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const lb=document.getElementById('lb');
document.addEventListener('click',e=>{const b=e.target.closest('[data-full]');if(b){const i=lb.querySelector('img');i.src=b.dataset.full;i.alt=b.dataset.title;lb.showModal()}else if(e.target===lb)lb.close()});
document.getElementById('tm').onclick=()=>{const d=document.documentElement.dataset,n=d.theme==='light'?'dark':'light';d.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
/* pausa os letreiros fora da tela */
const po=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
document.querySelectorAll('.mq').forEach(m=>po.observe(m));
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(o=>o.setAttribute('aria-pressed',o===t));
  document.querySelectorAll('.grid .ct').forEach(c=>{c.hidden=t.dataset.f!=='all'&&c.dataset.cat!==t.dataset.f;c.classList.add('in')});
}));