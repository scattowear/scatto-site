// =========================================================
// SCATTO v6 — visual clean + coleção 1nitial com 3 estampas
// =========================================================

const fine = matchMedia("(pointer: fine)").matches;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ----- Conteúdo editável (content.js) -----
const C = window.SCATTO_CONTENT || {};
const getC = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
const esc = (v) => String(v).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
document.querySelectorAll("[data-c]").forEach((el) => {
  const v = getC(el.dataset.c);
  if (typeof v === "string" && v) el.innerHTML = esc(v).replace(/\n/g, "<br>");
});
(() => {
  const col = C.colecao || {};
  if (col.nome) document.title = `SCATTO | ${col.nome}`;
  const t = C.sobre && C.sobre.titulo;
  if (Array.isArray(t) && t.length) document.getElementById("aboutTitle").innerHTML =
    t.map((l) => `<span class="about__line"><span>${esc(l)}</span></span>`).join("");
  if (Array.isArray(col.especificacoes)) document.getElementById("dropSpecs").innerHTML =
    col.especificacoes.map((e) => `<li><span>${esc(e.nome)}</span><span>${esc(e.valor)}</span></li>`).join("");
  if (col.foto) { const img = document.getElementById("dropImg"); img.style.backgroundImage = `url("${col.foto}")`; img.classList.add("has-photo"); }
  const foto = C.banner && C.banner.fotos && C.banner.fotos[0];
  if (foto) document.querySelectorAll("#heroImg img").forEach((i) => (i.src = foto));
  const ct = C.contato || {};
  [["instagram", "socialIg"], ["tiktok", "socialTt"]].forEach(([k, id]) => { if (ct[k]) { const a = document.getElementById(id); a.href = ct[k]; a.target = "_blank"; a.rel = "noopener"; } });
  const foot = document.getElementById("footTees");
  if (foot && Array.isArray(C.camisetas)) foot.innerHTML = `<h4 class="label">${esc(col.nome || "Coleção")}</h4>` +
    C.camisetas.filter((x) => x.visivel !== false).map((x) => `<a href="#shop">${esc(x.nome)}</a>`).join("");
})();

// ----- Desenhos do logo (mesmo de assets/images) -----
const EMBLEM = '<path d="M612 300H1113L1043 353H600C568 353 545 370 545 387C545 405 562 420 585 420H972L900 472H585C530 472 484 440 484 393C484 340 545 300 612 300Z"/><path d="M473 524H1126L1038 586H408Z"/><path d="M511 647H980L898 716H595Z"/>';
const LETTERS = [
  '<path fill="none" stroke="currentColor" stroke-width="18" d="M352 299H173A24 24 0 0 0 149 323A24 24 0 0 0 173 347H320A23 23 0 0 1 343 370A23 23 0 0 1 320 393H140"/>',
  '<path fill="none" stroke="currentColor" stroke-width="18" d="M705 299H528A24 24 0 0 0 504 323V369A24 24 0 0 0 528 393H705"/>',
  '<path d="M820 402L952 290H968L1098 402H1066L960 314L852 402Z"/>',
  '<path d="M1205 290H1390V308H1309V402H1287V308H1205Z"/>',
  '<path d="M1517 290H1702V308H1620V402H1598V308H1517Z"/>',
  '<rect fill="none" stroke="currentColor" stroke-width="18" x="1837" y="299" width="186" height="94" rx="38"/>',
];
document.querySelectorAll("[data-logotype]").forEach((el) => {
  el.innerHTML = `<svg class="logotype" viewBox="128 286 1912 120" fill="currentColor" aria-hidden="true">${
    LETTERS.map((l, i) => `<g class="ltr" style="--i:${i}">${l}</g>`).join("")
  }</svg>`;
});

