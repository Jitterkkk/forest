// Forest: interações e efeitos da página
const raiz = document.documentElement;
const movimento = !matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Revelação ao rolar ----------
// [data-reveal]       sobe e aparece quando entra na tela
// [data-reveal="clip"] a imagem é revelada de baixo para cima
// [data-stagger]      os filhos aparecem um depois do outro
// [data-split]        o título entra palavra por palavra
document.querySelectorAll("[data-stagger]").forEach((grupo) => {
  [...grupo.children].forEach((filho, i) => {
    if (!filho.hasAttribute("data-reveal")) filho.setAttribute("data-reveal", "");
    filho.dataset.delay = i * 120;
  });
});

if (movimento) {
  const animacoes = {
    padrao: [
      { opacity: 0, translate: "0 40px" },
      { opacity: 1, translate: "0 0" },
    ],
    clip: [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
  };

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observador.unobserve(target);
        const tipo = target.dataset.reveal === "clip" ? "clip" : "padrao";
        const opcoes = {
          duration: tipo === "clip" ? 1200 : 900,
          delay: Number(target.dataset.delay || 0),
          easing: "cubic-bezier(.16, 1, .3, 1)",
          fill: "backwards",
        };
        target.removeAttribute("data-reveal");
        target.animate(animacoes[tipo], opcoes);
        if (tipo === "clip") {
          target.querySelector("img")?.animate([{ scale: 1.25 }, { scale: 1 }], opcoes);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => observador.observe(el));

  document.querySelectorAll("[data-split]").forEach((titulo) => {
    const pecas = [];
    titulo.childNodes.forEach((no) => {
      if (no.nodeType !== Node.TEXT_NODE) return pecas.push(palavra(no.cloneNode(true)));
      no.textContent.split(/(\s+)/).forEach((trecho) => {
        if (trecho) pecas.push(/\S/.test(trecho) ? palavra(trecho) : document.createTextNode(trecho));
      });
    });
    titulo.replaceChildren(...pecas);
    titulo.querySelectorAll("[data-palavra]").forEach((p, i) => {
      p.style.animationDelay = `${250 + i * 90}ms`;
    });
    titulo.classList.add("dividido");
  });
}

function palavra(conteudo) {
  const span = document.createElement("span");
  span.dataset.palavra = "";
  span.className = "inline-block opacity-0 animate-blurIn";
  span.append(conteudo);
  return span;
}

// Avisa o <head> que o script rodou (senão ele mostra tudo sem animação)
raiz.dataset.pronto = "true";

// ---------- Clima: dia, temperatura e vídeo ----------
const video = document.getElementById("video");
const temperatura = document.getElementById("temperatura");
const tempo = document.getElementById("tempo");
const dia = document.getElementById("dia");

const random = Math.floor(Math.random() * 10) + 20;
contar(temperatura, random, "°");
tempo.innerText = random > 25 ? "🌤️" : `🌧️ ${random + 5}%`;

dia.innerText = new Date()
  .toLocaleDateString("pt-BR", { weekday: "long" })
  .replace("-feira", "");

const videoDoDia = random > 25 ? video.dataset.sol : video.dataset.chuva;
if (video.getAttribute("src") !== videoDoDia) video.src = videoDoDia;

function contar(el, fim, sufixo = "") {
  if (!movimento) return (el.textContent = fim + sufixo);
  const inicio = performance.now();
  requestAnimationFrame(function passo(agora) {
    const p = Math.min((agora - inicio) / 1200, 1);
    el.textContent = Math.round(fim * (1 - (1 - p) ** 3)) + sufixo;
    if (p < 1) requestAnimationFrame(passo);
  });
}

// ---------- Menu mobile ----------
const mobileButton = document.getElementById("mobile-button");
const mobileMenu = document.getElementById("mobile-menu");

function alternarMenu(abrir) {
  mobileMenu.classList.toggle("hidden", !abrir);
  mobileMenu.classList.toggle("flex", abrir);
  document.body.classList.toggle("overflow-hidden", abrir);
  mobileButton.setAttribute("aria-expanded", abrir);
}

mobileButton.addEventListener("click", () =>
  alternarMenu(mobileMenu.classList.contains("hidden")),
);
mobileMenu.addEventListener("click", () => alternarMenu(false));

// ---------- Ao rolar: cabeçalho, barra de progresso, parallax e menu ativo ----------
const topo = document.getElementById("topo");
const progresso = document.getElementById("progresso");
const hero = document.getElementById("hero");
const linksMenu = [...document.querySelectorAll(".nav-link")];
const secoes = linksMenu.map((link) => document.querySelector(link.hash));

let agendado = false;
function aoRolar() {
  agendado = false;
  const y = scrollY;
  const total = raiz.scrollHeight - innerHeight;

  topo.dataset.scrolled = y > 24;
  progresso.style.transform = `scaleX(${total > 0 ? y / total : 0})`;

  if (movimento && y < hero.offsetTop + hero.offsetHeight) {
    video.style.translate = `0 ${y * 0.15}px`;
  }

  const meio = innerHeight / 2;
  secoes.forEach((secao, i) => {
    const { top, bottom } = secao.getBoundingClientRect();
    if (top <= meio && bottom >= meio) linksMenu[i].setAttribute("aria-current", "location");
    else linksMenu[i].removeAttribute("aria-current");
  });
}

addEventListener(
  "scroll",
  () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(aoRolar);
  },
  { passive: true },
);
aoRolar();

