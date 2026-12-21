const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null");
const ehAdministrador = Boolean(
    usuarioLogado && (usuarioLogado.perfil === "admin" || usuarioLogado.tipoConta === "admin")
);

if (!ehAdministrador) {
    window.location.replace("login.html");
} else {
    const usuarios = JSON.parse(localStorage.getItem("usuariosDoaBem")) || [];
    const usuariosPlataforma = usuarios.filter(
        usuario => usuario.perfil !== "admin" && usuario.tipoConta !== "admin"
    );

    const doadores = usuariosPlataforma.filter(usuario => usuario.tipoConta === "doador");
    const beneficiarios = usuariosPlataforma.filter(usuario => usuario.tipoConta === "beneficiario");
    const doadoresFisicos = doadores.filter(usuario => usuario.tipoPessoa === "fisico");
    const doadoresJuridicos = doadores.filter(usuario => usuario.tipoPessoa === "juridico");
    const beneficiariosFisicos = beneficiarios.filter(usuario => usuario.tipoPessoa === "fisico");
    const beneficiariosJuridicos = beneficiarios.filter(usuario => usuario.tipoPessoa === "juridico");

    document.getElementById("totalDoadores").textContent = doadores.length.toLocaleString("pt-BR");
    document.getElementById("totalBeneficiarios").textContent = beneficiarios.length.toLocaleString("pt-BR");
    document.getElementById("doadoresFisicos").textContent = doadoresFisicos.length.toLocaleString("pt-BR");
    document.getElementById("doadoresJuridicos").textContent = doadoresJuridicos.length.toLocaleString("pt-BR");
    document.getElementById("beneficiariosFisicos").textContent = beneficiariosFisicos.length.toLocaleString("pt-BR");
    document.getElementById("beneficiariosJuridicos").textContent = beneficiariosJuridicos.length.toLocaleString("pt-BR");

    const painelCredenciais = document.getElementById("painelCredenciaisInstituicoes");
    const tabelaCredenciais = document.getElementById("credenciaisInstituicoesTabela");
    const confirmarCredenciais = document.getElementById("confirmarCredenciaisInstituicoes");
    function renderizarCredenciaisInstituicoes(credenciaisInstituicoes) {
        if (credenciaisInstituicoes.length === 0) {
            painelCredenciais.classList.add("hidden");
            tabelaCredenciais.replaceChildren();
            return;
        }

        painelCredenciais.classList.remove("hidden");
        const linhasCredenciais = credenciaisInstituicoes.map(credencial => {
            const linha = document.createElement("tr");
            [
                credencial.nome,
                credencial.email,
                credencial.senha,
                credencial.contatoEmail
            ].forEach(valor => {
                const celula = document.createElement("td");
                celula.textContent = valor || "—";
                linha.append(celula);
            });
            return linha;
        });
        tabelaCredenciais.replaceChildren(...linhasCredenciais);
    }

    renderizarCredenciaisInstituicoes(JSON.parse(
        localStorage.getItem("credenciaisInstituicoesDoaBem") || "[]"
    ));

    confirmarCredenciais.addEventListener("click", () => {
        localStorage.removeItem("credenciaisInstituicoesDoaBem");
        painelCredenciais.classList.add("hidden");
    });

    const formRedefinirSenhas = document.getElementById("formRedefinirSenhasInstituicoes");
    const campoNovaSenha = document.getElementById("novaSenhaInstituicoes");
    const statusRedefinirSenhas = document.getElementById("statusRedefinirSenhasInstituicoes");

    formRedefinirSenhas.addEventListener("submit", evento => {
        evento.preventDefault();

        const instituicoes = window.instituicoesDoaBem;
        if (!Array.isArray(instituicoes)) {
            statusRedefinirSenhas.textContent = "Não foi possível carregar as instituições deste navegador.";
            return;
        }

        const idsInstituicoes = new Set(instituicoes.map(instituicao => instituicao.id));
        const contasInstituicoes = usuarios.filter(usuario =>
            idsInstituicoes.has(usuario.instituicaoId)
            && usuario.tipoConta === "beneficiario"
            && usuario.tipoPessoa === "juridico"
        );

        if (contasInstituicoes.length === 0) {
            statusRedefinirSenhas.textContent = "Nenhuma conta institucional foi encontrada para atualizar.";
            return;
        }

        if (!window.confirm(`Redefinir a senha de ${contasInstituicoes.length} contas institucionais?`)) {
            return;
        }

        const novaSenha = campoNovaSenha.value;
        contasInstituicoes.forEach(usuario => {
            usuario.senha = novaSenha;
        });

        const novasCredenciais = contasInstituicoes.map(usuario => ({
            instituicaoId: usuario.instituicaoId,
            nome: usuario.nome,
            email: usuario.email,
            contatoEmail: usuario.contatoEmail,
            senha: novaSenha
        }));

        try {
            localStorage.setItem("usuariosDoaBem", JSON.stringify(usuarios));
            localStorage.setItem("credenciaisInstituicoesDoaBem", JSON.stringify(novasCredenciais));
        } catch (erro) {
            console.error("Falha ao salvar as senhas das instituições no armazenamento local.", erro);
            statusRedefinirSenhas.textContent = "Não foi possível salvar as senhas no armazenamento local. Recarregue o painel e confira os acessos.";
            return;
        }

        renderizarCredenciaisInstituicoes(novasCredenciais);
        campoNovaSenha.value = "";
        statusRedefinirSenhas.textContent = `Senha redefinida para ${contasInstituicoes.length} contas institucionais. As credenciais atualizadas estão listadas acima.`;
    });

    const filtroBusca = document.getElementById("filtroBusca");
    const filtroConta = document.getElementById("filtroConta");
    const filtroPessoa = document.getElementById("filtroPessoa");
    const filtroDoacao = document.getElementById("filtroDoacao");
    const limparFiltros = document.getElementById("limparFiltros");
    const tabelaUsuarios = document.getElementById("usuariosTabela");
    const mensagemTabela = document.getElementById("mensagemTabela");

    function rotuloTipoPessoa(tipoPessoa) {
        if (tipoPessoa === "fisico") {
            return "Pessoa física";
        }
        if (tipoPessoa === "juridico") {
            return "Pessoa jurídica";
        }
        return "Não informado";
    }

    function rotuloTipoConta(tipoConta) {
        if (tipoConta === "doador") {
            return "Doador";
        }
        if (tipoConta === "beneficiario") {
            return "Beneficiário";
        }
        return "Não informado";
    }

    function criarCelula(conteudo) {
        const celula = document.createElement("td");
        celula.textContent = conteudo || "—";
        return celula;
    }

    function renderizarUsuarios() {
        const termoBusca = filtroBusca.value.trim().toLocaleLowerCase("pt-BR");
        const contaSelecionada = filtroConta.value;
        const pessoaSelecionada = filtroPessoa.value;
        const doacaoSelecionada = filtroDoacao.value;

        const usuariosFiltrados = usuariosPlataforma.filter(usuario => {
            const textoBusca = [
                usuario.nome,
                usuario.email,
                usuario.telefone
            ].filter(Boolean).join(" ").toLocaleLowerCase("pt-BR");

            const tiposDoacao = Array.isArray(usuario.tiposDoacao) ? usuario.tiposDoacao : [];

            return (!termoBusca || textoBusca.includes(termoBusca))
                && (!contaSelecionada || usuario.tipoConta === contaSelecionada)
                && (!pessoaSelecionada || usuario.tipoPessoa === pessoaSelecionada)
                && (!doacaoSelecionada || tiposDoacao.includes(doacaoSelecionada));
        });

        tabelaUsuarios.replaceChildren();

        if (usuariosFiltrados.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");
            celula.colSpan = 8;
            celula.textContent = "Nenhum usuário encontrado com esses filtros.";
            linha.append(celula);
            tabelaUsuarios.append(linha);
            mensagemTabela.textContent = "";
            return;
        }

        usuariosFiltrados.forEach(usuario => {
            const linha = document.createElement("tr");
            const tiposDoacao = Array.isArray(usuario.tiposDoacao) ? usuario.tiposDoacao.join(", ") : "";

            linha.append(
                criarCelula(usuario.nome),
                criarCelula(usuario.email),
                criarCelula(usuario.telefone),
                criarCelula(usuario.endereco),
                criarCelula(rotuloTipoPessoa(usuario.tipoPessoa)),
                criarCelula(rotuloTipoConta(usuario.tipoConta)),
                criarCelula(tiposDoacao),
                criarCelula(usuario.dataCadastro)
            );
            tabelaUsuarios.append(linha);
        });

        mensagemTabela.textContent = `Exibindo ${usuariosFiltrados.length.toLocaleString("pt-BR")} de ${usuariosPlataforma.length.toLocaleString("pt-BR")} usuários.`;
    }

    [filtroBusca, filtroConta, filtroPessoa, filtroDoacao].forEach(filtro => {
        filtro.addEventListener(filtro === filtroBusca ? "input" : "change", renderizarUsuarios);
    });

    limparFiltros.addEventListener("click", () => {
        filtroBusca.value = "";
        filtroConta.value = "";
        filtroPessoa.value = "";
        filtroDoacao.value = "";
        renderizarUsuarios();
    });

    renderizarUsuarios();
}
