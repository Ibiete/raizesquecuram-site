# Troca o <main> de cada página interna pelo layout v2 (src/v2/<pagina>.html) e liga paginas-v2.css.
import sys,re,pathlib
for nome in sys.argv[1:]:
    p=pathlib.Path(f'src/pages/{nome}.html'); h=p.read_text()
    novo=pathlib.Path(f'src/v2/{nome}.html').read_text().strip()
    # formulários originais (mantidos iguais, com os ganchos do site.js/internas.js)
    novo=re.sub(r'@@FORM:([a-z0-9-]+)@@',lambda m:pathlib.Path(f'src/v2/forms/{m.group(1)}.html').read_text().strip(),novo)
    # crédito das fotos do Freepik usadas na página (licença gratuita pede atribuição)
    aut={}
    for l in pathlib.Path('src/v2/freepik-autores.tsv').read_text().split('\n'):
        if l.strip(): k,v=l.split('\t'); aut[k]=v
    usados=sorted(set(re.findall(r'/assets/fotos/fp-([a-z-]+)\.webp',novo)))
    if usados:
        nomes=sorted(set(aut[u] for u in usados))
        cred='<p class="v2-creditos">Algumas fotos: '+', '.join(f'imagem de {n}' for n in nomes)+' no Freepik. As demais são de encontros do Instituto Ibietê, da Matriarquia e da Tenda Shakti.</p>'
        i=novo.rfind('</section>'); j=novo.rfind('</div>',0,i)
        novo=novo[:j]+cred+novo[j:]
    a=h.index('<main'); b=h.index('</main>')+len('</main>')
    h=h[:a]+novo+h[b:]
    if 'paginas-v2.css' not in h:
        h=h.replace('<link rel="stylesheet" href="/css/estilo-v2.css','<link rel="stylesheet" href="/css/paginas-v2.css?v=1" />\n  <link rel="stylesheet" href="/css/estilo-v2.css',1)
    p.write_text(h); print('ok',nome)
