// Monta as páginas: src/pages/<nome>.html + partials (topo, rodapé, formulário)
// → index.html na raiz ou <nome>/index.html (URL limpa /<nome>/).
// Os arquivos gerados são versionados (o Dockerfile só copia, sem Node).
import fs from 'node:fs';
import path from 'node:path';
import { rodape } from './rodape.mjs';

const root = path.resolve('.');
const partial = (n) => fs.readFileSync(path.join(root, 'src/partials', `${n}.html`), 'utf8').replace(/\n$/, '');
const config = JSON.parse(fs.readFileSync(path.join(root, 'src/config.json'), 'utf8'));
const ga = config.googleAnalytics.trim();
if (ga && !/^G-[A-Z0-9]+$/.test(ga)) throw new Error('googleAnalytics em src/config.json deve ser como G-ABC123');
// texto da política de privacidade: entra sozinho quando o Analytics é ligado
const medicao = ga ? `    <h2 id="medicao">Medição de visitas</h2>
    <p>Se você aceitar, usamos o Google Analytics para saber quantas pessoas visitam o site e quais páginas ajudam mais. Ele usa cookies e envia ao Google dados da visita. Se recusar, nada disso é carregado. <button type="button" class="btn btn-ghost btn-sm" data-medicao>Mudar minha escolha</button></p>` : '';
const parts = { medicao, header: partial('header'), footer: rodape(root), 'form-dialog': partial('form-dialog') };
const ASSET_VERSION = process.env.ASSET_VERSION || '11';

const paginas = [];
// páginas de src/pages e de uma subpasta (src/pages/blog/<slug>.html → /blog/<slug>/)
const arquivos = [];
for (const f of fs.readdirSync(path.join(root, 'src/pages'), { withFileTypes: true })) {
  if (f.isFile() && f.name.endsWith('.html')) arquivos.push(f.name);
  else if (f.isDirectory()) for (const g of fs.readdirSync(path.join(root, 'src/pages', f.name))) if (g.endsWith('.html')) arquivos.push(`${f.name}/${g}`);
}
for (const file of arquivos) {
  const name = file.replace(/\.html$/, '');
  let html = fs.readFileSync(path.join(root, 'src/pages', file), 'utf8');
  html = html.replace(/^[ \t]*<!-- @([\w-]+) -->/gm, (m, key) => {
    if (!(key in parts)) throw new Error(`partial desconhecido: ${key} em ${file}`);
    return parts[key];
  });
  // crédito das fotos (Freepik etc.): sai do fim da página e vai para o rodapé, logo depois do quadro Apoio
  const cred = html.match(/[ \t]*<p class="v2-creditos"[^>]*>[\s\S]*?<\/p>\n?/);
  if (cred) {
    html = html.replace(cred[0], '');
    const ap = html.indexOf('class="rp-apoio"');
    if (ap < 0) throw new Error(`crédito de fotos sem rodapé em ${file}`);
    const fim = html.indexOf('</section>', ap) + '</section>'.length;
    html = html.slice(0, fim) + '\n      ' + cred[0].trim().replace(/<p class="v2-creditos"[^>]*>/, '<p class="v2-creditos rp-creditos">') + html.slice(fim);
  }
  // item de menu da página atual
  html = html.replace(`data-nav="${name.split('/')[0]}"`, `data-nav="${name.split('/')[0]}" aria-current="page"`);
  if (ga) html = html.replace('</body>', `  <script src="/js/medicao.js?v=1" data-ga="${ga}" defer></script>\n</body>`);
  html = html.replace(/(\/(?:css|js)\/[\w-]+\.(?:css|js))\?v=\d+/g, `$1?v=${ASSET_VERSION}`);
  // endereço oficial, buscadores e cartão de compartilhamento
  const noindex = /<meta name="robots" content="noindex"/.test(html);
  const url = config.url + (name === 'index' ? '/' : noindex ? `/${name}.html` : `/${name}/`);
  html = html.replace(/^  <meta property="og:(?:image|url|type)".*\n/gm, '');
  // a página pode pedir imagem e tipo próprios (posts do blog): <meta name="rq-og-image|rq-og-type" content="...">
  const ogImg = html.match(/^  <meta name="rq-og-image" content="([^"]+)" \/>\n/m), ogType = html.match(/^  <meta name="rq-og-type" content="([^"]+)" \/>\n/m);
  html = html.replace(/^  <meta name="rq-og-(?:image|type)".*\n/gm, '');
  html = html.replace('</head>', `  <link rel="canonical" href="${url}" />
${noindex ? '' : `  <meta property="og:type" content="${ogType ? ogType[1] : 'website'}" />
  <meta property="og:site_name" content="Raízes que Curam" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${config.url}${ogImg ? ogImg[1] : config.imagemCompartilhar}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
`}</head>`);
  if (!noindex) paginas.push(url);
  const out = name === 'index' ? 'index.html' : ['privacidade', 'termos'].includes(name) ? `${name}.html` : path.join(name, 'index.html');
  fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
  // o comentário vai depois do <!DOCTYPE> (antes dele o navegador cai em quirks mode)
  html = html.replace(/^(<!DOCTYPE html>\n)/i, '$1<!-- Gerado por scripts/build.mjs a partir de src/ — não editar aqui -->\n');
  fs.writeFileSync(path.join(root, out), html);
  console.log('→', out);
}
paginas.sort((a, b) => a.length - b.length || a.localeCompare(b));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.url}/sitemap.xml\n`);
console.log('→ sitemap.xml, robots.txt', ga ? `| Analytics ligado (${ga})` : '| Analytics desligado');