// ----- As 3 camisetas (troque nomes, preços e estampas pelos reais) -----
// As estampas abaixo são desenhos provisórios só pra mostrar o lugar delas.
const TEE_PATH = "M30 10l14-6h12l14 6 22 14-10 16-12-6v58H30V34l-12 6L8 24z";
const PRINTS = {
  1: { // Concreto: emblema pequeno no peito, emblema grande nas costas
    front: (c) => `<g fill="${c}" transform="translate(53 25) scale(.0125) translate(-404 -296)">${EMBLEM}</g>`,
    back:  (c) => `<g fill="${c}" transform="translate(36 32) scale(.038) translate(-404 -296)">${EMBLEM}</g>`,
  },
  2: { // Espaço: nome no peito, círculos nas costas
    front: (c) => `<g color="${c}" fill="${c}" transform="translate(41 27) scale(.0094) translate(-128 -286)">${LETTERS.join("")}</g>`,
    back:  (c) => `<g fill="none" stroke="${c}" stroke-width="1.2"><circle cx="50" cy="50" r="15"/><circle cx="50" cy="50" r="10"/><circle cx="50" cy="50" r="5"/></g>
                   <text x="50" y="76" fill="${c}" font-family="Space Mono" font-size="3.2" text-anchor="middle" letter-spacing=".4">OCUPAR ESPAÇO</text>`,
  },
  3: { // Sobra: número no peito, barras nas costas
    front: (c) => `<text x="58" y="31" fill="${c}" font-family="Space Mono" font-size="4.2" font-weight="700">03</text>`,
    back:  (c) => `<g fill="${c}"><rect x="34" y="30" width="32" height="4"/><rect x="34" y="37" width="26" height="4"/><rect x="34" y="44" width="20" height="4"/><rect x="34" y="51" width="14" height="4"/></g>
                   <text x="34" y="64" fill="${c}" font-family="Space Mono" font-size="3.2" letter-spacing=".4">COM SOBRA</text>`,
  },
};
const TEES = (C.camisetas || []).filter((t) => t.visivel !== false).map((t) => {
  const cores = t.cores || { preto: {}, branco: {} };
  const ok = (c) => cores[c] && cores[c].disponivel !== false;
  const first = ok(t.cor_inicial) ? t.cor_inicial : (["preto", "branco"].find(ok) || t.cor_inicial || "preto");
  return { id: t.id, name: t.nome, price: t.preco, color: first, desc: t.descricao, fit: t.caimento,
           sizes: t.medidas, soldout: !!t.esgotada, cores };
});
const colorOut = (tee, c) => !tee.cores[c] || tee.cores[c].disponivel === false;
const sizeOut = (tee, c, s) => ((tee.cores[c] || {}).tamanhos_esgotados || []).includes(s);
const COLORS = { preto: { tee: "#151515", ink: "#f2f2f2" }, branco: { tee: "#fafafa", ink: "#151515" } };
const SIZES = ["P", "M", "G", "GG"];

function teeSvg(tee, color, side, cls) {
  const c = COLORS[color];
  const edge = color === "branco" ? `stroke="#cfcfcf" stroke-width=".8"` : "";
  return `<svg class="${cls}" viewBox="0 0 100 116"><path d="${TEE_PATH}" fill="${c.tee}" ${edge}/>${PRINTS[tee.id][side](c.ink)}</svg>`;
}

