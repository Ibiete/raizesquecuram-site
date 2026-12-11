# Identidade visual — Festival em Flor

Implementação do guia oficial Raízes que Curam v1.0 enviado por Prema em 10/12/2026.

- Cores: terracota #833405; oliva #334822; creme #F5E6CA; verde profundo #0F2E18; marrom terra #402107.
- Fontes: Manrope 700 (títulos) e DM Sans 400/700 (texto e interface), hospedadas localmente com licenças OFL.
- Fontes de estilo: css/identidade.css (sistema compartilhado), css/fontes-identidade.css (fontes locais). São carregadas por todas as páginas, inclusive a política de privacidade.
- Gravuras: máscaras SVG decorativas derivadas das pranchas raster do próprio guia, não dos arquivos-mestres de ilustração. Flor: prancha Produtos e brindes; alecrim e hortelã: prancha Papelaria. Não usar estas máscaras como identificação botânica educativa. Substituir pelos vetores-mestres quando fornecidos.
- Logo: arquivos originais já existentes preservados, sem redesenho, filtros, distorção ou recorte. Margem e fundo sólido protegem a leitura da assinatura.
- Institucional: creme dominante, botânica nas bordas e área própria para foto. Blocos de contraste usam oliva e terracota, títulos e ações com tipografia encorpada. Ornamentos antigos em dourado ficam ocultos nesta direção.
- Textos, imagens de conteúdo, URLs, dados, formulários e selo NAIIAN ONE preservados. A implementação não transforma a proposta editorial de trilha, mapa ou festival em funções operantes.
- Escopo: prévia para avaliação. Não publicar em produção sem aprovação.

## Revisão de composição após avaliação de Prema

Prema rejeitou a primeira aplicação por ficar muito abaixo das pranchas. A direção vigente é expressiva, próxima dos mockups: grandes faixas terracota com título creme, diagonais oliva, gravura em reserva ampliada nas bordas, fotografia ligada à faixa, cartões creme com recortes botânicos e transições curvas. O novo css/festival-flor.css é carregado por todas as páginas após a base. Primeiros blocos usam ff-opening / ff-hero-top / ff-hero-bottom; textos e fluxos aprovados permanecem iguais. Rodapé combina chamada terracota e navegação oliva. Camomila decorativa também derivada da prancha Papelaria. Esta revisão substitui a interpretação visual excessivamente contida da primeira aplicação, não os tokens oficiais.

### Correção de encaixe do bloco inicial

Após a crítica de Prema à desconexão entre curvas e plantas, a home passou a usar uma arte frontal SVG autocontida: home-curvas-integradas.svg. O campo terracota, as duas áreas oliva, suas linhas de contorno e as gravuras compartilham o mesmo viewBox. As gravuras de alecrim e hortelã ficam dentro de clipPaths idênticos às áreas oliva; não usar novamente manchas CSS e gravuras independentes. A flor tem contorno creme derivado da própria gravura, sem placa circular inventada. A composição móvel usa home-curvas-mobile.svg, com a decoração restrita à fotografia. A foto e a copy aprovadas foram preservadas.

## Refinamento de 11/12 — grafismos e movimento

A gravura original de calêndula era um recorte incompleto da prancha. Para exibir a cabeça floral inteira, `calendula-inteira.png` foi extraída da aplicação na camiseta da prancha Produtos e brindes (imagem incorporada img-27 do guia). O fundo e os ramos vizinhos foram removidos. Continua sendo uma aproximação decorativa de baixa resolução, não um vetor-mestre botânico.

`composicao-botanica-hero.svg` e `composicao-hortela.svg` embutem os desenhos e usam a mesma geometria para o campo colorido e o recorte das gravuras. Novas curvas de transição, alinhamentos escalonados, cartões assimétricos e logo maior foram aplicados apenas na prévia, com os textos e as fotos preservados. As áreas dos grafismos no celular têm espaço separado da leitura e dos botões.
