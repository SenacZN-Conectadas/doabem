document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById("toast");
  const btnCopiarEndereco = document.getElementById("btnCopiarEndereco");
  const botoesCopiarInline = document.querySelectorAll(".btn-copy-inline");

  function exibirToast(mensagem) {
    if (!toastEl) return;
    toastEl.textContent = mensagem;
    toastEl.classList.add("show");

    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3000);
  }

  async function copiarTexto(texto, rotulo) {
    try {
      await navigator.clipboard.writeText(texto);
      exibirToast(`${rotulo} copiado para a área de transferência!`);
    } catch (erro) {
      exibirToast(`Não foi possível copiar o ${rotulo.toLowerCase()}.`);
    }
  }

  if (btnCopiarEndereco) {
    btnCopiarEndereco.addEventListener("click", () => {
      const endereco =
        "Cozinha Popular Solidária Kamila Ambrósio - Rua do Maruim, 174 – Redinha, Natal/RN";
      copiarTexto(endereco, "Endereço");
    });
  }

  botoesCopiarInline.forEach((botao) => {
    botao.addEventListener("click", () => {
      const valor = botao.getAttribute("data-copy");
      const rotulo = botao.getAttribute("data-label") || "Contato";
      if (valor) {
        copiarTexto(valor, rotulo);
      }
    });
  });
});
