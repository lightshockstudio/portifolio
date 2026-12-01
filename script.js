// Edite aqui os títulos, descrições e métricas de cada uma das 5 imagens
const casesData = [
  {
    src: "captura 1.png",
    tag: "SEO Médico & Conteúdo",
    title: "1º lugar no Google para buscas de alta intenção",
    desc: "Exemplo de texto explicativo: estruturação completa de páginas clínicas e artigos otimizados, alcançando o topo das pesquisas sem depender exclusivamente de anúncios pagos.",
    metrics: [
      { value: "Top 1", label: "Posição no Google" },
      { value: "100% Orgânico", label: "Tráfego qualificado" }
    ]
  },
  {
    src: "captura 2.png",
    tag: "Crescimento de Acessos",
    title: "Escalabilidade de visitas em especialidade médica",
    desc: "Exemplo de texto explicativo: arquitetura de informação limpa e carregamento ultrarrápido no celular, elevando o volume de pacientes encontrando a clínica todos os dias.",
    metrics: [
      { value: "+300%", label: "Cliques orgânicos" },
      { value: "< 1s", label: "Tempo de abertura" }
    ]
  },
  {
    src: "captura 3.png",
    tag: "Autoridade Clínica",
    title: "Domínio nas pesquisas de sintomas e tratamentos",
    desc: "Exemplo de texto explicativo: produção e otimização técnica de conteúdo médico seguindo as diretrizes de qualidade do Google, gerando autoridade constante.",
    metrics: [
      { value: "1ª Página", label: "Múltiplas palavras-chave" }
    ]
  },
  {
    src: "captura 4.png",
    tag: "Performance & Conversão",
    title: "Estrutura otimizada para agendamento no mobile",
    desc: "Exemplo de texto explicativo: layout sob medida pensado para o paciente que pesquisa pelo celular e precisa encontrar informações claras e agendar rapidamente.",
    metrics: [
      { value: "99/100", label: "Nota de performance" }
    ]
  },
  {
    src: "captura 5.png",
    tag: "Resultado Consolidado",
    title: "Presença digital sólida e previsível",
    desc: "Exemplo de texto explicativo: acompanhamento contínuo de métricas reais no Search Console, garantindo estabilidade de posicionamento ao longo dos meses.",
    metrics: [
      { value: "Constante", label: "Fluxo de pacientes" }
    ]
  }
];

let currentSlide = 0;
let isZoomed = false;

const mainImg = document.getElementById("main-img");
const mainCounter = document.getElementById("main-counter");
const mainTag = document.getElementById("main-tag");
const mainTitle = document.getElementById("main-title");
const mainDesc = document.getElementById("main-desc");
const mainMetrics = document.getElementById("main-metrics");
const thumbCards = document.querySelectorAll(".thumb-card");

function selectCase(index) {
  currentSlide = index;
  const item = casesData[index];

  mainImg.src = item.src;
  mainCounter.textContent = `0${index + 1} / 0${casesData.length}`;
  mainTag.textContent = item.tag;
  mainTitle.textContent = item.title;
  mainDesc.textContent = item.desc;

  mainMetrics.innerHTML = item.metrics
    .map(m => `<div class="metric"><strong>${m.value}</strong><span>${m.label}</span></div>`)
    .join("");

  thumbCards.forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });
}

function prevMain() {
  const next = (currentSlide - 1 + casesData.length) % casesData.length;
  selectCase(next);
}

function nextMain() {
  const next = (currentSlide + 1) % casesData.length;
  selectCase(next);
}

/* Lightbox (Tela Cheia) */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbStage = document.getElementById("lb-stage");
const lbCounter = document.getElementById("lb-counter");
const lbCaption = document.getElementById("lb-caption");
const lbZoomBtn = document.getElementById("lb-zoom-btn");

function openLightbox(index) {
  currentSlide = index;
  resetZoom();
  updateLightbox();
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  resetZoom();
}

function updateLightbox() {
  const item = casesData[currentSlide];
  lbImg.src = item.src;
  lbCounter.textContent = `0${currentSlide + 1} / 0${casesData.length}`;
  lbCaption.textContent = item.title;
  lbStage.scrollLeft = 0;
  lbStage.scrollTop = 0;
}

function changeLbSlide(step) {
  resetZoom();
  const next = (currentSlide + step + casesData.length) % casesData.length;
  selectCase(next);
  updateLightbox();
}

function toggleZoom() {
  isZoomed = !isZoomed;
  lbStage.classList.toggle("zoomed", isZoomed);
  lbZoomBtn.textContent = isZoomed ? "Reduzir -" : "Aproximar +";
}

function resetZoom() {
  isZoomed = false;
  lbStage.classList.remove("zoomed");
  lbZoomBtn.textContent = "Aproximar +";
}

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") changeLbSlide(1);
  if (e.key === "ArrowLeft") changeLbSlide(-1);
});
