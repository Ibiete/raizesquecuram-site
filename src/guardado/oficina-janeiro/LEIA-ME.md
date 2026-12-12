# Oficina de janeiro (Farmácia Viva) — guardada em 12/12/2026

Escondida do site a pedido do Shawã enquanto não se decide se ela acontece. Nada aqui é publicado.

Para trazer de volta:
1. `bloco-inicio.html`: colar em `src/pages/index.html`, antes de `<!-- 06 · Festival Online -->`.
2. `aprender.html`: a página Aprender inteira como era (modelos, facilitador, formulário, perguntas). Copiar as seções desejadas para `src/pages/aprender.html`, sem perder as trilhas.
3. Formulário geral (`src/partials/form-dialog.html`), opção do select:
   `<option value="Oficina Farmácia Viva">Oficina presencial Farmácia Viva</option>`
4. `js/site.js`, dentro de `PRESETS`:
   `oficina: { interesse: 'Oficina Farmácia Viva', eyebrow: 'Oficina presencial', title: 'Quatro modelos de farmácia viva.', intro: 'As datas e o local da próxima turma estão em confirmação (previsão: janeiro de 2027, no Espírito Santo). Deixe seu contato para receber a abertura das inscrições em primeira mão.' },`
5. Conferir datas e local, subir `ASSET_VERSION` e rodar `npm run build`.
