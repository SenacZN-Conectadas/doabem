(() => {
  const nav = document.getElementById("mainNav");
  const loginLink = document.getElementById("loginNav");

  if (!nav || !loginLink) return;

  const controls = document.createElement("div");
  controls.className = "accessibility-tools";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Recursos de acessibilidade");

  const icons = {
    zoomIn:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"></circle><path d="m15 15 6 6M10.5 7.5v6M7.5 10.5h6"></path></svg>',
    zoomOut:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"></circle><path d="m15 15 6 6M7.5 10.5h6"></path></svg>',
    audioOff:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6m0-6-5 6"></path></svg>',
    audioOn:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"></path></svg>',
  };

  const createButton = (icon, label) => {
    const button = document.createElement("button");
    button.className = "accessibility-tool";
    button.type = "button";
    button.innerHTML = icon;
    button.setAttribute("aria-label", label);
    button.title = label;
    controls.append(button);
    return button;
  };

  const zoomIn = createButton(icons.zoomIn, "Aumentar zoom da página");
  const zoomOut = createButton(icons.zoomOut, "Diminuir zoom da página");
  const reader = createButton(icons.audioOff, "Iniciar leitura em áudio");
  reader.setAttribute("aria-pressed", "false");

  const status = document.createElement("span");
  status.className = "accessibility-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  controls.append(status);

  let zoom = 1;
  const applyZoom = () => {
    document.documentElement.style.zoom = `${zoom * 100}%`;
  };

  zoomIn.addEventListener("click", () => {
    zoom = Math.min(1.5, Math.round((zoom + 0.1) * 10) / 10);
    applyZoom();
  });

  zoomOut.addEventListener("click", () => {
    zoom = Math.max(0.8, Math.round((zoom - 0.1) * 10) / 10);
    applyZoom();
  });

  const speech = window.speechSynthesis;
  const canReadAloud =
    speech && typeof window.SpeechSynthesisUtterance === "function";

  if (!canReadAloud) {
    reader.disabled = true;
    reader.title = "Leitor de áudio não disponível neste navegador.";
    return;
  }

  const resetReader = () => {
    reader.innerHTML = icons.audioOff;
    reader.setAttribute("aria-label", "Iniciar leitura em áudio");
    reader.title = "Iniciar leitura em áudio";
    reader.setAttribute("aria-pressed", "false");
    reader.classList.remove("is-active");
  };

  let activeUtterance = null;

  reader.addEventListener("click", () => {
    if (speech.speaking || speech.pending) {
      activeUtterance = null;
      speech.cancel();
      resetReader();
      return;
    }

    const text =
      document.querySelector("main")?.innerText.trim() ||
      document.body.innerText.trim();

    if (!text) return;

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = document.documentElement.lang || "pt-BR";
    activeUtterance = utterance;
    utterance.onend = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      resetReader();
    };
    utterance.onerror = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      status.textContent = "Não foi possível concluir a leitura em áudio.";
      resetReader();
    };

    status.textContent = "";
    reader.innerHTML = icons.audioOn;
    reader.setAttribute("aria-label", "Parar leitura em áudio");
    reader.title = "Parar leitura em áudio";
    reader.setAttribute("aria-pressed", "true");
    reader.classList.add("is-active");
    speech.speak(utterance);
  });

  loginLink.insertAdjacentElement("afterend", controls);
})();
