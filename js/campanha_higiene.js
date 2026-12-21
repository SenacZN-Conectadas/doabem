document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "doabem_fav_higiene_rn";
  const filtroButtons = document.querySelectorAll("[data-filtro]");
  const cards = document.querySelectorAll(".camp-higiene-card");
  const favButtons = document.querySelectorAll("[data-fav-id]");
  const conhecerButtons = document.querySelectorAll("[data-conhecer]");
  const modalBackdrop = document.getElementById("campModalBackdrop");
  const modalTitulo = document.getElementById("campModalTitulo");
  const modalResumo = document.getElementById("campModalResumo");
  const modalAviso = modalBackdrop ? modalBackdrop.querySelector(".camp-modal-aviso") : null;
  const modalFechar = document.getElementById("campModalFechar");
  const toastEl = document.getElementById("toast");

  const ROTAS_INSTITUICOES = {
    // Quando a página da Cruz Vermelha estiver pronta, adicione aqui:
    // "cruz-vermelha-rn": "cruz_vermelha_rn.html",
  };

  const EM_CONSTRUCAO = new Set([
    "irmaos-solidarios-rn",
    "liga-contra-cancer-rn",
  ]);

  function mostrarAviso(mensagem) {
    if (!toastEl) return;
    toastEl.textContent = mensagem;
    toastEl.classList.add("show");
    clearTimeout(mostrarAviso._timer);
    mostrarAviso._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  function lerFavoritos() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function salvarFavoritos(lista) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch {
      // Ignora erro caso o navegador bloqueie localStorage
    }
  }

  function sincronizarFavoritosUI() {
    const favoritos = lerFavoritos();
    favButtons.forEach((btn) => {
      const id = btn.dataset.favId;
      const salvo = favoritos.includes(id);
      btn.classList.toggle("is-saved", salvo);
      btn.setAttribute("aria-pressed", String(salvo));
      btn.textContent = salvo ? "♥ Salva" : "♡ Salvar";
    });
  }

  function aplicarFiltro(filtroAtivo) {
    const filtro = filtroAtivo || "todas";
    const favoritos = lerFavoritos();

    filtroButtons.forEach((btn) => {
      const isAtivo = btn.dataset.filtro === filtro;
      btn.classList.toggle("is-active", isAtivo);
      btn.setAttribute("aria-pressed", String(isAtivo));
    });

    cards.forEach((card) => {
      const id = card.dataset.instId;
      const tipos = (card.dataset.tipo || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      let mostrar = false;
      if (filtro === "todas") {
        mostrar = true;
      } else if (filtro === "favoritas") {
        mostrar = favoritos.includes(id);
      } else {
        mostrar = tipos.includes(filtro);
      }

      card.classList.toggle("is-hidden", !mostrar);
      card.style.display = mostrar ? "" : "none";
    });
  }

  filtroButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      aplicarFiltro(btn.dataset.filtro);
    });
  });

  favButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.dataset.favId;
      const favoritos = lerFavoritos();
      const index = favoritos.indexOf(id);

      if (index === -1) {
        favoritos.push(id);
        mostrarAviso("Instituição salva nos seus favoritos.");
      } else {
        favoritos.splice(index, 1);
        mostrarAviso("Instituição removida dos favoritos.");
      }

      salvarFavoritos(favoritos);
      sincronizarFavoritosUI();

      const filtroAtual = document.querySelector("[data-filtro].is-active")?.dataset.filtro;
      if (filtroAtual === "favoritas") {
        aplicarFiltro("favoritas");
      }
    });
  });

  function abrirInstituicao(id, nome, resumo) {
    const destino = ROTAS_INSTITUICOES[id];

    if (destino) {
      window.location.href = destino;
      return;
    }

    if (EM_CONSTRUCAO.has(id)) {
      mostrarAviso("Em construção !");
    }

    if (!modalBackdrop || !modalTitulo || !modalResumo) return;
    modalTitulo.textContent = EM_CONSTRUCAO.has(id) ? `${nome} — Em construção !` : nome;
    modalResumo.textContent = resumo || "";
    if (modalAviso) {
      modalAviso.textContent = EM_CONSTRUCAO.has(id)
        ? "Em construção ! A página desta instituição ainda está sendo finalizada pela equipe."
        : "Encaminhamento pendente: quando a página da instituição ficar pronta, adicione a rota em ROTAS_INSTITUICOES no JS.";
    }
    modalBackdrop.dataset.instAtual = id;
    modalBackdrop.classList.add("is-open");
  }

  conhecerButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      abrirInstituicao(btn.dataset.conhecer, btn.dataset.nome, btn.dataset.resumo);
    });
  });

  if (modalFechar && modalBackdrop) {
    modalFechar.addEventListener("click", () => {
      modalBackdrop.classList.remove("is-open");
    });

    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) {
        modalBackdrop.classList.remove("is-open");
      }
    });
  }

  const btnCampanhas = document.querySelector('.camp-higiene-cta a[href$="campanhas.html"]');
  if (btnCampanhas) {
    btnCampanhas.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.location.href = "campanhas.html";
      },
      true
    );
  }

  sincronizarFavoritosUI();
  aplicarFiltro("todas");
});