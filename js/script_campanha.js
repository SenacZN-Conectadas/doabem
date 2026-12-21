document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("camp-grid");
  const buscaInput = document.getElementById("camp-busca");
  const botoesFiltro = document.querySelectorAll(".camp-filtro");

  if (!grid) return;

  let categoriaAtual = "todas";

  const filtrosWrapper = document.getElementById("camp-filtros-wrapper");
  const filtrosToggle = document.getElementById("camp-filtros-toggle");

  filtrosToggle?.addEventListener("click", () => {
    if (!filtrosWrapper) return;

    const recolhida = filtrosWrapper.classList.toggle("is-recolhida");
    filtrosToggle.setAttribute("aria-expanded", String(!recolhida));
    filtrosToggle.setAttribute(
      "aria-label",
      recolhida ? "Mostrar categorias" : "Ocultar categorias"
    );
  });

  function renderizarCampanhas() {
    const termo = (buscaInput?.value || "").trim().toLowerCase();

    const filtradas = window.CAMPANHAS_DOABEM.filter((campanha) => {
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