const teesEl = document.getElementById("tees");
function quickHtml(tee, color) {
  if (tee.soldout) return `<span>Esgotado</span>`;
  if (colorOut(tee, color)) return `<span>Esgotado nesta cor</span>`;
  return `<span>Comprar</span><div>${SIZES.map((s) => sizeOut(tee, color, s)
    ? `<button data-size="${s}" class="is-out" disabled aria-label="${s} esgotado">${s}</button>`
    : `<button data-size="${s}">${s}</button>`).join("")}</div>`;
}
teesEl.innerHTML = TEES.map((t, i) => `
  <article class="tee${t.soldout ? " is-soldout" : ""}" data-id="${t.id}" data-color="${t.color}" data-cursor="Ver" data-reveal style="transition-delay:${i * 0.08}s">
    <div class="tee__img">
      <span class="tee__tag">${t.soldout ? "Esgotado" : `Estampa ${String(t.id).padStart(2, "0")}`}</span>
      <span class="tee__side"><span>Costas</span><span>Frente</span></span>
      <div class="tee__views">${teeSvg(t, t.color, "front", "tee__front")}${teeSvg(t, t.color, "back", "tee__back")}</div>
      <div class="tee__quick">${quickHtml(t, t.color)}</div>
    </div>
    <div class="tee__info"><div><strong>Camiseta ${esc(t.name)}</strong><span class="tee__desc">${esc(t.desc || "")}</span></div><span>${t.soldout ? "Esgotado" : brl(t.price)}</span></div>
    <div class="tee__colors">
      ${["preto", "branco"].map((c) => `<button class="${t.color === c ? "is-on" : ""}${colorOut(t, c) ? " is-out" : ""}" data-color="${c}" style="background:${c === "preto" ? "#151515" : "#fafafa"}" aria-label="${c === "preto" ? "Preta" : "Branca"}${colorOut(t, c) ? " (esgotada)" : ""}"></button>`).join("")}
      <button class="tee__measure" data-measure>Ver medidas</button>
    </div>
  </article>`).join("");

// ----- Comprar pelo WhatsApp -----
// Número do WhatsApp da Scatto (tirado do QR code da loja: wa.me/message/NIHILWMHMBGEG1).
// O link curto do QR não aceita mensagem personalizada, por isso usamos o número direto.
const WHATSAPP = (C.contato && C.contato.whatsapp) || "558393706021";
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
document.getElementById("waBtn").href = waLink("Olá! Gostaria de tirar uma dúvida com a Scatto.");

const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
let toastTimer;
function showToast(msg) {
  toastText.textContent = msg;
  toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2400);
}

// ----- Celular: camisetas em rolagem lateral -----
(() => {
  const count = document.getElementById("teesCount"), bar = document.getElementById("teesBar");
  const cards = [...teesEl.querySelectorAll(".tee")];
  const pad = (n) => String(n).padStart(2, "0");
  const update = () => {
    const max = teesEl.scrollWidth - teesEl.clientWidth;
    const p = max > 0 ? teesEl.scrollLeft / max : 0;
    const i = Math.round(p * (cards.length - 1));
    count.textContent = `${pad(i + 1)} / ${pad(cards.length)}`;
    bar.style.width = `${100 / cards.length}%`;
    bar.style.transform = `translateX(${i * 100}%)`;
    document.getElementById("teesNav").classList.toggle("is-moved", teesEl.scrollLeft > 8);
  };
  teesEl.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

teesEl.addEventListener("click", (e) => {
  const card = e.target.closest(".tee");
  if (!card) return;
  const tee = TEES.find((t) => t.id === +card.dataset.id);

  // cor: troca a camiseta entre preta e branca
  const colorBtn = e.target.closest(".tee__colors button[data-color]");
  if (colorBtn) {
    card.dataset.color = colorBtn.dataset.color;
    card.querySelectorAll(".tee__colors button[data-color]").forEach((b) => b.classList.toggle("is-on", b === colorBtn));
    card.querySelector(".tee__views").innerHTML = teeSvg(tee, card.dataset.color, "front", "tee__front") + teeSvg(tee, card.dataset.color, "back", "tee__back");
    card.querySelector(".tee__quick").innerHTML = quickHtml(tee, card.dataset.color);
  }
  // medidas: abre a tabela dessa peça
  if (e.target.closest("[data-measure]")) { openSizes(tee); return; }
  // tamanho na barra rápida: abre o WhatsApp com o pedido escrito
  const sizeBtn = e.target.closest(".tee__quick button");
  if (sizeBtn && !sizeBtn.disabled) {
    const cor = card.dataset.color === "preto" ? "preta" : "branca";
    open(waLink(`Olá! Tenho interesse em comprar a Camiseta ${tee.name}, na cor ${cor}, tamanho ${sizeBtn.dataset.size}.`), "_blank", "noopener");
    showToast(`Abrindo o WhatsApp · ${tee.name} · ${cor} · ${sizeBtn.dataset.size}`);
  }
});

// ----- Tabela de medidas (modal) -----
const sizesEl = document.getElementById("sizes");
function openSizes(tee) {
  document.getElementById("sizesName").textContent = `Camiseta ${tee.name}`;
  document.getElementById("sizesFit").textContent = tee.fit;
  document.getElementById("sizesRows").innerHTML = SIZES.map((s) =>
    `<tr><th>${s}</th>${tee.sizes[s].map((v) => `<td>${v}</td>`).join("")}</tr>`).join("");
  document.getElementById("sizesAsk").href = waLink(`Olá! Tenho uma dúvida sobre o tamanho da Camiseta ${tee.name}.`);
  document.body.classList.add("sizes-open");
  sizesEl.setAttribute("aria-hidden", "false");
}
function closeSizes() {
  document.body.classList.remove("sizes-open");
  sizesEl.setAttribute("aria-hidden", "true");
}
sizesEl.addEventListener("click", (e) => { if (e.target === sizesEl || e.target.closest("[data-sizes-close]")) closeSizes(); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("sizes-open")) closeSizes(); });

// ----- Tema claro / escuro (claro é o padrão) -----
const root = document.documentElement;
document.getElementById("themeToggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("scatto-theme", root.dataset.theme);
});

// ----- A Scatto (modal) -----
const about = document.getElementById("about");
document.getElementById("aboutMark").innerHTML = EMBLEM;
const introMark = document.getElementById("introMark");
introMark.innerHTML = EMBLEM;
document.getElementById("sealMark").innerHTML = EMBLEM;
document.getElementById("ambientMark").innerHTML = EMBLEM;
function openAbout(e) {
  e.preventDefault();
  document.body.classList.remove("menu-open");
  about.style.setProperty("--x", `${e.clientX || innerWidth / 2}px`);
  about.style.setProperty("--y", `${e.clientY || innerHeight / 2}px`);
  about.scrollTop = 0;
  document.body.classList.add("about-open");
  about.setAttribute("aria-hidden", "false");
  setTimeout(() => document.getElementById("aboutClose").focus({ preventScroll: true }), 600);
}
function closeAbout(e) {
  if (e && e.clientX) {
    about.style.setProperty("--x", `${e.clientX}px`);
    about.style.setProperty("--y", `${e.clientY}px`);
  }
  document.body.classList.remove("about-open");
  about.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-about]").forEach((a) => a.addEventListener("click", openAbout));
document.getElementById("aboutClose").addEventListener("click", closeAbout);
about.querySelector("[data-about-close]").addEventListener("click", closeAbout);
addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("about-open")) closeAbout(); });
about.addEventListener("mousemove", (e) => {
  about.style.setProperty("--mx", `${(e.clientX / innerWidth - 0.5) * -30}px`);
  about.style.setProperty("--my", `${(e.clientY / innerHeight - 0.5) * -30}px`);
});

// ----- Nav com rolagem no texto -----
// cápsula branca desliza até o item ativo ou o que está sob o mouse
const nav = document.getElementById("nav");
const navPill = document.getElementById("navPill");
const navLinks = [...nav.querySelectorAll("a")];
let navActive = navLinks[0], navHover = null;
function placePill() {
  const t = navHover || navActive;
  navLinks.forEach((l) => l.classList.toggle("is-on", l === t));
  navPill.style.width = `${t.offsetWidth}px`;
  navPill.style.transform = `translateX(${t.offsetLeft}px)`;
}
navLinks.forEach((l) => l.addEventListener("mouseenter", () => { navHover = l; placePill(); }));
nav.addEventListener("mouseleave", () => { navHover = null; placePill(); });
function setNavActive(key) {
  const l = navLinks.find((x) => x.dataset.nav === key);
  if (l && l !== navActive) { navActive = l; placePill(); }
}
document.fonts.ready.then(placePill);
placePill();

// ----- Entrada -----
// chiado de TV: ruído preto e branco desenhado num canvas pequeno
const noise = document.getElementById("noise");
let noiseTimer;
if (!reduced) {
  const ctx = noise.getContext("2d");
  const img = ctx.createImageData(noise.width, noise.height);
  const drawNoise = () => {
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() * 255;
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  };
  drawNoise();
  noiseTimer = setInterval(drawNoise, 50);
  setTimeout(() => document.getElementById("loader").classList.add("is-off"), 2250);
}
setTimeout(() => {
  document.body.classList.add("is-loaded");
  document.body.classList.remove("is-loading");
  setTimeout(() => clearInterval(noiseTimer), 900);
}, reduced ? 0 : 2600);

// ----- Intro: acende palavra por palavra -----
const intro = document.getElementById("manifestoText");
intro.innerHTML = intro.textContent.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ");
const words = [...intro.querySelectorAll(".w")];
const introCite = document.getElementById("introCite");

// ----- Menu mobile -----
document.getElementById("menuBtn").addEventListener("click", () => document.body.classList.toggle("menu-open"));
document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

// ----- Canal de lançamentos (WhatsApp) -----
// O link do canal fica em content.js (canal.link). Vazio mostra "em breve".
const CHANNEL_URL = (C.canal && C.canal.link) || "";
const channelBtn = document.getElementById("channelBtn");
if (CHANNEL_URL) channelBtn.href = CHANNEL_URL;
else channelBtn.addEventListener("click", (e) => { e.preventDefault(); showToast("Canal de lançamentos em breve."); });

// ----- Revelar ao entrar na tela -----
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
io.observe(introMark);
// faixa da coleção: letras sobem uma a uma
document.querySelectorAll("[data-split]").forEach((el) => {
  el.innerHTML = [...el.textContent].map((c, i) => c === " " ? " " : `<span class="ch" style="--i:${i}">${c}</span>`).join("");
});
io.observe(document.getElementById("shopBand"));
document.querySelectorAll("[data-divider]").forEach((d) => { d.querySelector(".divider__mark").innerHTML = EMBLEM; io.observe(d); });

// ----- Cursor -----
const cursor = document.getElementById("cursor");
const cursorLabel = document.getElementById("cursorLabel");
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
document.addEventListener("mouseover", (e) => {
  const big = e.target.closest("[data-cursor]");
  const onButton = e.target.closest("button");
  const link = e.target.closest("a, button, input");
  cursor.classList.toggle("is-big", !!big && !onButton);
  cursor.classList.toggle("is-link", (!big || onButton) && !!link);
  cursorLabel.textContent = big && !onButton ? big.dataset.cursor : "";
});

// ----- Botões magnéticos (leve) -----
if (fine) {
  document.querySelectorAll("[data-magnetic]").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("mouseleave", () => {
      b.style.transition = "transform .6s cubic-bezier(.16,1,.3,1), color .4s";
      b.style.transform = "";
      setTimeout(() => (b.style.transition = ""), 600);
    });
  });
}

// ----- Capa acompanha o mouse de leve -----
const heroBox = document.getElementById("heroImg");
if (fine && !reduced) {
  document.querySelector(".hero").addEventListener("mousemove", (e) => {
    heroBox.style.setProperty("--hx", `${(e.clientX / innerWidth - 0.5) * -24}px`);
    heroBox.style.setProperty("--hy", `${(e.clientY / innerHeight - 0.5) * -16}px`);
  });
}

// ----- TV na capa: chiado fino + falhas de sinal de vez em quando -----
const heroTv = document.querySelector(".hero__tv");
const heroNoise = document.getElementById("heroNoise");
if (!reduced) {
  const nctx = heroNoise.getContext("2d");
  let nimg, heroVisible = true;
  const sizeNoise = () => {
    heroNoise.width = Math.ceil(innerWidth / 2);
    heroNoise.height = Math.ceil(innerHeight / 2);
    nimg = nctx.createImageData(heroNoise.width, heroNoise.height);
  };
  sizeNoise();
  addEventListener("resize", sizeNoise);
  new IntersectionObserver(([en]) => (heroVisible = en.isIntersecting)).observe(heroTv);
  setInterval(() => {
    if (!heroVisible || document.hidden) return;
    const d = nimg.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() * 255;
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    nctx.putImageData(nimg, 0, 0);
  }, 70);

  // ----- Fotos da capa: trocam num chiadão -----
  const HERO_PHOTOS = (C.banner && C.banner.fotos && C.banner.fotos.length) ? C.banner.fotos : ["assets/images/capa.png"];
  HERO_PHOTOS.forEach((src) => (new Image().src = src)); // pré-carrega
  const heroMain = heroBox.querySelector("img:first-child");
  const slices = heroBox.querySelectorAll(".hero__slice");
  let photo = 0;

  const randomSlices = (maxShift) => slices.forEach((sl) => {
    const top = 10 + Math.random() * 75, h = 2 + Math.random() * 10;
    sl.style.clipPath = `inset(${top}% 0 ${Math.max(0, 100 - top - h)}% 0)`;
    sl.style.translate = `${(Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * maxShift)}px 0`;
  });
  const glitchOn = (strong) => {
    heroBox.classList.add("is-glitch");
    heroTv.classList.add(strong ? "is-static" : "is-glitch");
  };
  const glitchOff = () => {
    heroBox.classList.remove("is-glitch");
    heroTv.classList.remove("is-glitch", "is-static");
  };

  // falha pequena: duas faixas da foto deslizam pro lado por um instante
  const smallGlitch = () => {
    randomSlices(28);
    glitchOn(false);
    setTimeout(() => slices.forEach((sl) => (sl.style.translate = `${(Math.random() - 0.5) * 16}px 0`)), 70);
    setTimeout(glitchOff, 160 + Math.random() * 90);
  };

  // chiadão: tela enche de chiado, as faixas tremem e a foto troca no meio
  const bigGlitch = () => {
    const next = HERO_PHOTOS[(photo = (photo + 1) % HERO_PHOTOS.length)];
    randomSlices(60);
    glitchOn(true);
    let ticks = 0;
    const shake = setInterval(() => {
      randomSlices(60);
      if (ticks === 2) slices.forEach((sl) => (sl.src = next));
      if (ticks === 3) heroMain.src = next;
      ticks++;
    }, 70);
    setTimeout(() => { clearInterval(shake); glitchOff(); }, 520);
  };

  let sinceSwap = 0;
  const loop = () => {
    if (heroVisible && !document.hidden) {
      sinceSwap++;
      if (sinceSwap >= 2) { bigGlitch(); sinceSwap = 0; } else smallGlitch();
    }
    setTimeout(loop, 3200 + Math.random() * 1600);
  };
  setTimeout(loop, 3800);
}

// ----- Loop de animação -----
const header = document.getElementById("header");
const heroImg = document.getElementById("heroImg");
const dropEl = document.getElementById("drop");
const waBtn = document.getElementById("waBtn");
const shopEl = document.getElementById("shop");
let lastY = scrollY;

function frame() {
  const y = scrollY;
  const dy = y - lastY;
  lastY = y;

  if (Math.abs(dy) > 2) header.classList.toggle("is-hidden", dy > 0 && y > 200 && !document.body.classList.contains("menu-open"));
  document.body.classList.toggle("past-hero", y > innerHeight - 60);
  setNavActive(document.body.classList.contains("about-open") ? "about" : y > dropEl.offsetTop - innerHeight / 2 ? "drop" : y > shopEl.offsetTop - innerHeight / 2 ? "shop" : "home");
  if (!reduced && y < innerHeight) heroImg.style.translate = `0 ${y * 0.25}px`;

  const r = intro.getBoundingClientRect();
  const p = clamp((innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.25), 0, 1);
  const on = Math.floor(p * words.length);
  if (!reduced) introMark.style.setProperty("--iy", `${(r.top + r.height / 2 - innerHeight / 2) * -0.15}px`);
  words.forEach((w, i) => w.classList.toggle("on", reduced || i < on));
  introCite.classList.toggle("on", reduced || on >= words.length);

  cx = lerp(cx, mx, 0.2); cy = lerp(cy, my, 0.2);
  cursor.style.transform = `translate(${cx}px, ${cy}px)`;

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
