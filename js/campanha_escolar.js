document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "doabem_fav_escolar_rn";
  const ROTA_TODAS_CAMPANHAS = "../campanhas.html"; // Troque para "campanhas.html" se estiver na mesma pasta

  const filtroButtons = document.querySelectorAll("[data-filtro]");
  const cards = document.querySelectorAll(".camp-escolar-card");
  const favButtons = document.querySelectorAll("[data-fav-id]");
  const conhecerButtons = document.querySelectorAll("[data-conhecer]");
  const modalBackdrop = document.getElementById("campModalBackdrop");
  const modalTitulo = document.getElementById("campModalTitulo");
  const modalResumo = document.getElementById("campModalResumo");
  const modalAviso = modalBackdrop ? modalBackdrop.querySelector(".camp-modal-aviso") : null;
  const modalFechar = document.getElementById("campModalFechar");

  const ROTAS_INSTITUICOES = {
    // Quando a página do Projeto Educar RN estiver pronta, adicione aqui:
    // "projeto-educar-rn": "projeto_educar_rn.html",
  };

  const EM_CONSTRUCAO = new Set([
    "biblioteca-potiguar",
    "maos-que-ensinam-rn",
  ]);

  function aplicarSegurancaResponsiva() {
    const wrapper = document.querySelector(".camp-escolar-wrapper");
    if (wrapper) {
      wrapper.style.overflowX = "clip";
    }

    const modal = document.querySelector(".camp-modal");
    if (modal) {
      modal.style.maxHeight = "90dvh";
      modal.style.overflowY = "auto";
    }

    document.querySelectorAll(".camp-filtro-btn, .camp-fav-btn").forEach((btn) => {
      btn.style.minHeight = "44px";
    });
  }

  function mostrarAviso(mensagem) {
    const toastEl = document.getElementById("toast");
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
      card.style.removeProperty("display");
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

    const estaEmConstrucao = EM_CONSTRUCAO.has(id);
    const mensagemAviso = estaEmConstrucao
      ? "Em construção !"
      : "Em construção ! — Esperando encaminhamento";

    mostrarAviso(mensagemAviso);

    if (!modalBackdrop || !modalTitulo || !modalResumo) {
      alert(`${nome}: ${mensagemAviso}`);
      return;
    }

    modalTitulo.textContent = estaEmConstrucao
      ? `${nome} — Em construção !`
      : `${nome} — Esperando encaminhamento`;
    modalResumo.textContent = resumo || "";
    if (modalAviso) {
      modalAviso.textContent = estaEmConstrucao
        ? "Em construção ! A página desta instituição ainda está sendo finalizada pela equipe."
        : "Em construção ! — Esperando encaminhamento: adicione a rota desta instituição em ROTAS_INSTITUICOES no JS.";
    }
    modalBackdrop.dataset.instAtual = id;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.style.display = "flex";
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
      modalBackdrop.style.display = "none";
    });

    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) {
        modalBackdrop.classList.remove("is-open");
        modalBackdrop.style.display = "none";
      }
    });
  }

  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest(".camp-escolar-cta a, [data-destino-campanhas]");
      if (!link) return;

      const destino = link.getAttribute("href") || link.dataset.destinoCampanhas || ROTA_TODAS_CAMPANHAS;
      if (!destino) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      window.location.assign(destino);
    },
    true
  );

  aplicarSegurancaResponsiva();
  sincronizarFavoritosUI();
  aplicarFiltro("todas");
});