// ---------- Partículas: vaga-lumes no hero, estrelas e meteoros nos eventos ----------
function particulas(alvo, quantidade, classe, estilo) {
  if (!alvo || !movimento) return;
  const r = (min, max) => min + Math.random() * (max - min);
  for (let i = 0; i < quantidade; i++) {
    const p = document.createElement("span");
    p.className = `particula ${classe}`;
    p.style.cssText = estilo(r);
    alvo.append(p);
  }
}

const vagalumes = document.getElementById("vagalumes");
const estrelas = document.getElementById("estrelas");

particulas(vagalumes, 18, "vagalume", (r) =>
  `left:${r(0, 100)}%; top:${r(20, 100)}%; --dur:${r(6, 14)}s; --pisca:${r(2, 5)}s;` +
  `--atraso:-${r(0, 10)}s; --dx:${r(-80, 80)}px; --dy:${r(-80, 80)}px`,
);
particulas(estrelas, 60, "estrela", (r) =>
  `left:${r(0, 100)}%; top:${r(0, 100)}%; --tam:${r(1, 2.5)}px; --max:${r(0.3, 0.9)};` +
  `--pisca:${r(2, 6)}s; --atraso:-${r(0, 6)}s`,
);
particulas(estrelas, 2, "meteoro", (r) =>
  `left:${r(60, 95)}%; top:${r(0, 25)}%; --dur:${r(7, 11)}s; --atraso:${r(1, 6)}s`,
);

// ---------- Luz que segue o mouse nos cards de eventos ----------
document.querySelectorAll(".spotlight").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const { left, top } = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - left}px`);
    card.style.setProperty("--y", `${e.clientY - top}px`);
  });
});

// ---------- Experiências: passar o mouse no texto destaca a foto ----------
document.querySelectorAll("[data-exp]").forEach((item) => {
  const foto = document.querySelector(`[data-exp-foto="${item.dataset.exp}"]`);
  item.addEventListener("mouseenter", () => foto?.classList.add("ativo"));
  item.addEventListener("mouseleave", () => foto?.classList.remove("ativo"));
});

// ---------- Ciclo natural: marca o período de agora (ou o próximo) ----------
const minutos = (hora) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};
const cartoes = [...document.querySelectorAll("[data-inicio]")];
const agora = new Date();
const minutoAtual = agora.getHours() * 60 + agora.getMinutes();

let periodo = cartoes.find(
  (c) => minutoAtual >= minutos(c.dataset.inicio) && minutoAtual <= minutos(c.dataset.fim),
);
let rotulo = "Agora";
if (!periodo) {
  periodo = cartoes.find((c) => minutos(c.dataset.inicio) > minutoAtual) || cartoes[0];
  rotulo = "Próximo";
}
if (periodo) {
  periodo.dataset.agora = "";
  periodo.querySelector("[data-rotulo]").textContent = rotulo;
}

// ---------- Parceiros: faixa infinita ----------
// Espera as logos carregarem para medir a largura e repetir o suficiente para cobrir a tela.
addEventListener("load", () => {
  const faixa = document.getElementById("parceiros");
  if (!faixa || !movimento) return;
  const originais = [...faixa.children];
  const largura = faixa.scrollWidth;
  if (!largura) return;
  const copias = Math.max(1, Math.ceil(faixa.parentElement.clientWidth / largura));
  for (let i = 1; i < copias * 2; i++) {
    originais.forEach((li) => {
      const copia = li.cloneNode(true);
      copia.setAttribute("aria-hidden", "true");
      faixa.append(copia);
    });
  }
  faixa.style.animationDuration = `${copias * 30}s`;
  faixa.classList.remove("mx-auto");
  faixa.classList.add("animate-marquee");
});

// ---------- Rodapé ----------
document.getElementById("ano").textContent = new Date().getFullYear();
