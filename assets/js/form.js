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