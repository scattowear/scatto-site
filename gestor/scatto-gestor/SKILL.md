---
name: scatto-gestor
description: Painel de gestão do site da Scatto (scattowear/scatto-site). Use quando alguém da Scatto quiser ver o que está no ar ou mudar o conteúdo do site: marcar peça, cor ou tamanho como esgotado, mudar preço, nome ou descrição de camiseta, trocar textos, fotos do banner, nome da coleção, link do canal ou contatos; ou quando colar um "PEDIDO DE ALTERAÇÃO" gerado pelo painel; ou quando disser "subir"/"publicar" o site. Não use pra mudar layout, estilo ou estrutura do site.
---

# Gestor do site da Scatto

O site da Scatto é estático e fica no repositório GitHub **scattowear/scatto-site** (branch `main`). Todo push na `main` publica sozinho no Cloudflare (https://scatto-site.scattowear.workers.dev, depois scattowear.com.br) em 1 ou 2 minutos.

Tudo o que muda no dia a dia fica num arquivo só: **`content.js`** na raiz do repositório. Ele define `window.SCATTO_CONTENT = { ... };` com um objeto JSON. Esta skill mexe **apenas** nesse arquivo (e, se pedirem foto nova, adiciona a imagem em `assets/images/`). Nunca altere `index.html`, `css/` ou `js/` por esta skill: isso é mudança de estrutura e deve ser pedida à parte, seguindo o `CLAUDE.md` do repositório.

## Onde usar: Claude Code (recomendado)

O jeito completo é pelo **Claude Code**, que consegue gravar no repositório e publicar com o comando "subir". No Claude web/app comum dá pra preparar as mudanças, mas a publicação fica manual (3 cliques no GitHub).

Ao começar, veja se você está no Claude Code com o repositório scattowear/scatto-site aberto (existe `content.js` e `CLAUDE.md` na pasta de trabalho). Se **não** estiver, explique em poucas linhas e siga com o fallback do Claude web:

1. Abrir **https://claude.ai/code** (ou a aba **Code** do app do Claude).
2. Na primeira vez, conectar o GitHub e autorizar a conta que tem acesso ao repositório (a conta precisa ser colaboradora de scattowear/scatto-site).
3. Escolher o repositório **scattowear/scatto-site** e começar uma sessão.
4. Pedir: "abre o painel do site" ou falar direto a mudança ("a Space branca G esgotou").

Se a pessoa preferir continuar no Claude web mesmo, use o fluxo manual descrito em "No Claude web ou app".

## Regra de ouro: nada vai pro ar sem o comando

- Alterações ficam **pendentes** até a pessoa dizer claramente **"subir"** (ou "publicar", "pode subir", "manda pro ar").
- Nunca faça push, nem commit na web do GitHub, por conta própria, mesmo que o pedido pareça pequeno ou urgente.
- Antes de subir, mostre o resumo do que vai pro ar e peça a confirmação se ela ainda não foi dada para esse conjunto de mudanças.

## Fluxo

1. **Ler o que está no ar.** Pegue o `content.js` atual: no Claude Code, do clone local atualizado; no Claude web, do próprio site publicado (veja "Como acessar o repositório" abaixo).
2. **Abrir o painel.** Leia `painel.html` (nesta pasta da skill). Troque o trecho `/*__SCATTO_CONTENT__*/null` pelo objeto JSON do `content.js` (só o objeto, sem `window.SCATTO_CONTENT =` e sem `;`). Mostre o resultado como **artefato HTML** (no Claude web/app) ou salve e abra no navegador (no Claude Code). Diga em uma linha como usar: editar, clicar em "Revisar alterações", "Copiar pedido" e colar no chat.
   - Se a pessoa pedir algo simples direto no chat ("a Space branca G esgotou"), pode pular o painel e aplicar direto no objeto, mostrando o resumo.
3. **Receber o pedido.** O painel gera um texto que começa com `SCATTO · PEDIDO DE ALTERAÇÃO`, com um resumo e o objeto completo em JSON. Valide antes de aplicar (veja "Validação").
4. **Aplicar como pendente.** Monte o novo `content.js` mantendo o comentário do topo e o formato `window.SCATTO_CONTENT = {...};` (JSON com 2 espaços). Mostre um resumo curto do que mudou. Não publique.
5. **Subir só com o comando.** Quando a pessoa disser "subir", publique (veja abaixo) e, depois de uns 2 minutos, confira o site no ar se tiver acesso à internet.

## Como acessar o repositório

### No Claude Code (claude.ai/code, app ou computador)
- O repositório já vem aberto na sessão (claude.ai/code) ou num clone local. No computador, se não houver clone: `git clone https://github.com/scattowear/scatto-site.git` (o login do GitHub abre no navegador).
- Antes de começar: atualize a `main` (`git pull`).
- Painel: se a sessão consegue mostrar HTML (artefato ou navegador), abra o `painel.html` com o conteúdo injetado; no computador ele também abre servido pela pasta do site em `gestor/scatto-gestor/painel.html` (lê `../../content.js` sozinho). Se não der pra mostrar HTML, trabalhe por conversa: pergunte o que mudou e mostre o resumo antes/depois.
- Aplicar: escrever `content.js` (e fotos novas em `assets/images/`), conferir que o JSON é válido e fazer **commit** com mensagem clara (ex.: "Conteúdo: Surplus esgotada, preço da Space"). Não fazer push. Diga que está **pendente**.
- Subir (só com o comando): o Cloudflare publica a partir da branch **`main`**, então a mudança precisa chegar na `main`. Faça o commit na `main` e `git push origin main`. Se a sessão só permitir enviar para outra branch, envie a branch, abra um pull request para `main` e diga à pessoa que o site vai pro ar quando ela clicar em **Merge** no GitHub (o merge é o "subir").
- Depois de subir, confira em 1 ou 2 minutos se https://scattowear.com.br/content.js (ou https://scatto-site.scattowear.workers.dev/content.js) já mostra a mudança.

### No Claude web ou app (claude.ai)
- Leitura, nesta ordem (o repositório é **privado**, então não tente abrir o link do GitHub direto):
  1. Busque o arquivo publicado do site: https://scattowear.com.br/content.js e, se falhar, https://scatto-site.scattowear.workers.dev/content.js (use a ferramenta de buscar páginas). Esse é exatamente o conteúdo que está no ar. Extraia o objeto entre o primeiro `{` e o último `}`.
  2. Se a resposta for a página HTML do site em vez do arquivo (o site no ar ainda é de antes do `content.js`), avise: "o site no ar ainda não tem o painel; precisa subir a versão nova pelo computador primeiro". Se a pessoa tiver o arquivo, siga com o passo 3.
  3. Se o conector do GitHub estiver ligado com acesso a scattowear/scatto-site, leia `content.js` por ele.
  4. Só se nada disso funcionar, peça pra pessoa enviar ou colar o `content.js`.
- Lembre que o que está no ar pode estar atrás de mudanças pendentes que ainda não subiram: se a pessoa colar um pedido mais novo, use o dela.
- O Claude web não consegue gravar no GitHub. Então "aplicar" = entregar o novo `content.js` completo, pronto, num bloco de código ou arquivo.
- Subir (só com o comando): explique em 3 passos curtos: abrir https://github.com/scattowear/scatto-site/edit/main/content.js, apagar tudo e colar o novo conteúdo, clicar em **Commit changes**. Em 1 ou 2 minutos está no ar.
- Foto nova: a pessoa envia em https://github.com/scattowear/scatto-site/upload/main/assets/images e o `content.js` aponta pra `assets/images/<nome-do-arquivo>`.

## Formato do conteúdo (content.js)

- `banner.titulo`: texto; `\n` quebra a linha. `banner.fotos`: lista de caminhos; a primeira aparece primeiro e elas trocam no chiado de TV.
- `frase.texto`, `frase.assinatura`: a frase de efeito depois do banner.
- `sobre.titulo` (lista de linhas), `sobre.o_que_e`, `sobre.pra_quem_e`: modal Sobre nós.
- `colecao`: `nome` (aparece no menu, na seção e no rodapé; a coleção atual é "1nitial", sempre escrita assim, nunca "Drop"), `etiqueta`, `texto`, `especificacoes` (lista de `{nome, valor}`), `foto` (vazio = espaço reservado).
- `camisetas`: lista. Cada uma tem `id` (fixo, liga a peça à estampa desenhada: **nunca mude**), `nome`, `preco` (número, em reais), `descricao`, `caimento`, `visivel`, `esgotada`, `cor_inicial` (`preto` ou `branco`), `cores.preto|branco.disponivel` e `cores.<cor>.tamanhos_esgotados` (lista com `P`, `M`, `G`, `GG`), `medidas.<tamanho>` = `[largura, comprimento, ombro, manga]` em cm.
- `canal.titulo`, `canal.texto`, `canal.link` (link do canal do WhatsApp; vazio mostra "em breve").
- `contato.whatsapp` (só números com 55 e DDD), `contato.instagram`, `contato.tiktok` (links completos ou vazio).
- `rodape.frase`.

Como o site mostra: peça `esgotada` fica apagada com "Esgotado" no lugar do preço; cor indisponível fica riscada e mostra "Esgotado nesta cor"; tamanho esgotado aparece riscado e não abre o WhatsApp; `visivel: false` tira a peça do site.

## Validação (antes de aplicar)

- O JSON precisa ser válido e ter todas as chaves acima. Não remova chaves.
- `id` das camisetas igual ao atual, sem ids novos (peça nova com estampa nova é mudança de estrutura: avise e não faça por aqui).
- Preço número positivo; tamanhos só `P`, `M`, `G`, `GG`; cores só `preto` e `branco`; medidas 4 números por tamanho.
- WhatsApp só dígitos (10 a 13). Links começando com `https://`.
- Caminho de foto novo precisa existir no repositório (ou a pessoa precisa enviar o arquivo).
- Textos: manter o tom da marca (curto, direto, preto e branco, streetwear premium). Se um texto ficar muito longo, sugira encurtar, mas respeite a escolha da pessoa.
- Se algo estiver errado, explique em uma frase e peça a correção; não aplique pela metade.

## Jeito de falar

Responda em português, curto e direto. Diga sempre se as mudanças estão **pendentes** ou **no ar**.
