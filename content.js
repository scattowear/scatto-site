// =========================================================
// CONTEÚDO DO SITE DA SCATTO
// Tudo o que muda no dia a dia fica aqui: peças, preços, cores e tamanhos
// esgotados, textos, fotos do banner e contatos. O layout não fica aqui.
// Edite pelo painel de gestão (skill scatto-gestor) ou à mão, mantendo o
// formato JSON abaixo (aspas duplas, sem vírgula sobrando).
// =========================================================
window.SCATTO_CONTENT = {
  "banner": {
    "titulo": "Feito pra\nocupar espaço.",
    "fotos": ["assets/images/capa.png", "assets/images/capa-2.png"]
  },
  "frase": {
    "texto": "Sua presença não precisa de explicação. Seu estilo fala por você.",
    "assinatura": "— Scatto"
  },
  "sobre": {
    "titulo": ["Roupa grande", "pra quem não", "cabe em pouco."],
    "o_que_e": "A Scatto é uma marca de camisetas oversized feita no Brasil. Algodão pesado, corte reto, ombro caído e estampas pensadas pra durar mais que uma estação. Coleções pequenas, poucas peças, sem reposição infinita.",
    "pra_quem_e": "Pra quem vive a cidade e se veste pra ela. Pra quem prefere uma peça boa a dez peças iguais e quer conforto sem abrir mão de presença. Se você ocupa espaço, a Scatto foi feita pra você."
  },
  "colecao": {
    "nome": "1nitial",
    "etiqueta": "Oversized",
    "texto": "Camiseta boxy, ombro caído e tecido encorpado, em preto e branco. Pensada pra cidade.",
    "especificacoes": [
      { "nome": "Tecido", "valor": "100% algodão" },
      { "nome": "Gramatura", "valor": "240 g/m²" },
      { "nome": "Modelagem", "valor": "Oversized" }
    ],
    "foto": ""
  },
  "camisetas": [
    {
      "id": 1,
      "nome": "Concrete",
      "preco": 179,
      "descricao": "Emblema grande nas costas",
      "caimento": "Boxy, ombro caído e comprimento padrão.",
      "visivel": true,
      "esgotada": false,
      "cor_inicial": "preto",
      "cores": {
        "preto": { "disponivel": true, "tamanhos_esgotados": [] },
        "branco": { "disponivel": true, "tamanhos_esgotados": [] }
      },
      "medidas": { "P": [56, 70, 60, 22], "M": [58, 72, 62, 23], "G": [61, 74, 65, 24], "GG": [64, 76, 68, 25] }
    },
    {
      "id": 2,
      "nome": "Space",
      "preco": 179,
      "descricao": "Círculos e frase nas costas",
      "caimento": "Mais solta e um pouco mais longa.",
      "visivel": true,
      "esgotada": false,
      "cor_inicial": "branco",
      "cores": {
        "preto": { "disponivel": true, "tamanhos_esgotados": [] },
        "branco": { "disponivel": true, "tamanhos_esgotados": [] }
      },
      "medidas": { "P": [58, 73, 62, 23], "M": [60, 75, 64, 24], "G": [63, 77, 67, 25], "GG": [66, 79, 70, 26] }
    },
    {
      "id": 3,
      "nome": "Surplus",
      "preco": 179,
      "descricao": "Barras em degradê nas costas",
      "caimento": "Bem larga e mais curta, caimento quadrado.",
      "visivel": true,
      "esgotada": false,
      "cor_inicial": "preto",
      "cores": {
        "preto": { "disponivel": true, "tamanhos_esgotados": [] },
        "branco": { "disponivel": true, "tamanhos_esgotados": [] }
      },
      "medidas": { "P": [60, 68, 64, 22], "M": [62, 70, 66, 23], "G": [65, 72, 69, 24], "GG": [68, 74, 72, 25] }
    }
  ],
  "canal": {
    "titulo": "Fique por dentro dos lançamentos primeiro.",
    "texto": "Entre no canal da Scatto no WhatsApp e veja as novas peças antes de todo mundo.",
    "link": ""
  },
  "contato": {
    "whatsapp": "558393706021",
    "instagram": "",
    "tiktok": ""
  },
  "rodape": {
    "frase": "Feito pra ocupar espaço."
  }
};
