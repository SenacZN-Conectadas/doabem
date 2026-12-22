(() => {
    const chaveInstituicoes = "instituicoesDoaBem";
    const instituicoesProjeto = [
        {
            id: "pata-amada",
            nome: "Patamada",
            descricao: "ONG de proteção animal de Natal/RN que atua no resgate e acolhimento de animais em situação de risco, encaminhamento para cuidados veterinários e adoção responsável.",
            localidade: "Natal / RN",
            tiposDoacao: ["Ração", "Saúde", "Outros"],
            campanhas: ["Animais"],
            pagina: "instituicao_pata_amada.html",
            contato: {
                endereco: "Rua Engenheiro João Hélio Alves Rocha, 79, Casa 03 — Planalto, Natal/RN, CEP 59073-070",
                email: "patamadaong@gmail.com",
                telefone: "(84) 3618-1624",
                instagram: "@patamadaong"
            }
        },
        {
            id: "instituto-hope-rn",
            nome: "Instituto Hope RN",
            descricao: "Organização de apoio à causa animal no Rio Grande do Norte, atuando na conscientização, suporte a resgates e arrecadação de recursos para animais vulneráveis.",
            localidade: "Natal / RN",
            tiposDoacao: ["Ração", "Saúde", "Outros"],
            campanhas: ["Animais"],
            pagina: "campanha_pets.html"
        },
        {
            id: "aspan-rn",
            nome: "ASPAN RN",
            descricao: "Associação potiguar de proteção aos animais que apoia ações de defesa, alimentação e encaminhamento responsável de cães e gatos em situação de risco.",
            localidade: "Natal / RN",
            tiposDoacao: ["Ração", "Saúde", "Outros"],
            campanhas: ["Animais"],
            pagina: "campanha_pets.html"
        },
        {
            id: "gacc",
            nome: "GACC-RN",
            descricao: "O Grupo de Apoio à Criança com Câncer do Rio Grande do Norte acolhe e apoia crianças e adolescentes em tratamento oncológico e hematológico, junto com suas famílias.",
            localidade: "Natal / RN",
            tiposDoacao: ["Alimentos", "Vestuário", "Saúde", "Higiene", "Roupa de cama/banho", "Outros"],
            campanhas: ["Roupas"],
            pagina: "gacc_rn.html",
            contato: {
                endereco: "Av. Marechal Floriano Peixoto, 383 — Tirol, Natal/RN (CEP 59020-500)",
                email: "gacc@gaccrn.org.br",
                telefone: "(84) 4006-6800",
                whatsapp: "(84) 9 9849-0120",
                instagram: "@gacc.rn",
                site: "https://gaccrn.org.br"
            }
        },
        {
            id: "cruz-vermelha-rn",
            nome: "Cruz Vermelha Brasileira – RN",
            descricao: "Filial estadual da Cruz Vermelha Brasileira com foco em assistência humanitária, prevenção, capacitação e voluntariado no Rio Grande do Norte.",
            localidade: "Natal / RN",
            tiposDoacao: ["Alimentos", "Vestuário", "Saúde", "Higiene", "Outros"],
            campanhas: ["Emergência", "Saúde"],
            pagina: "instituicao_cruz_vermelha_rn.html",
            contato: {
                endereco: "Rua Doutor Manoel Augusto Bezerra de Araújo, 65 — Ponta Negra, Natal/RN, CEP 59090-430",
                email: "presidencia@cvbrn.org",
                telefone: "(84) 3201-6400",
                whatsapp: "(84) 98803-4133",
                instagram: "@cruzvermelhabrasileirarn",
                site: "https://cvbrn.org"
            }
        },
        {
            id: "durval-paiva",
            nome: "Casa de Apoio à Criança com Câncer Durval Paiva",
            descricao: "Instituição de Natal/RN referência no cuidado infantojuvenil, que conta com apoio de vestuário, itens de higiene e solidariedade para crianças e acompanhantes.",
            localidade: "Natal / RN",
            tiposDoacao: ["Vestuário", "Higiene", "Roupa de cama/banho", "Outros"],
            campanhas: ["Roupas"],
            pagina: "campanha_roupas.html"
        },
        {
            id: "os-invisiveis-natal-rn",
            nome: "Os Invisíveis Natal RN",
            descricao: "Projeto social de Natal/RN voltado ao acolhimento e apoio a pessoas em situação de rua e vulnerabilidade, promovendo ações com alimentação, roupas, cobertores e voluntariado.",
            localidade: "Natal / RN",
            tiposDoacao: ["Alimentos", "Vestuário", "Higiene", "Roupa de cama/banho", "Outros"],
            campanhas: ["Alimentos", "Roupas"],
            pagina: "campanha_alimentos.html"
        },
        {
            id: "maos-solidarias-rn",
            nome: "Mãos Solidárias RN",
            descricao: "Movimento popular que atua no combate à fome, na garantia da segurança alimentar e na alfabetização de jovens e adultos em comunidades periféricas de Natal.",
            localidade: "Natal / RN",
            tiposDoacao: ["Alimentos", "Material Escolar", "Outros"],
            campanhas: ["Alimentos"],
            pagina: "instituicao_mao_solidarias.html",
            contato: {
                endereco: "Cozinha Popular Solidária Kamila Ambrósio, Rua do Maruim, 174 — Redinha, Natal/RN",
                email: "maos.solidarias.rn@gmail.com",
                telefone: "(84) 98826-8961",
                instagram: "@maos.solidarias.rn"
            }
        },
        {
            id: "armazem-da-caridade",
            nome: "Armazém da Caridade",
            descricao: "Instituição solidária de Natal focada na arrecadação e distribuição de alimentos e donativos para famílias em situação de vulnerabilidade.",
            localidade: "Natal / RN",
            tiposDoacao: ["Alimentos", "Outros"],
            campanhas: ["Alimentos"],
            pagina: "campanha_alimentos.html"
        }
    ];

    const instituicoesSalvas = JSON.parse(localStorage.getItem(chaveInstituicoes) || "[]");
    const institucionaisPorId = new Map(
        instituicoesSalvas
            .filter(instituicao => instituicao && instituicao.id)
            .map(instituicao => [instituicao.id, instituicao])
    );
    const idsDoProjeto = new Set(instituicoesProjeto.map(instituicao => instituicao.id));

    const instituicoes = instituicoesProjeto.map(instituicao => {
        const salva = institucionaisPorId.get(instituicao.id) || {};
        return {
            ...instituicao,
            ...salva,
            tiposDoacao: [...new Set([
                ...instituicao.tiposDoacao,
                ...(Array.isArray(salva.tiposDoacao) ? salva.tiposDoacao : [])
            ])],
            campanhas: [...new Set([
                ...instituicao.campanhas,
                ...(Array.isArray(salva.campanhas) ? salva.campanhas : [])
            ])],
            contato: { ...instituicao.contato, ...salva.contato }
        };
    });

    const patamada = instituicoes.find(instituicao => instituicao.id === "pata-amada");
    const dadosPatamada = instituicoesProjeto.find(instituicao => instituicao.id === "pata-amada");
    if (patamada && dadosPatamada) {
        Object.assign(patamada, {
            nome: dadosPatamada.nome,
            descricao: dadosPatamada.descricao,
            localidade: dadosPatamada.localidade,
            pagina: dadosPatamada.pagina,
            contato: { ...patamada.contato, ...dadosPatamada.contato }
        });
    }

    instituicoesSalvas.forEach(instituicao => {
        if (instituicao && instituicao.id && !idsDoProjeto.has(instituicao.id)) {
            instituicoes.push(instituicao);
        }
    });

    localStorage.setItem(chaveInstituicoes, JSON.stringify(instituicoes));
    window.instituicoesDoaBem = instituicoes;

    const chaveUsuarios = "usuariosDoaBem";
    const chaveCredenciais = "credenciaisInstituicoesDoaBem";
    const senhaPadraoInstituicoes = "123456789";
    const usuarios = JSON.parse(localStorage.getItem(chaveUsuarios) || "[]");
    const credenciais = JSON.parse(localStorage.getItem(chaveCredenciais) || "[]");
    const caracteresSenha = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
    let usuariosAtualizados = false;

    function gerarSenhaTemporaria() {
        if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
            throw new Error("Não foi possível gerar uma senha temporária segura neste navegador.");
        }

        const valores = new Uint8Array(18);
        window.crypto.getRandomValues(valores);
        return Array.from(valores, valor => caracteresSenha[valor % caracteresSenha.length]).join("");
    }

    function emailEmUso(email, usuarioAtual) {
        return usuarios.some(usuario => usuario !== usuarioAtual
            && usuario.email?.toLowerCase() === email.toLowerCase());
    }

    function gerarEmailInterno(instituicao) {
        const base = `${instituicao.id}@instituicoes.doabem.local`;
        if (!emailEmUso(base)) {
            return base;
        }

        let numero = 2;
        let email = `${instituicao.id}-${numero}@instituicoes.doabem.local`;
        while (emailEmUso(email)) {
            numero++;
            email = `${instituicao.id}-${numero}@instituicoes.doabem.local`;
        }
        return email;
    }

    instituicoes.forEach(instituicao => {
        const emailContato = instituicao.contato?.email || "";
        let usuario = usuarios.find(item => item.instituicaoId === instituicao.id
            || item.id === `instituicao-${instituicao.id}`);

        if (!usuario && emailContato) {
            usuario = usuarios.find(item => item.email?.toLowerCase() === emailContato.toLowerCase()
                && item.tipoConta === "beneficiario"
                && item.tipoPessoa === "juridico");
        }

        if (!usuario) {
            usuario = {
                id: `instituicao-${instituicao.id}`,
                email: "",
                senha: "",
                dataCadastro: new Date().toLocaleDateString("pt-BR")
            };
            usuarios.push(usuario);
            usuariosAtualizados = true;
        }

        const emailPreferido = usuario.email || emailContato;
        const emailLogin = emailPreferido && !emailEmUso(emailPreferido, usuario)
            ? emailPreferido
            : gerarEmailInterno(instituicao);
        const ehInstituicaoDoProjeto = idsDoProjeto.has(instituicao.id);
        const senhaTemporaria = !ehInstituicaoDoProjeto && !usuario.senha
            ? gerarSenhaTemporaria()
            : null;
        const senhaLogin = ehInstituicaoDoProjeto
            ? senhaPadraoInstituicoes
            : usuario.senha || senhaTemporaria;

        Object.assign(usuario, {
            id: usuario.id || `instituicao-${instituicao.id}`,
            instituicaoId: instituicao.id,
            nome: instituicao.nome,
            email: emailLogin,
            contatoEmail: emailContato || usuario.contatoEmail || "",
            senha: senhaLogin,
            telefone: instituicao.contato?.telefone || usuario.telefone || "",
            endereco: instituicao.contato?.endereco || usuario.endereco || "",
            tipoPessoa: "juridico",
            tiposDoacao: instituicao.tiposDoacao,
            tipoConta: "beneficiario",
            perfil: "beneficiario",
            descricao: instituicao.descricao,
            localidade: instituicao.localidade,
            campanhas: instituicao.campanhas,
            pagina: instituicao.pagina,
            contato: instituicao.contato || usuario.contato || {}
        });
        usuariosAtualizados = true;

        if (ehInstituicaoDoProjeto) {
            const credencialExistente = credenciais.find(
                item => item.instituicaoId === instituicao.id
            );
            if (credencialExistente) {
                Object.assign(credencialExistente, {
                    nome: usuario.nome,
                    email: usuario.email,
                    contatoEmail: usuario.contatoEmail,
                    senha: senhaPadraoInstituicoes
                });
            }
        } else if (senhaTemporaria) {
            const credencial = {
                instituicaoId: instituicao.id,
                nome: instituicao.nome,
                email: usuario.email,
                contatoEmail: usuario.contatoEmail,
                senha: senhaTemporaria
            };
            const indiceCredencial = credenciais.findIndex(
                item => item.instituicaoId === instituicao.id
            );
            if (indiceCredencial === -1) {
                credenciais.push(credencial);
            } else {
                credenciais[indiceCredencial] = credencial;
            }
        }
    });

    if (usuariosAtualizados) {
        localStorage.setItem(chaveUsuarios, JSON.stringify(usuarios));
    }
    if (credenciais.length > 0) {
        localStorage.setItem(chaveCredenciais, JSON.stringify(credenciais));
    }

    const doacoes = JSON.parse(localStorage.getItem("doacoesDoaBem") || "[]");
    let doacoesAtualizadas = false;
    doacoes.forEach(doacao => {
        const idInstituicao = doacao.instituicaoId
            || (doacao.destinatarioTipo === "instituicao" ? doacao.destinatarioId : null);
        const beneficiario = idInstituicao
            ? usuarios.find(usuario => usuario.instituicaoId === idInstituicao)
            : null;
        if (beneficiario && doacao.status === "registrada") {
            doacao.destinatarioTipo = "instituicao";
            doacao.destinatarioId = beneficiario.id;
            doacao.destinatarioNome = beneficiario.nome;
            doacao.beneficiarioId = beneficiario.id;
            doacao.beneficiarioNome = beneficiario.nome;
            doacao.beneficiarioEmail = beneficiario.contatoEmail;
            doacao.status = "pendente";
            doacoesAtualizadas = true;
        }
    });
    if (doacoesAtualizadas) {
        localStorage.setItem("doacoesDoaBem", JSON.stringify(doacoes));
    }
})();
