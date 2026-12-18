const CAMPANHAS_DOABEM = [
  {
    id: 1,
    titulo: "Cestas Básicas Comunitárias",
    categoria: "alimentos",
    categoriaLabel: "Alimentos",
    local: "Zona Norte",
    resumo: "Montagem e entrega de cestas para famílias em vulnerabilidade.",
    imagem: "../assets/alimentos.jpeg",
    pagina: "campanha_alimentos.html"
  },
  {
    id: 2,
    titulo: "Aconchego de Inverno",
    categoria: "roupas",
    categoriaLabel: "Roupas",
    local: "Centro",
    resumo: "Agasalhos, cobertores e calçados infantis e adultos.",
    imagem: "../assets/roupas.jpeg",
    pagina: "campanha_roupas.html"
  },
  {
    id: 3,
    titulo: "Kit Higiene e Cuidado",
    categoria: "saude-higiene",
    categoriaLabel: "Saúde/Higiene",
    local: "Postos parceiros",
    resumo: "Sabonetes, escovas, itens de higiene pessoal e primeiros socorros.",
    imagem: "../assets/higiene.jpeg",
    pagina: "campanha_saude_higiene.html"
  },
  {
    id: 4,
    titulo: "Mochila Cheia de Futuro",
    categoria: "educacao",
    categoriaLabel: "Educação",
    local: "Escolas públicas",
    resumo: "Cadernos, estojos, livros e material escolar para o ano letivo.",
    imagem: "../assets/educacao.jpeg",
    pagina: "campanha_educacao.html"
  },
  {
    id: 5,
    titulo: "Patas Aquecidas",
    categoria: "pets",
    categoriaLabel: "Pets",
    local: "Abrigos parceiros",
    resumo: "Ração, vermífugos e mantas para cães e gatos resgatados.",
    imagem: "../assets/pets.jpeg",
    pagina: "campanha_pets.html"
  },
  {
    id: 6,
    titulo: "Teto Seguro Emergencial",
    categoria: "moradia-emergencia",
    categoriaLabel: "Moradia/Emergência",
    local: "Áreas de risco",
    resumo: "Lonas, colchões e auxílio imediato após chuvas ou incêndios.",
    imagem: "../assets/emergencia.jpeg",
    pagina: "campanha_moradia_emergencia.html"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("camp-grid");
  const buscaInput = document.getElementById("camp-busca");
  const botoesFiltro = document.querySelectorAll(".camp-filtro");

  if (!grid) return;

  let categoriaAtual = "todas";

  function renderizarCampanhas() {
    const termo = (buscaInput?.value || "").trim().toLowerCase();

    const filtradas = CAMPANHAS_DOABEM.filter((campanha) => {
      const bateCategoria =
        categoriaAtual === "todas" || campanha.categoria === categoriaAtual;
      const bateTexto =
        !termo ||
        campanha.titulo.toLowerCase().includes(termo) ||
        campanha.resumo.toLowerCase().includes(termo) ||
        campanha.categoriaLabel.toLowerCase().includes(termo) ||
        (campanha.local && campanha.local.toLowerCase().includes(termo));
      return bateCategoria && bateTexto;
    });

    if (!filtradas.length) {
      grid.innerHTML =
        '<div class="camp-vazio">Nenhuma campanha encontrada para esse filtro.</div>';
      return;
    }

    grid.innerHTML = filtradas
      .map((campanha) => `
        <article class="camp-card">
          <img
            src="${campanha.imagem}"
            alt="${campanha.titulo}"
            loading="lazy"
            onerror="this.style.visibility='hidden'"
          />
          <div class="camp-card-corpo">
            <span class="camp-badge">${campanha.categoriaLabel}</span>
            <h2>${campanha.titulo}</h2>
            <p>${campanha.resumo}</p>
            <p class="camp-local">Local: ${campanha.local}</p>
            <a class="camp-btn" href="${campanha.pagina}">Detalhes →</a>
          </div>
        </article>
      `)
      .join("");
  }

  botoesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaAtual = btn.dataset.categoria || "todas";
      botoesFiltro.forEach((b) => b.classList.toggle("is-ativa", b === btn));
      renderizarCampanhas();
    });
  });

  buscaInput?.addEventListener("input", renderizarCampanhas);

  renderizarCampanhas();
});