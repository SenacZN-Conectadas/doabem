(() => {
    const form = document.getElementById("formContato");
    const mensagem = document.getElementById("mensagemContato");
    const contador = document.getElementById("contadorMensagem");
    const feedback = document.getElementById("feedbackContato");
    const chaveMensagens = "mensagensFaleConoscoDoaBem";

    if (!form || !mensagem || !feedback) {
        return;
    }

    function atualizarContador() {
        if (contador) {
            contador.textContent = `${mensagem.value.length}/2000`;
        }
    }

    function mostrarFeedback(texto, tipo) {
        feedback.textContent = texto;
        feedback.className = `contato-feedback visivel ${tipo}`;
        feedback.focus();
    }

    mensagem.addEventListener("input", atualizarContador);
    form.addEventListener("input", event => {
        if (typeof event.target.setCustomValidity === "function") {
            event.target.setCustomValidity("");
        }
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        const campos = Array.from(form.elements).filter(campo => campo.willValidate);
        campos.forEach(campo => campo.setCustomValidity(""));
        const campoInvalido = campos.find(campo => !campo.checkValidity());
        if (campoInvalido) {
            campoInvalido.reportValidity();
            campoInvalido.focus();
            return;
        }

        const nome = form.elements.namedItem("nome");
        if (!nome.value.trim()) {
            nome.setCustomValidity("Informe seu nome.");
            nome.reportValidity();
            nome.focus();
            return;
        }
        if (!mensagem.value.trim()) {
            mensagem.setCustomValidity("Escreva sua mensagem antes de enviar.");
            mensagem.reportValidity();
            mensagem.focus();
            return;
        }

        const dados = new FormData(form);
        const registro = {
            id: window.crypto?.randomUUID?.() || `contato-${Date.now()}`,
            nome: String(dados.get("nome")).trim(),
            email: String(dados.get("email")).trim(),
            tipo: String(dados.get("tipo")),
            assunto: String(dados.get("assunto")),
            mensagem: String(dados.get("mensagem")).trim(),
            data: new Date().toISOString(),
            lida: false
        };

        try {
            const registrosSalvos = JSON.parse(localStorage.getItem(chaveMensagens) || "[]");
            if (!Array.isArray(registrosSalvos)) {
                throw new Error("Formato de mensagens inválido.");
            }
            registrosSalvos.push(registro);
            localStorage.setItem(chaveMensagens, JSON.stringify(registrosSalvos));

            form.reset();
            atualizarContador();
            mostrarFeedback("Sua mensagem foi enviada com sucesso! Ela já está disponível na caixa de mensagens do painel administrativo deste navegador.", "sucesso");
        } catch (erro) {
            mostrarFeedback("Não foi possível registrar a mensagem neste navegador. Tente novamente ou habilite o armazenamento local.", "erro");
        }
    });

    atualizarContador();
})();