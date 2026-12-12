// Google Analytics com consentimento. Só é incluído nas páginas quando há código em src/config.json
// (googleAnalytics: "G-..."). Nada do Google carrega antes de a pessoa aceitar.
(() => {
  const ID = document.currentScript.dataset.ga, KEY = 'rqc-medicao';
  if (!/^G-[A-Z0-9]+$/.test(ID || '')) return;
  const ler = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const gravar = (v) => { try { localStorage.setItem(KEY, v); } catch { /* sem armazenamento: pergunta de novo na próxima visita */ } };
  let ligado = false;
  const ligar = () => {
    if (ligado) return;
    ligado = true;
    const dl = (window.dataLayer = window.dataLayer || []);
    const gtag = function () { dl.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID);
    // os cliques e envios do site entram no dataLayer como { event, ... }: repassa como evento do Analytics
    const push = dl.push.bind(dl);
    dl.push = (...itens) => {
      const n = push(...itens);
      itens.forEach((i) => { if (i && i.event && !String(i.event).startsWith('gtm.') && !i.length) { const { event, ...extra } = i; gtag('event', event, extra); } });
      return n;
    };
    document.head.append(Object.assign(document.createElement('script'), { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${ID}` }));
  };
  const perguntar = () => {
    if (document.querySelector('.medicao')) return;
    const b = document.createElement('div');
    b.className = 'medicao';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Aviso de medição de visitas');
    b.innerHTML = '<p>Podemos contar suas visitas com o Google Analytics para melhorar o site? Você pode mudar de ideia na <a href="/privacidade.html#medicao">política de privacidade</a>.</p><div><button type="button" class="btn btn-terra btn-sm" data-r="sim">Aceitar</button><button type="button" class="btn btn-ghost btn-sm" data-r="nao">Recusar</button></div>';
    b.addEventListener('click', (e) => {
      const r = e.target.closest('[data-r]')?.dataset.r;
      if (!r) return;
      const antes = ler();
      gravar(r);
      b.remove();
      if (r === 'sim') ligar();
      else if (antes === 'sim' || ligado) {
        // apaga os cookies do Analytics e recarrega sem ele
        document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((c) => c.startsWith('_ga')).forEach((c) => ['', `;domain=.${location.hostname.replace(/^www\./, '')}`].forEach((d) => { document.cookie = `${c}=;path=/;max-age=0${d}`; }));
        location.reload();
      }
    });
    document.body.append(b);
  };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-medicao]')) perguntar(); });
  const r = ler();
  if (r === 'sim') ligar();
  else if (r !== 'nao') perguntar();
})();
