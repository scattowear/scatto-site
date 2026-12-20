# Site da Scatto

Scatto: streetwear premium para o dia inteiro, de Campina Grande (PB). O treino é o DNA, mas aparece nas imagens e na comunidade, não nos textos. Camisetas oversized 100% algodão, produzidas sob encomenda. O site é a vitrine e leva o cliente ao WhatsApp.

## Como publicar

- O repositório está ligado ao Worker `scatto-site` no Cloudflare (Workers Builds). Todo push na branch `main` publica sozinho em 1 ou 2 minutos (scattowear.com.br).
- **Nunca dê push sem a pessoa mandar "subir".** Trabalhe e faça commit só localmente até o comando.
- `.assetsignore` lista o que não vai pro ar (docs, gestor, este arquivo etc.).

## Estrutura

Um único `index.html`, com CSS e JS embutidos (só Google Fonts externo). Logos em `assets/images/`.

No topo do `<script>` ficam as constantes editáveis: `WHATSAPP_NUMERO`, `NOME_COLECAO`, `PRAZO_PRODUCAO_DIAS`, `GRAMATURA`, `ENTREGA_TEXTO`, `PRODUTOS`, `CORES`, `TAMANHOS`, `MEDIDAS` (guia de tamanhos), `FICHA` (a peça) e `ROLES` (rolês da comunidade).

A finalização do pedido fica isolada em `finalizarPedido()` / `mensagemDoPedido()`: hoje abre o WhatsApp; para um checkout de verdade, troque só essa função.

Seções: menu (Coleção, Comunidade, Sobre, Meu pedido), hero, faixa, vitrine com filtro por cor (cards só com imagem, nome, cor e preço), A peça, O cuidado, manifesto (seção escura), Comunidade e Rolês Scatto, lista de novidades (demonstração), Atendimento (perguntas em acordeão) e rodapé. Página da peça em tela cheia pelo endereço #tee-01/preto (galeria, cor, tamanho, acordeões, próxima peça). Painel lateral "Meu pedido" e diálogo "Guia de tamanhos". Peças em `MODELOS` (TEE 01, TEE 02 — DETALHE COSTAS); fotos reais entram em `FOTOS` (carregam com lazy loading).

O painel/skill em `gestor/` ainda lê o antigo `content.js` e precisa ser adaptado a esta estrutura.

## Regras de marca (seguir sempre)

- "Treino", "academia", "pós-treino" no máximo 1 ou 2 vezes no site e nunca em títulos. Textos falam de dia, rotina, rua, cidade, conforto, presença.
- A coleção atual se chama "Day One" (constante NOME_COLECAO), sempre com essa grafia e sem "Coleção" antes.
- Vocabulário: nunca a palavra "drop" (use "coleção"). Nada de escassez ou exclusividade ("esgotado", "últimas peças", "limitada", "sem reposição", contagem regressiva). "Premium", nunca "luxo".
- A noite só aparece como parte do dia (ex.: barzinho às 20h), nunca como estética noturna. Sem madrugada, São Paulo, câmera/REC, vermelho. O nome "scatto" (o disparo, o arranque) só de forma sutil.
- Só camisetas oversized de algodão nesta fase. Não prometer performance (algodão não é técnico).
- Não mencionar frete para o Brasil nem pagamento online por enquanto.
- Nada de "produzida após o pedido", encomenda ou prazo de entrega no site. Valor da entrega: link "Consultar valor da entrega" abre o WhatsApp pedindo o CEP.
- Loja premium: o WhatsApp nunca é anunciado como processo de compra. Ele só aparece como "atendimento personalizado" ao clicar "Finalizar pedido" (e em "Falar com o atendimento"). Sem "Como comprar", sem verde do WhatsApp, sem "chama no zap". Use "atendimento", "pedido", "finalizar". Constante TROCAS_TEXTO guarda a política de trocas.
- Tom: PT-BR, frases curtas, calmo e confiante, sem exclamações nem gírias forçadas.
- Visual: manhã cedo, luz natural, muito espaço. Off-white #F4F1EC, areia #E7E1D6, preto lavado #1C1C1C, texto #161616, cinza quente no secundário, um detalhe verde-musgo #4F5B3A (variável `--accent`, usar pouco). Inter + Instrument Serif. Animações só fade + leve subida, respeitando prefers-reduced-motion. Mobile first, alvos de toque ≥ 44px.
- Mensagens do WhatsApp com acentos e quebras de linha, sempre via `encodeURIComponent`.
- Padrão premium internacional (espírito Cole Buxton, Aesop, COS, Lemaire): pouco texto, muito espaço, rótulos em caixa alta 11px com letter-spacing .16em, títulos leves, preços sem centavos e com números tabulares, transições lentas (~800ms), nada de parcelamento, desconto ou promoção.
- Vitrine "Camisetas" (id #colecao): carrossel horizontal com scroll-snap, setas e filtro por modelo. Um card por modelo, cor escolhida nas bolinhas do card. Produtos no array `PRODUTOS` { id, modelo, nome, descricao, preco, colecao, cores: [{ nome, hex, foto }] }; `colecao` mostra o selo ("Day One") ou fica vazio. A vitrine não é "da coleção Day One".
- Dados reais do fornecedor (20/12/2026): malha 100% algodão, 200 g/m², fio 26.1 penteado, pré-encolhida, corte oversized. Nunca "algodão pesado"/heavyweight/outra gramatura. Tamanhos PP, P, M, G, GG, G1, G2 com medidas reais em `MEDIDAS`. Cores: Preto, Off-white, Preto estonado, Verde militar, Marrom, Cinza envelhecido (máx. 3 por modelo).
