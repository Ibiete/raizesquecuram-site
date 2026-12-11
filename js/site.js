// Raízes que Curam — interações da home (sem dependências)
(() => {
  const FORM_ENDPOINT = 'https://painel.raizesquecuram.com/api/forms/raizesquecuram-site-interesse/submit';
  window.RQC_FORM_ENDPOINT = FORM_ENDPOINT;
  window.RQC_TRACK = (event, extra = {}) => (window.dataLayer = window.dataLayer || []).push({ event, ...extra });

  // Eventos de clique (instrumentação): ficam em window.dataLayer para quando
  // houver GA4/Tag Manager; sem ferramenta instalada, nada sai do navegador.
  window.dataLayer = window.dataLayer || [];
  const track = (event, extra = {}) => window.dataLayer.push({ event, ...extra });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (el) track('cta_click', { cta: el.dataset.track });
  });

  // menu
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu-principal');
  const closeMenu = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Abrir menu'); };
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a, button')) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // carrossel de histórias
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('[data-track]');
    const slides = [...track.children];
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const dots = root.querySelector('[data-dots]');
    const step = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    const current = () => Math.round(track.scrollLeft / step());
    const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
    const pages = () => Math.max(1, slides.length - perView() + 1);
    const go = (i) => track.scrollTo({ left: i * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const render = () => {
      const n = pages();
      if (dots.children.length !== n) {
        dots.innerHTML = '';
        for (let i = 0; i < n; i++) {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Ir para a história ${i + 1}`);
          b.addEventListener('click', () => go(i));
          dots.appendChild(b);
        }
      }
      const c = Math.min(current(), n - 1);
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === c)));
      prev.disabled = c <= 0;
      next.disabled = c >= n - 1;
      dots.hidden = n < 2;
    };
    prev.addEventListener('click', () => go(Math.max(0, current() - 1)));
    next.addEventListener('click', () => go(Math.min(pages() - 1, current() + 1)));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(pages() - 1, current() + 1)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(0, current() - 1)); }
    });
    track.addEventListener('scroll', () => requestAnimationFrame(render), { passive: true });
    window.addEventListener('resize', render);
    render();
  });

  // formulário de interesse — cada CTA abre o mesmo diálogo com textos próprios

  const dialog = document.getElementById('form-dialog');
  const form = document.getElementById('interest-form');
  const status = document.getElementById('form-status');
  const submit = form.querySelector('.form-submit');
  const $ = (id) => document.getElementById(id);
  let lastTrigger = null;

  const applyPreset = () => {
    $('form-eyebrow').textContent = 'Sobre esta prévia';
    $('form-title').textContent = 'Este canal não recebe envios na prévia.';
    $('form-intro').textContent = 'Esta versão permite avaliar os textos e a navegação. O canal de contato e o cadastro não estão conectados; nenhum dado é enviado.';
  };

  const openForm = (key, trigger) => {
    lastTrigger = trigger;
    form.reset();
    status.textContent = '';
    status.className = 'form-status';
    submit.disabled = false;
    form.hidden = false;
    applyPreset(key);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    track('form_open', { form: key });
    setTimeout(() => form.querySelector('[data-close]').focus(), 30);
  };
  const closeForm = () => { dialog.close ? dialog.close() : dialog.removeAttribute('open'); };
  dialog.addEventListener('close', () => lastTrigger && lastTrigger.focus());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) closeForm(); });
  form.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeForm));
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-form]');
    if (t) { e.preventDefault(); openForm(t.dataset.form, t); }
  });

  form.addEventListener('submit', (e) => e.preventDefault());
})();
