// ======================================================================
// Horizonte Educacional — login por perfil e cadastro (Modo Estático GitHub Pages)
//
// Gerencia contas e sessões diretamente no navegador via localStorage,
// mantendo a mesma experiência do backend Flask sem exigir servidor Python.
// ======================================================================

const CHAVE_USUARIOS = 'horizonte_usuarios_v1';
const CHAVE_SESSAO   = 'horizonte_sessao_v1';

// Contas demonstrativas pré-cadastradas (equivalentes às criadas no app.py)
const CONTAS_PADRAO = [
    {
        name: 'Docente Demonstração',
        email: 'prof@horizonteeducacional.edu.br',
        password: 'Prof@1234',
        role: 'professor',
        gender: 'neutro'
    },
    {
        name: 'Estudante Demonstração',
        email: 'aluno@horizonteeducacional.edu.br',
        password: 'Aluno@1234',
        role: 'aluno',
        gender: 'neutro'
    }
];

function obterUsuarios() {
    let lista = [];
    try {
        lista = JSON.parse(localStorage.getItem(CHAVE_USUARIOS) || '[]');
    } catch (_) {
        lista = [];
    }
    if (!Array.isArray(lista) || lista.length === 0) {
        lista = [...CONTAS_PADRAO];
        localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
    }
    return lista;
}

function salvarUsuarios(lista) {
    localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
}

function iniciarSessao(usuario, tipoBoasVindas) {
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify({
        name: usuario.name,
        email: usuario.email,
        role: usuario.role,
        gender: usuario.gender || 'neutro',
        mostrarBoasVindas: true,
        tipoBoasVindas
    }));
}

// ── NOTIFICAÇÃO ───────────────────────────────────────────────────────
function exibirNotificacao(mensagem, tipo = 'sucesso') {
    const areaNotificacao = document.getElementById('areaNotificacao');
    if (!areaNotificacao) return;

    areaNotificacao.textContent = mensagem;
    areaNotificacao.className = `notificacao ${tipo}`;
    areaNotificacao.style.display = 'block';

    clearTimeout(exibirNotificacao.temporizador);
    exibirNotificacao.temporizador = setTimeout(() => {
        areaNotificacao.style.display = 'none';
    }, 3500);
}

// ── ALTERNAR VISIBILIDADE DO CAMPO (olho) ─────────────────────────────
document.querySelectorAll('[data-alternar-visibilidade]').forEach((botao) => {
    const campoAlvo = document.getElementById(botao.dataset.alternarVisibilidade);
    if (!campoAlvo) return;

    botao.addEventListener('click', () => {
        const estaOculto = campoAlvo.type === botao.dataset.tipoOculto;
        campoAlvo.type = estaOculto ? botao.dataset.tipoVisivel : botao.dataset.tipoOculto;

        botao.querySelector('span').textContent = estaOculto ? 'Ocultar' : 'Mostrar';
        botao.setAttribute('aria-label', `${estaOculto ? 'Ocultar' : 'Mostrar'} ${botao.dataset.rotuloCampo}`);
        botao.setAttribute('aria-pressed', String(estaOculto));
    });
});

// ── SELETOR DE PERFIL ─────────────────────────────────────────────────
const campoPerfil = document.getElementById('perfilUsuario');

document.querySelectorAll('.aba-perfil').forEach((aba) => {
    aba.addEventListener('click', () => {
        const perfilSelecionado = aba.dataset.papel;
        if (campoPerfil) campoPerfil.value = perfilSelecionado;

        document.querySelectorAll('.aba-perfil').forEach((outraAba) => {
            const estaAtiva = outraAba === aba;
            outraAba.classList.toggle('ativa', estaAtiva);
            outraAba.setAttribute('aria-pressed', String(estaAtiva));
        });
    });
});

// ── VALIDAÇÃO DE SENHAS ───────────────────────────────────────────────
function validarSenhas() {
    const senha = document.getElementById('senha').value;
    const campoConfirmacao = document.getElementById('confirmacaoSenha');

    if (senha.length < 8) {
        exibirNotificacao('A senha precisa ter ao menos 8 caracteres', 'erro');
        return false;
    }
    if (campoConfirmacao && senha !== campoConfirmacao.value) {
        exibirNotificacao('As senhas não coincidem', 'erro');
        return false;
    }
    return true;
}

// ── FORMULÁRIO DE CADASTRO ────────────────────────────────────────────
const formularioRegistro = document.getElementById('formularioRegistro');
if (formularioRegistro) {
    formularioRegistro.addEventListener('submit', (evento) => {
        evento.preventDefault();
        if (!validarSenhas()) return;

        const name   = document.getElementById('nomeCompleto').value.trim();
        const email  = document.getElementById('email').value.trim().toLowerCase();
        const gender = document.getElementById('tratamentoUsuario').value;
        const senha  = document.getElementById('senha').value;
        const role   = campoPerfil ? campoPerfil.value : 'aluno';

        if (name.length < 2) {
            exibirNotificacao('Informe um nome válido.', 'erro');
            return;
        }

        const usuarios = obterUsuarios();
        if (usuarios.some((u) => u.email === email)) {
            exibirNotificacao('Este e-mail já está cadastrado neste navegador.', 'erro');
            return;
        }

        const novoUsuario = { name, email, password: senha, role, gender };
        usuarios.push(novoUsuario);
        salvarUsuarios(usuarios);
        iniciarSessao(novoUsuario, 'registro');

        exibirNotificacao('Cadastro realizado! Abrindo o portal...');
        const destino = role === 'professor' ? 'index_professor.html' : 'index_alunos.html';
        setTimeout(() => {
            window.location.href = destino;
        }, 700);
    });
}

// ── FORMULÁRIO DE LOGIN ───────────────────────────────────────────────
const formularioLogin = document.getElementById('formularioLogin');
if (formularioLogin) {
    formularioLogin.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const email = document.getElementById('email').value.trim().toLowerCase();
        const senha = document.getElementById('senha').value;
        const role  = campoPerfil ? campoPerfil.value : 'aluno';

        const usuarios = obterUsuarios();
        const encontrado = usuarios.find((u) => u.email === email && u.password === senha);

        if (!encontrado) {
            exibirNotificacao('E-mail ou senha incorretos.', 'erro');
            return;
        }

        if (encontrado.role !== role) {
            const paginaCorreta = encontrado.role === 'professor' ? 'Acesso do Professor' : 'Acesso do Aluno';
            exibirNotificacao(`Esta conta pertence ao ${paginaCorreta}. Use a página correspondente.`, 'erro');
            return;
        }

        iniciarSessao(encontrado, 'login');
        exibirNotificacao('Login realizado! Redirecionando...');
        const destino = role === 'professor' ? 'index_professor.html' : 'index_alunos.html';
        setTimeout(() => {
            window.location.href = destino;
        }, 700);
    });
}

// ── ACESSO RÁPIDO DEMONSTRATIVO (GitHub Pages) ────────────────────────
document.querySelectorAll('[data-login-demo]').forEach((botao) => {
    botao.addEventListener('click', () => {
        const perfil = botao.dataset.loginDemo === 'professor' ? 'professor' : 'aluno';
        const usuarios = obterUsuarios();
        const conta = usuarios.find((u) => u.role === perfil) || CONTAS_PADRAO.find((u) => u.role === perfil);
        iniciarSessao(conta, 'login');
        exibirNotificacao('Entrando no modo demonstrativo...');
        const destino = perfil === 'professor' ? 'index_professor.html' : 'index_alunos.html';
        setTimeout(() => {
            window.location.href = destino;
        }, 450);
    });
});
