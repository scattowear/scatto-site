# Site da Scatto

Site da Scatto, marca de camisetas oversized. É um site estático (HTML, CSS e JavaScript puros, sem build), publicado no Cloudflare.

## Como publicar

- O repositório está ligado ao Worker `scatto-site` no Cloudflare (Workers Builds).
- Todo push na branch `main` publica o site sozinho em poucos minutos. Não precisa rodar nada localmente.
- **Nunca dê push sem a pessoa mandar "subir".** Trabalhe e faça commit só localmente até o comando.
- A configuração está em `wrangler.jsonc`. O arquivo `.assetsignore` lista o que não vai pro ar (docs, este arquivo etc.).
- Antes de dar push, abra o `index.html` no navegador (ou rode `python -m http.server`) e confira desktop, tablet e celular, nos temas claro e escuro.

## Estrutura

```
content.js        CONTEÚDO editável (peças, esgotados, preços, textos, banner, contatos)
index.html        página única (header, hero, manifesto, Vista Scatto, coleção, canal, rodapé, modais)
css/style.css     todo o estilo; temas por variáveis CSS (:root e :root[data-theme="dark"])
js/main.js        camisetas, WhatsApp, modais, tema, animações (um único loop rAF)
assets/images/    fotos do banner (capa.png, capa-2.png) e logos
assets/fonts/     fontes
docs/             anotações, não vão pro ar
gestor/           skill "scatto-gestor" (painel de gestão do conteúdo), não vai pro ar
```

## Onde mudar as coisas

Conteúdo do dia a dia (peças, preços, cores e tamanhos esgotados, textos, fotos do banner, coleção, canal e contatos) fica em `content.js` e é editado pela skill `gestor/scatto-gestor`. O `js/main.js` só lê esse arquivo. Abaixo, o que é estrutura:

- **Camisetas**: dados em `content.js` (`camisetas`); `js/main.js` monta os cards (`TEES`, `quickHtml`). Tamanhos em `SIZES`. O `id` liga a peça à estampa.
- **Estampas desenhadas nos cards**: objeto `PRINTS` em `js/main.js` (provisórias, até ter fotos reais).
- **WhatsApp da loja**: `contato.whatsapp` em `content.js`.
  - Compra (barra de tamanhos do card): "Olá! Tenho interesse em comprar a Camiseta {nome}, na cor {cor}, tamanho {T}."
  - Botão flutuante "Fale conosco": "Olá! Gostaria de tirar uma dúvida com a Scatto."
- **Canal de lançamentos**: `canal.link` em `content.js`. Vazio mostra o aviso "em breve".
- **Fotos do banner**: `banner.fotos` em `content.js`. A troca acontece no chiado grande de TV.
- **Coleção atual**: seção `#drop` em `index.html`. O id `#drop` não muda quando a coleção trocar; só o texto. O botão "Ver coleção" do Sobre nós aponta pra `#drop`.
- **Sobre nós**: modal `#about` em `index.html`.

## Estilo da marca (seguir sempre)

- Só preto e branco. Visual clean, streetwear premium, minimalista.
- Textos pequenos e elegantes. Evitar títulos gigantes, poluição visual, faixas de texto correndo, números no menu.
- A coleção atual se chama **1nitial**. Escrever só "1nitial", nunca "Drop" ou "Coleção 1nitial".
- Menu: Home, Vista Scatto (vai pras camisetas), 1nitial (vai pra coleção), Sobre nós (abre o modal).
- Nomes das camisetas em inglês (Concrete, Space, Surplus).
- Compra só pela barra de tamanhos de cada card, que abre o WhatsApp. Não tem carrinho nem botão Comprar no topo.
- Tema escuro: vidro cinza espelhado, com elementos de fundo suaves.
- Efeitos: chiado de TV sutil (abertura, banner, botão do WhatsApp), divisores com linha, "+" e o "S".
- Cuidado técnico: nunca colocar `filter` em filhos de um elemento com `backdrop-filter` (quebra no celular).
