document.addEventListener("DOMContentLoaded", () => {
  const botaoCopiar = document.getElementById("copyEmailButton");
  const emailContato = botaoCopiar?.dataset.copy;
  const toast = document.getElementById("toast");
  let temporizadorToast;

  function mostrarMensagem(mensagem) {
    if (!toast) return;
    toast.textContent = mensagem;
    toast.classList.add("show");
    window.clearTimeout(temporizadorToast);
    temporizadorToast = window.setTimeout(() => toast.classList.remove("show"), 2800);
  }

  async function copiarEmail() {
    if (!emailContato) return;

    try {
      await navigator.clipboard.writeText(emailContato);
      mostrarMensagem("E-mail copiado!");
    } catch {
      const campoTemporario = document.createElement("textarea");
      campoTemporario.value = emailContato;
      campoTemporario.setAttribute("readonly", "");
      campoTemporario.style.position = "fixed";
      campoTemporario.style.opacity = "0";
      document.body.appendChild(campoTemporario);
      campoTemporario.select();
      const copiado = document.execCommand("copy");
      campoTemporario.remove();
      mostrarMensagem(copiado ? "E-mail copiado!" : "Não foi possível copiar o e-mail.");
    }
  }

  botaoCopiar?.addEventListener("click", copiarEmail);
});
