const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null");
const tipoContaUsuario = usuarioLogado && usuarioLogado.tipoConta;

if (tipoContaUsuario !== "doador" && tipoContaUsuario !== "beneficiario") {
    window.location.replace(tipoContaUsuario === "admin" ? "dashboard.html" : "login.html");
} else {
    const usuarios = JSON.parse(localStorage.getItem("usuariosDoaBem")) || [];
    const doacoes = JSON.parse(localStorage.getItem("doacoesDoaBem")) || [];
    const categoriasDoacao = [
        "Alimentos",
        "Vestuário",
        "Saúde",
        "Higiene",
        "Material Escolar",
        "Ração",
        "Roupa de cama/banho",
        "Outros"
    ];

    function criarCelula(texto) {
        const celula = document.createElement("td");
        celula.textContent = texto || "—";
        return celula;
    }

    function inserirMensagemVazia(tabela, colunas, mensagem) {
        const linha = document.createElement("tr");
        const celula = criarCelula(mensagem);
        celula.colSpan = colunas;
        linha.append(celula);
        tabela.replaceChildren(linha);
    }

    function criarStatus(status) {
        const celula = document.createElement("td");
        const etiqueta = document.createElement("span");
        const recebida = status === "recebida";
        const registrada = status === "registrada";
        const classeStatus = recebida
            ? "dashboard-status-recebida"
            : registrada
                ? "dashboard-status-registrada"
                : "dashboard-status-pendente";
        etiqueta.className = `dashboard-status ${classeStatus}`;
        etiqueta.textContent = recebida
            ? "Recebida"
            : registrada
                ? "Registrada (não confirmada)"
                : "Aguardando confirmação";
        celula.append(etiqueta);
        return celula;
    }

    if (tipoContaUsuario === "doador") {
        const painelDoador = document.getElementById("painelDoador");
        const beneficiarioDestino = document.getElementById("beneficiarioDestino");
        const tipoDoacao = document.getElementById("tipoDoacao");
        const detalhesDoacao = document.getElementById("detalhesDoacao");
        const formularioDoacao = document.getElementById("formDoacao");
        const tabelaDoacoes = document.getElementById("doacoesDoadorTabela");
        const totalDoacoes = document.getElementById("totalDoacoesDoador");
        const mensagemDoacao = document.getElementById("mensagemDoacao");
        const avisoSemDestinatarios = document.getElementById("avisoSemDestinatarios");
        const beneficiarios = usuarios.filter(
            usuario => usuario.tipoConta === "beneficiario"
                && usuario.perfil !== "admin"
                && usuario.id
        );
        const beneficiariosInstituicoes = beneficiarios.filter(usuario => usuario.instituicaoId);
        const beneficiariosIndividuais = beneficiarios.filter(usuario => !usuario.instituicaoId);

        painelDoador.classList.remove("hidden");

        function adicionarOpcaoDestinatario(grupo, beneficiario, nomeExibido) {
            const opcao = document.createElement("option");
            opcao.value = `beneficiario:${beneficiario.id}`;
            opcao.textContent = nomeExibido;
            grupo.append(opcao);
        }

        const grupoBeneficiarios = document.createElement("optgroup");
        grupoBeneficiarios.label = "Beneficiários cadastrados";
        beneficiariosIndividuais.forEach(beneficiario => {
            const contato = beneficiario.contatoEmail || beneficiario.email;
            const nome = contato
                ? `${beneficiario.nome} (${contato})`
                : beneficiario.nome;
            adicionarOpcaoDestinatario(grupoBeneficiarios, beneficiario, nome);
        });
        if (grupoBeneficiarios.children.length > 0) {
            beneficiarioDestino.append(grupoBeneficiarios);
        }

        const grupoInstituicoes = document.createElement("optgroup");
        grupoInstituicoes.label = "Instituições (beneficiárias pessoa jurídica)";
        beneficiariosInstituicoes.forEach(beneficiario => {
            const localidade = beneficiario.localidade ? ` (${beneficiario.localidade})` : "";
            adicionarOpcaoDestinatario(grupoInstituicoes, beneficiario, `${beneficiario.nome}${localidade}`);
        });
        if (grupoInstituicoes.children.length > 0) {
            beneficiarioDestino.append(grupoInstituicoes);
        }

        const categoriasDoador = Array.isArray(usuarioLogado.tiposDoacao)
            && usuarioLogado.tiposDoacao.length > 0
            ? usuarioLogado.tiposDoacao
            : categoriasDoacao;

        function atualizarTiposDoacao() {
            const [tipoDestinatario, idDestinatario] = beneficiarioDestino.value.split(":");
            const beneficiarioSelecionado = tipoDestinatario === "beneficiario"
                ? beneficiarios.find(item => String(item.id) === idDestinatario)
                : null;
            const categoriasDisponiveis = beneficiarioSelecionado?.instituicaoId
                && Array.isArray(beneficiarioSelecionado.tiposDoacao)
                ? beneficiarioSelecionado.tiposDoacao
                : categoriasDoador;
            const opcaoInicial = document.createElement("option");
            opcaoInicial.value = "";
            opcaoInicial.textContent = "Selecione o tipo de doação";
            tipoDoacao.replaceChildren(opcaoInicial);

            categoriasDisponiveis.forEach(categoria => {
                if (!categoriasDoacao.includes(categoria)) {
                    return;
                }
                const opcao = document.createElement("option");
                opcao.value = categoria;
                opcao.textContent = categoria;
                tipoDoacao.append(opcao);
            });
        }

        beneficiarioDestino.addEventListener("change", atualizarTiposDoacao);
        atualizarTiposDoacao();

        if (beneficiarios.length === 0) {
            avisoSemDestinatarios.classList.remove("hidden");
            beneficiarioDestino.disabled = true;
            tipoDoacao.disabled = true;
            formularioDoacao.querySelector("button[type='submit']").disabled = true;
        }

        function renderizarDoacoesDoador() {
            const doacoesDoDoador = doacoes
                .filter(doacao => String(doacao.doadorId) === String(usuarioLogado.id))
                .reverse();

            totalDoacoes.textContent = doacoesDoDoador.length.toLocaleString("pt-BR");

            if (doacoesDoDoador.length === 0) {
                inserirMensagemVazia(tabelaDoacoes, 6, "Você ainda não registrou doações.");
                return;
            }

            const linhas = doacoesDoDoador.map(doacao => {
                const linha = document.createElement("tr");
                linha.append(
                    criarCelula(doacao.destinatarioNome || doacao.beneficiarioNome),
                    criarCelula(doacao.beneficiarioEmail),
                    criarCelula(doacao.tipoDoacao),
                    criarCelula(doacao.detalhes),
                    criarCelula(doacao.dataDoacao),
                    criarStatus(doacao.status)
                );
                return linha;
            });
            tabelaDoacoes.replaceChildren(...linhas);
        }

        formularioDoacao.addEventListener("submit", event => {
            event.preventDefault();
            mensagemDoacao.textContent = "";

            const [tipoDestinatario, idDestinatario] = beneficiarioDestino.value.split(":");
            const beneficiario = tipoDestinatario === "beneficiario"
                ? beneficiarios.find(item => String(item.id) === idDestinatario)
                : null;
            if (!beneficiario) {
                mensagemDoacao.textContent = "Selecione um beneficiário ou instituição cadastrada.";
                return;
            }

            const ehInstituicao = Boolean(beneficiario.instituicaoId);
            const contatoDestinatario = ehInstituicao
                ? beneficiario.contatoEmail || ""
                : beneficiario.email;
            const doacao = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                doadorId: usuarioLogado.id,
                doadorNome: usuarioLogado.nome,
                doadorEmail: usuarioLogado.email,
                destinatarioTipo: ehInstituicao ? "instituicao" : "beneficiario",
                destinatarioId: beneficiario.id,
                destinatarioNome: beneficiario.nome,
                beneficiarioId: beneficiario.id,
                beneficiarioNome: beneficiario.nome,
                beneficiarioEmail: contatoDestinatario,
                instituicaoId: ehInstituicao ? beneficiario.instituicaoId : null,
                tipoDoacao: tipoDoacao.value,
                detalhes: detalhesDoacao.value.trim(),
                dataDoacao: new Date().toLocaleDateString("pt-BR"),
                status: "pendente"
            };

            doacoes.push(doacao);
            localStorage.setItem("doacoesDoaBem", JSON.stringify(doacoes));
            formularioDoacao.reset();
            mensagemDoacao.textContent = "Doação registrada. O beneficiário poderá confirmar o recebimento.";
            renderizarDoacoesDoador();
        });

        renderizarDoacoesDoador();

        if (new URLSearchParams(window.location.search).get("acao") === "doar") {
            const parametrosDoacao = new URLSearchParams(window.location.search);
            const idInstituicao = parametrosDoacao.get("instituicao");
            const beneficiarioInstituicao = beneficiariosInstituicoes.find(
                item => item.instituicaoId === idInstituicao
            );
            if (beneficiarioInstituicao) {
                beneficiarioDestino.value = `beneficiario:${beneficiarioInstituicao.id}`;
                atualizarTiposDoacao();
            }
            document.getElementById("secaoRegistrarDoacao").scrollIntoView({ behavior: "smooth" });
            beneficiarioDestino.focus();
        }
    } else {
        const painelBeneficiario = document.getElementById("painelBeneficiario");
        const tabelaPendentes = document.getElementById("doacoesPendentesTabela");
        const tabelaRecebidas = document.getElementById("doacoesRecebidasTabela");
        const totalPendentes = document.getElementById("totalDoacoesPendentes");
        const totalRecebidas = document.getElementById("totalDoacoesRecebidas");

        painelBeneficiario.classList.remove("hidden");

        function renderizarDoacoesBeneficiario() {
            const doacoesDoBeneficiario = doacoes.filter(
                doacao => String(doacao.beneficiarioId) === String(usuarioLogado.id)
            );
            const pendentes = doacoesDoBeneficiario.filter(doacao => doacao.status === "pendente").reverse();
            const recebidas = doacoesDoBeneficiario.filter(doacao => doacao.status === "recebida").reverse();

            totalPendentes.textContent = pendentes.length.toLocaleString("pt-BR");
            totalRecebidas.textContent = recebidas.length.toLocaleString("pt-BR");

            if (pendentes.length === 0) {
                inserirMensagemVazia(tabelaPendentes, 6, "Não há doações aguardando confirmação.");
            } else {
                const linhasPendentes = pendentes.map(doacao => {
                    const linha = document.createElement("tr");
                    const acao = document.createElement("td");
                    const botao = document.createElement("button");
                    botao.type = "button";
                    botao.className = "dashboard-confirmar";
                    botao.dataset.doacaoId = doacao.id;
                    botao.textContent = "Confirmar recebimento";
                    acao.append(botao);
                    linha.append(
                        criarCelula(doacao.doadorNome),
                        criarCelula(doacao.doadorEmail),
                        criarCelula(doacao.tipoDoacao),
                        criarCelula(doacao.detalhes),
                        criarCelula(doacao.dataDoacao),
                        acao
                    );
                    return linha;
                });
                tabelaPendentes.replaceChildren(...linhasPendentes);
            }

            if (recebidas.length === 0) {
                inserirMensagemVazia(tabelaRecebidas, 5, "Você ainda não confirmou o recebimento de doações.");
            } else {
                const linhasRecebidas = recebidas.map(doacao => {
                    const linha = document.createElement("tr");
                    linha.append(
                        criarCelula(doacao.doadorNome),
                        criarCelula(doacao.doadorEmail),
                        criarCelula(doacao.tipoDoacao),
                        criarCelula(doacao.detalhes),
                        criarCelula(doacao.dataRecebimento || doacao.dataDoacao)
                    );
                    return linha;
                });
                tabelaRecebidas.replaceChildren(...linhasRecebidas);
            }
        }

        tabelaPendentes.addEventListener("click", event => {
            const botao = event.target.closest("[data-doacao-id]");
            if (!botao) {
                return;
            }

            const doacao = doacoes.find(
                item => String(item.id) === botao.dataset.doacaoId
                    && String(item.beneficiarioId) === String(usuarioLogado.id)
                    && item.status === "pendente"
            );
            if (!doacao) {
                return;
            }

            doacao.status = "recebida";
            doacao.dataRecebimento = new Date().toLocaleDateString("pt-BR");
            localStorage.setItem("doacoesDoaBem", JSON.stringify(doacoes));
            renderizarDoacoesBeneficiario();
        });

        renderizarDoacoesBeneficiario();
    }
}
