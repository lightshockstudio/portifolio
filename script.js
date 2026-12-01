// Edite aqui os títulos e legendas curtas de cada imagem
const casesData = [
  {
    src: "captura 1.png",
    tag: "SEO Médico & Conteúdo",
    title: "1º lugar no Google para buscas de alta intenção",
    desc: "Estruturação completa de páginas clínicas e artigos otimizados, alcançando o topo das pesquisas sem depender de anúncios."
  },
  {
    src: "captura 2.png",
    tag: "Crescimento de Acessos",
    title: "Escalabilidade de visitas em especialidade médica",
    desc: "Arquitetura de informação limpa e carregamento ultrarrápido no celular, elevando o volume diário de pacientes."
  },
  {
    src: "captura 3.png",
    tag: "Autoridade Clínica",
    title: "Domínio nas pesquisas de sintomas e tratamentos",
    desc: "Otimização técnica de conteúdo médico seguindo as diretrizes do Google, gerando autoridade constante."
  },
  {
    src: "captura 4.png",
    tag: "Performance & Conversão",
    title: "Estrutura otimizada para agendamento no mobile",
    desc: "Layout sob medida para o paciente que pesquisa pelo celular e precisa agendar rapidamente."
  },
  {
    src: "captura 5.png",
    tag: "Resultado Consolidado",
    title: "Presença digital sólida e previsível",
    desc: "Acompanhamento contínuo no Search Console, garantindo estabilidade de posicionamento ao longo dos meses."
  }
];

let currentSlide = 0;
let isZoomed = false;

const heroStage = document.getElementById("hero-stage");
const mainImg = document.getElementById("main-img");
const mainCounter = document.getElementById("main-counter");
const mainTag = document.getElementById("main-tag");
const mainTitle = document.getElementById("main-title");
const mainDesc = document.getElementById("main-desc");
const thumbCards = document.querySelectorAll(".thumb-card");

function selectCase(index) {
  if (index === currentSlide && mainImg.getAttribute("src") === casesData[index].src) return;
  currentSlide = index;
  const item = casesData[index];

  heroStage.classList.add("is-switching");

  setTimeout(() => {
    mainImg.src = item.src;
    mainCounter.textContent = `0${index + 1} / 0${casesData.length}`;
    mainTag.textContent = item.tag;
    mainTitle.textContent = item.title;
    mainDesc.textContent = item.desc;

    thumbCards.forEach((card, i) => {
      card.classList.toggle("active", i === index);
    });

    heroStage.classList.remove("is-switching");
  }, 140);
}

function prevMain() {
  const next = (currentSlide - 1 + casesData.length) % casesData.length;
  selectCase(next);
}

function nextMain() {
  const next = (currentSlide + 1) % casesData.length;
  selectCase(next);
}

/* Efeito Liquid Ripple + Abertura do Lightbox */
function createLiquidRipple(event, btn) {
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");
  ripple.className = "liquid-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;

  const clientX = event.clientX || rect.left + rect.width / 2;
  const clientY = event.clientY || rect.top + rect.height / 2;

  ripple.style.left = `${clientX - rect.left - size / 2}px`;
  ripple.style.top = `${clientY - rect.top - size / 2}px`;

  btn.appendChild(ripple);
  btn.classList.remove("liquid-pop");
  void btn.offsetWidth; // reinicia animação
  btn.classList.add("liquid-pop");

  setTimeout(() => ripple.remove(), 700);
}

function triggerLiquidOpen(event, btnElement) {
  if (event) event.stopPropagation();

  const targetBtn = btnElement || document.getElementById("view-img-btn");
  if (targetBtn && event) {
    createLiquidRipple(event, targetBtn);
  }

  heroStage.classList.add("liquid-burst");

  setTimeout(() => {
    openLightbox(currentSlide);
    setTimeout(() => {
      heroStage.classList.remove("liquid-burst");
    }, 250);
  }, 240);
}

/* Lightbox (Tela Cheia) */
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbStage = document.getElementById("lb-stage");
const lbCounter = document.getElementById("lb-counter");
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
