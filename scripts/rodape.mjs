// Monta o rodapé do site a partir de src/rodape.json. O MESMO json é carregado na rede
// (rede.raizesquecuram.com: mapa, plantas e comunidade), para o rodapé ser um só. Marcação igual à de
// app/(portal)/membros/rodape.tsx no painel; estilo em css/rodape.css (cópia de public/membros/rodape.css).
import fs from 'node:fs';
import path from 'node:path';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (s) => esc(s.replace(/^https:\/\/raizesquecuram\.com(?=\/)/, '')); // no próprio site, caminho local

export function rodape(root) {
  const f = JSON.parse(fs.readFileSync(path.join(root, 'src/rodape.json'), 'utf8'));
  const deco = (src, cls) => `<img${cls ? ` class="${cls}"` : ''} src="${url(src)}" alt="" aria-hidden="true" loading="lazy" />`;
  const link = (l) => `<a href="${url(l.href)}"${l.form ? ` data-form="${esc(l.form)}"` : ''}>${esc(l.label)}</a>`;
  const n = f.newsletter;
  return `  <footer class="rp">
    ${deco(f.art.left, 'rp-esq')}${deco(f.art.right, 'rp-dir')}
    <div class="rp-in">
      <div class="rp-top">
        <p class="rp-eye">${esc(f.eyebrow)}</p>
        <h2>${f.heading.split('*').map((t, i) => (i % 2 ? `<em>${esc(t)}</em>` : esc(t))).join('')}</h2>
        <p class="rp-lead">${esc(f.lead)}</p>
        ${deco(f.art.divider, 'rp-div')}
      </div>
      <form class="rp-news" data-newsletter="${esc(n.endpoint)}" data-ok="${esc(n.success)}">
        <div><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></div>
        <div>
          <div class="rp-campos">
            <input name="name" aria-label="Seu nome" placeholder="Seu nome" autocomplete="name" required maxlength="120" />
            <input name="email" type="email" aria-label="Seu e-mail" placeholder="Seu e-mail" autocomplete="email" required maxlength="160" />
            <input class="rp-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <button type="submit">${esc(n.button)}</button>
          </div>
          <label class="rp-ok"><input type="checkbox" required /> <span>Quero receber e-mails e aceito a <a href="${url(n.privacyUrl)}" target="_blank" rel="noopener">política de privacidade</a>. Posso sair quando quiser.</span></label>
          <p class="rp-st" role="status" aria-live="polite"></p>
        </div>
      </form>
      <div class="rp-cols">
        <div class="rp-logo"><img src="${url(f.logo)}" alt="${esc(f.logoAlt)}" loading="lazy" /></div>
${f.columns.map((c) => `        <nav aria-label="${esc(c.title)}"><h3>${esc(c.title)}</h3><ul>${c.links.map((l) => `<li>${link(l)}</li>`).join('')}</ul></nav>`).join('\n')}
      </div>
      <section class="rp-apoio" aria-label="${esc(f.support.title)}">
        <h3>${esc(f.support.title)}</h3>
        <ul>${f.support.logos.map((l) => `<li><img src="${url(l.src)}" alt="${esc(l.alt)}" loading="lazy" /></li>`).join('')}</ul>
        <p>${esc(f.support.text)}</p>
      </section>
      <div class="rp-fim">
        <div class="rp-real">
          <p class="rp-real__t">Realização</p>
          <p class="rp-real__logos"><img src="/assets/v2/logos/ibiete-branco.webp" alt="Instituto Ibietê" loading="lazy" /><img src="/assets/v2/logos/shivashakti.webp" alt="ShivaShakti" loading="lazy" /></p>
          <p>${esc(f.company)}</p>
          <p>© <span data-year>2026</span> ${esc(f.copyright)}</p>
        </div>
        <div class="rp-meio">
          <p class="rp-aviso">${esc(f.notice)}</p>
          <p class="rp-legal">${f.legal.map(link).join('')}</p>
        </div>
        <p class="rp-sign">${deco(f.art.sprout)}<span>${f.sign.map((s) => `<span>${esc(s)}</span>`).join('')}</span></p>
      </div>
      <p class="rp-selo">Site gerenciado por <a href="https://naiian.one" target="_blank" rel="noopener">NAIIAN ONE</a></p>
    </div>
  </footer>`;
}
