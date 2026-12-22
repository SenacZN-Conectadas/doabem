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

    const chaveMensagensContato = "mensagensFaleConoscoDoaBem";
    const listaMensagensContato = document.getElementById("listaMensagensContato");
    const statusMensagensContato = document.getElementById("statusMensagensContato");
    const contadorMensagensContato = document.getElementById("contadorMensagensContato");
    const filtrosMensagens = document.querySelectorAll("[data-filtro-mensagem]");
    let filtroMensagensAtual = "todas";

    function lerMensagensContato() {
        try {
            const mensagens = JSON.parse(localStorage.getItem(chaveMensagensContato) || "[]");
            return Array.isArray(mensagens) ? mensagens : [];
        } catch (erro) {
            console.error("Não foi possível carregar as mensagens do fale conosco.", erro);
            return [];
        }
    }

    function atualizarMensagensContato() {
        const mensagens = lerMensagensContato();
        const naoLidas = mensagens.filter(mensagem => !mensagem.lida).length;
        contadorMensagensContato.textContent = naoLidas.toLocaleString("pt-BR");
        contadorMensagensContato.setAttribute("aria-label", `${naoLidas} mensagens não lidas`);

        const mensagensFiltradas = mensagens
            .map((mensagem, indice) => ({
                ...mensagem,
                id: mensagem.id || `mensagem-${indice}`
            }))
            .filter(mensagem => filtroMensagensAtual !== "nao-lidas" || !mensagem.lida)
            .reverse();

        listaMensagensContato.replaceChildren();
        if (mensagensFiltradas.length === 0) {
            const vazio = document.createElement("p");
            vazio.className = "dashboard-mensagens-vazio";
            vazio.textContent = filtroMensagensAtual === "nao-lidas"
                ? "Não há mensagens não lidas."
                : "Ainda não há mensagens recebidas pelo formulário Fale Conosco.";
            listaMensagensContato.append(vazio);
            statusMensagensContato.textContent = "";
            return;
        }

        mensagensFiltradas.forEach(mensagem => {
            const cartao = document.createElement("article");
            cartao.className = `dashboard-mensagem-card${mensagem.lida ? "" : " nao-lida"}`;

            const cabecalho = document.createElement("div");
            cabecalho.className = "dashboard-mensagem-card-cabecalho";
            const titulo = document.createElement("h3");
            titulo.textContent = `${mensagem.tipo || "Contato"} · ${mensagem.assunto || "Outros"}`;
            const estado = document.createElement("span");
            estado.className = "dashboard-mensagem-estado";
            estado.textContent = mensagem.lida ? "Lida" : "Não lida";
            cabecalho.append(titulo, estado);

            const remetente = document.createElement("p");
            remetente.className = "dashboard-mensagem-remetente";
            remetente.textContent = `${mensagem.nome || "Pessoa não identificada"} · ${mensagem.email || "Sem e-mail"}`;

            const data = document.createElement("time");
            data.className = "dashboard-mensagem-data";
            if (mensagem.data && !Number.isNaN(Date.parse(mensagem.data))) {
                data.dateTime = mensagem.data;
                data.textContent = new Date(mensagem.data).toLocaleString("pt-BR");
            } else {
                data.textContent = "Data não informada";
            }

            const texto = document.createElement("p");
            texto.className = "dashboard-mensagem-texto";
            texto.textContent = mensagem.mensagem || "Mensagem vazia.";

            const acoes = document.createElement("div");
            acoes.className = "dashboard-mensagem-acoes";
            const botaoEstado = document.createElement("button");
            botaoEstado.type = "button";
            botaoEstado.className = "dashboard-acao-mensagem";
            botaoEstado.dataset.acaoMensagem = mensagem.lida ? "nao-lida" : "lida";
            botaoEstado.dataset.idMensagem = mensagem.id;
            botaoEstado.textContent = mensagem.lida ? "Marcar como não lida" : "Marcar como lida";

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.className = "dashboard-acao-mensagem excluir";
            botaoExcluir.dataset.acaoMensagem = "excluir";
            botaoExcluir.dataset.idMensagem = mensagem.id;
            botaoExcluir.textContent = "Excluir";
            acoes.append(botaoEstado, botaoExcluir);
            cartao.append(cabecalho, remetente, data, texto, acoes);
            listaMensagensContato.append(cartao);
        });

        statusMensagensContato.textContent = `Exibindo ${mensagensFiltradas.length.toLocaleString("pt-BR")} de ${mensagens.length.toLocaleString("pt-BR")} mensagens.`;
    }

    filtrosMensagens.forEach(botao => {
        botao.addEventListener("click", () => {
            filtroMensagensAtual = botao.dataset.filtroMensagem;
            filtrosMensagens.forEach(filtro => {
                const ativo = filtro === botao;
                filtro.classList.toggle("ativo", ativo);
                filtro.setAttribute("aria-pressed", String(ativo));
            });
            atualizarMensagensContato();
        });
    });

    listaMensagensContato.addEventListener("click", evento => {
        const botao = evento.target.closest("[data-acao-mensagem]");
        if (!botao) {
            return;
        }

        const mensagens = lerMensagensContato();
        const indice = mensagens.findIndex((mensagem, posicao) =>
            (mensagem.id || `mensagem-${posicao}`) === botao.dataset.idMensagem
        );
        if (indice < 0) {
            atualizarMensagensContato();
            return;
        }

        if (botao.dataset.acaoMensagem === "excluir") {
            if (!window.confirm("Deseja excluir esta mensagem? Esta ação não pode ser desfeita.")) {
                return;
            }
            mensagens.splice(indice, 1);
        } else {
            mensagens[indice].lida = botao.dataset.acaoMensagem === "lida";
        }

        try {
            localStorage.setItem(chaveMensagensContato, JSON.stringify(mensagens));
            atualizarMensagensContato();
        } catch (erro) {
            statusMensagensContato.textContent = "Não foi possível atualizar as mensagens no armazenamento local.";
        }
    });

    window.addEventListener("storage", evento => {
        if (evento.key === chaveMensagensContato) {
            atualizarMensagensContato();
        }
    });

    atualizarMensagensContato();

    const filtroBuscaDoacao = document.getElementById("filtroBuscaDoacao");
    const filtroStatusDoacao = document.getElementById("filtroStatusDoacao");
    const tabelaDoacoes = document.getElementById("doacoesTabela");
    const mensagemTabelaDoacoes = document.getElementById("mensagemTabelaDoacoes");

    function lerDoacoes() {
        try {
            const doacoes = JSON.parse(localStorage.getItem("doacoesDoaBem") || "[]");
            if (!Array.isArray(doacoes)) {
                throw new TypeError("O armazenamento de doações não contém uma lista.");
            }
            return { doacoes, erro: false };
        } catch (erro) {
            console.error("Não foi possível carregar as doações do armazenamento local.", erro);
            return { doacoes: [], erro: true };
        }
    }

    function formatarDataDoacao(data) {
        if (!data) {
            return "Não informada";
        }
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
            return data;
        }
        const dataValida = new Date(data);
        return Number.isNaN(dataValida.getTime())
            ? data
            : dataValida.toLocaleDateString("pt-BR");
    }

    function criarCelulaDoacao(conteudo) {
        const celula = document.createElement("td");
        celula.textContent = conteudo || "—";
        return celula;
    }

    function renderizarDoacoes() {
        const { doacoes, erro } = lerDoacoes();
        const termoBusca = filtroBuscaDoacao.value.trim().toLocaleLowerCase("pt-BR");
        const statusSelecionado = filtroStatusDoacao.value;
        const usuariosPorId = new Map(usuariosPlataforma.map(usuario => [
            String(usuario.id),
            usuario
        ]));
        const doacoesFiltradas = doacoes.filter(doacao => {
            if (!doacao || typeof doacao !== "object") {
                return false;
            }
            const doador = doacao.doadorNome
                || usuariosPorId.get(String(doacao.doadorId))?.nome
                || "";
            const beneficiario = doacao.destinatarioNome
                || doacao.beneficiarioNome
                || usuariosPorId.get(String(doacao.beneficiarioId || doacao.destinatarioId))?.nome
                || "";
            const textoBusca = [
                doador,
                beneficiario,
                doacao.tipoDoacao,
                doacao.detalhes
            ].filter(Boolean).join(" ").toLocaleLowerCase("pt-BR");
            const status = doacao.status || "";

            return (!termoBusca || textoBusca.includes(termoBusca))
                && (!statusSelecionado
                    || (statusSelecionado === "recebida"
                        ? status === "recebida"
                        : status === "pendente" || status === "registrada"));
        }).reverse();

        tabelaDoacoes.replaceChildren();
        if (doacoesFiltradas.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");
            celula.colSpan = 6;
            celula.textContent = erro
                ? "Não foi possível carregar as doações deste navegador."
                : doacoes.length === 0
                    ? "Ainda não há doações registradas."
                    : "Nenhuma doação encontrada com esses filtros.";
            linha.append(celula);
            tabelaDoacoes.append(linha);
            mensagemTabelaDoacoes.textContent = erro ? "O armazenamento local retornou um formato inválido." : "";
            return;
        }

        doacoesFiltradas.forEach(doacao => {
            const linha = document.createElement("tr");
            const status = doacao.status || "";
            const rotuloStatus = status === "recebida"
                ? "Recebida"
                : status === "pendente"
                    ? "Pendente"
                    : status === "registrada"
                        ? "Registrada (não confirmada)"
                        : "Não informado";
            const celulaStatus = document.createElement("td");
            const etiquetaStatus = document.createElement("span");
            etiquetaStatus.className = `dashboard-doacao-status${status === "recebida" ? " recebida" : ""}`;
            etiquetaStatus.textContent = rotuloStatus;
            celulaStatus.append(etiquetaStatus);

            linha.append(
                criarCelulaDoacao(
                    doacao.doadorNome
                    || usuariosPorId.get(String(doacao.doadorId))?.nome
                    || "Não informado"
                ),
                criarCelulaDoacao(
                    doacao.destinatarioNome
                    || doacao.beneficiarioNome
                    || usuariosPorId.get(String(doacao.beneficiarioId || doacao.destinatarioId))?.nome
                    || "Não informado"
                ),
                criarCelulaDoacao(formatarDataDoacao(doacao.dataDoacao)),
                criarCelulaDoacao(doacao.tipoDoacao),
                criarCelulaDoacao(doacao.detalhes),
                celulaStatus
            );
            tabelaDoacoes.append(linha);
        });

        mensagemTabelaDoacoes.textContent = `Exibindo ${doacoesFiltradas.length.toLocaleString("pt-BR")} de ${doacoes.length.toLocaleString("pt-BR")} doações.`;
    }

    filtroBuscaDoacao.addEventListener("input", renderizarDoacoes);
    filtroStatusDoacao.addEventListener("change", renderizarDoacoes);
    window.addEventListener("storage", evento => {
        if (evento.key === "doacoesDoaBem") {
            renderizarDoacoes();
        }
    });
    renderizarDoacoes();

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
