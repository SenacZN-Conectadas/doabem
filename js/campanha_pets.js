document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "doabem_fav_animais_rn";
  const filtroButtons = document.querySelectorAll("[data-filtro]");
  const cards = document.querySelectorAll(".camp-animais-card");
  const favButtons = document.querySelectorAll("[data-fav-id]");
  const conhecerButtons = document.querySelectorAll("[data-conhecer]");
  const modalBackdrop = document.getElementById("campModalBackdrop");
  const modalTitulo = document.getElementById("campModalTitulo");
  const modalResumo = document.getElementById("campModalResumo");
  const modalAviso = modalBackdrop ? modalBackdrop.querySelector(".camp-modal-aviso") : null;
  const modalFechar = document.getElementById("campModalFechar");
  const toastEl = document.getElementById("toast");

  const ROTAS_INSTITUICOES = {
    // Quando a página da Pata Amada estiver pronta, adicione aqui:
    // "pata-amada": "instituicao_pata_amada.html",
  };

  const EM_CONSTRUCAO = new Set([
    "instituto-hope-rn",
    "aspan-rn",
  ]);

  function mostrarAviso(mensagem) {
    if (toastEl) {
      toastEl.textContent = mensagem;
      toastEl.classList.add("show");
      clearTimeout(mostrarAviso._timer);
      mostrarAviso._timer = setTimeout(() => {
        toastEl.classList.remove("show");
      }, 2800);
    }
  }

  function lerFavoritos() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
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

  filtroButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filtro = btn.dataset.filtro;
      const favoritos = lerFavoritos();

      filtroButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      cards.forEach((card) => {
        const id = card.dataset.instId;
        const tipos = (card.dataset.tipo || "").split(",");

        let mostrar = false;
        if (filtro === "todas") {
          mostrar = true;
        } else if (filtro === "favoritas") {
          mostrar = favoritos.includes(id);
        } else {
          mostrar = tipos.includes(filtro);
        }

        card.classList.toggle("is-hidden", !mostrar);
      });
    });
  });

  favButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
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
    modalResumo.textContent = resumo;
    if (modalAviso) {
      modalAviso.textContent = EM_CONSTRUCAO.has(id)
        ? "Em construção ! A página desta instituição ainda está sendo finalizada pela equipe."
        : "Encaminhamento pendente: quando a página da instituição ficar pronta, adicione a rota em ROTAS_INSTITUICOES no JS.";
    }
    modalBackdrop.dataset.instAtual = id;
    modalBackdrop.classList.add("is-open");
  }

  conhecerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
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

  sincronizarFavoritosUI();
});
const btnCampanhas = document.querySelector('.camp-pets-cta a[href$="campanhas.html"]');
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
