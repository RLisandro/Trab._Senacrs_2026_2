// ======================================================================
// Horizonte Educacional — script compartilhado das páginas iniciais
//
// Adaptado para execução 100% estática (GitHub Pages): sessão em localStorage,
// catálogo de 30 professores via dados-estaticos.js, exportação local de
// roteiros em formato A4 e simulação interativa dos formulários.
// ======================================================================

const CHAVE_SESSAO_PORTAL = 'horizonte_sessao_v1';
const CHAVE_ENVIOS_DEMO   = 'horizonte_envios_demo_v1';

// ── NOTIFICAÇÕES ─────────────────────────────────────────────────────
function exibirNotificacao(mensagem, tipo = 'sucesso', duracao = 3000, centralizada = false) {
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao ${tipo}${centralizada ? ' notificacao-centralizada' : ''}`;
    notificacao.textContent = mensagem;
    document.body.appendChild(notificacao);
    setTimeout(() => notificacao.remove(), duracao);
}

function preencherSaudacaoUsuario(elemento, tratamento, nome) {
    elemento.textContent = '';

    const linhaSaudacao = document.createElement('span');
    linhaSaudacao.className = 'linha-saudacao-usuario';
    linhaSaudacao.textContent = tratamento ? `Olá, ${tratamento}` : 'Olá,';

    const linhaNome = document.createElement('span');
    linhaNome.className = 'nome-usuario-completo';
    linhaNome.textContent = nome;

    elemento.appendChild(linhaSaudacao);
    elemento.appendChild(linhaNome);
}


// ── SESSÃO: verifica autenticação local e personaliza a página ───────
const elementoNomeUsuario = document.getElementById('nomeUsuario');
const botaoSair           = document.getElementById('botaoSair');
const areaProfessor       = document.getElementById('areaProfessor');
const linkAreaProfessor   = document.getElementById('linkAreaProfessor');
const perfilDaPagina      = document.body.dataset.perfil || 'aluno';
const parametrosDaPagina  = new URLSearchParams(window.location.search);

function lerSessaoLocal() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_SESSAO_PORTAL) || 'null');
    } catch (_) {
        return null;
    }
}

function verificarAutenticacao() {
    let dados = lerSessaoLocal();

    // Se a página foi aberta com ?demo=1 (ex.: preview ou acesso rápido),
    // cria uma sessão demonstrativa para o perfil da página atual.
    if (parametrosDaPagina.get('demo') === '1' && (!dados || dados.role !== perfilDaPagina)) {
        dados = {
            name: perfilDaPagina === 'professor' ? 'Docente Visitante' : 'Estudante Visitante',
            email: perfilDaPagina === 'professor'
                ? 'prof@horizonteeducacional.edu.br'
                : 'aluno@horizonteeducacional.edu.br',
            role: perfilDaPagina,
            gender: 'neutro',
            mostrarBoasVindas: true,
            tipoBoasVindas: 'login'
        };
        localStorage.setItem(CHAVE_SESSAO_PORTAL, JSON.stringify(dados));
    }

    if (!dados || !dados.email) {
        window.location.href = `login_${perfilDaPagina}.html`;
        return;
    }

    if (dados.role !== perfilDaPagina) {
        window.location.href = dados.role === 'professor'
            ? 'index_professor.html'
            : 'index_alunos.html';
        return;
    }

    const genero = ['feminino', 'masculino'].includes(dados.gender) ? dados.gender : 'neutro';
    const tratamento = genero === 'neutro'
        ? ''
        : dados.role === 'professor'
            ? (genero === 'feminino' ? 'Professora' : 'Professor')
            : (genero === 'feminino' ? 'Aluna' : 'Aluno');
    const saudacao = tratamento
        ? `Olá, ${tratamento} ${dados.name}`
        : `Olá, ${dados.name}`;

    if (dados.role === 'professor') {
        if (elementoNomeUsuario) {
            preencherSaudacaoUsuario(elementoNomeUsuario, tratamento, dados.name);
        }
        if (areaProfessor) areaProfessor.hidden = false;
        if (linkAreaProfessor) linkAreaProfessor.hidden = false;
    } else if (elementoNomeUsuario) {
        preencherSaudacaoUsuario(elementoNomeUsuario, tratamento, dados.name);
    }

    if (dados.mostrarBoasVindas || parametrosDaPagina.get('boasVindas') === '1') {
        dados.mostrarBoasVindas = false;
        localStorage.setItem(CHAVE_SESSAO_PORTAL, JSON.stringify(dados));

        if (parametrosDaPagina.has('boasVindas') || parametrosDaPagina.has('demo')) {
            parametrosDaPagina.delete('boasVindas');
            parametrosDaPagina.delete('demo');
            const consultaAtualizada = parametrosDaPagina.toString();
            const sufixoConsulta = consultaAtualizada ? `?${consultaAtualizada}` : '';
            const enderecoAtualizado = `${window.location.pathname}${sufixoConsulta}${window.location.hash}`;
            window.history.replaceState(null, '', enderecoAtualizado);
        }

        const mensagemBoasVindas = dados.tipoBoasVindas === 'login'
            ? `${saudacao}! Login realizado com sucesso. Que bom ter você no Horizonte Educacional.`
            : `${saudacao}! ${genero === 'feminino'
                ? 'Seja bem-vinda ao Horizonte Educacional.'
                : genero === 'masculino'
                    ? 'Seja bem-vindo ao Horizonte Educacional.'
                    : 'Boas-vindas ao Horizonte Educacional.'}`;
        exibirNotificacao(mensagemBoasVindas, 'sucesso', 4000, true);
    }
}

botaoSair?.addEventListener('click', () => {
    localStorage.removeItem(CHAVE_SESSAO_PORTAL);
    window.location.href = `login_${perfilDaPagina}.html`;
});


// ── MENU MOBILE (hambúrguer) ──────────────────────────────────────────
const botaoMenuCelular = document.querySelector('.botao-menu-celular');
const barraNavegacao = document.querySelector('.barra-navegacao');

function fecharMenuMobile() {
    barraNavegacao?.classList.remove('ativa');
    botaoMenuCelular?.classList.remove('aberto');
    botaoMenuCelular?.setAttribute('aria-expanded', 'false');
}

if (botaoMenuCelular && barraNavegacao) {
    botaoMenuCelular.addEventListener('click', () => {
        const estaAberto = barraNavegacao.classList.toggle('ativa');
        botaoMenuCelular.classList.toggle('aberto', estaAberto);
        botaoMenuCelular.setAttribute('aria-expanded', String(estaAberto));
    });

    document.querySelectorAll('.menu-links a').forEach(link =>
        link.addEventListener('click', fecharMenuMobile)
    );

    document.addEventListener('click', (evento) => {
        if (!barraNavegacao.contains(evento.target) && !botaoMenuCelular.contains(evento.target)) {
            fecharMenuMobile();
        }
    });
}

// ── CARROSSEIS DE IMAGENS DAS MATÉRIAS ───────────────────────────────
const imagensPorMateria = {
    historia: [
        { src: 'imagem/historia.jpg', alt: 'Ilustração sobre diferentes períodos da História' },
        { src: 'imagem/historia-castelo.jpg', alt: 'Castelo de Segóvia, exemplo de arquitetura medieval' },
        { src: 'imagem/historia-renascimento.jpg', alt: 'Homem Vitruviano, estudo de Leonardo da Vinci no Renascimento' },
        { src: 'imagem/historia-revolucao-industrial.jpg', alt: 'Fábrica de tecelagem durante a Revolução Industrial' }
    ],
    filosofia: [
        { src: 'imagem/filosofia.jpg', alt: 'Ilustração sobre reflexão e pensamento filosófico' },
        { src: 'imagem/filosofia-socrates.jpg', alt: 'Busto de Sócrates, filósofo da Grécia Antiga' },
        { src: 'imagem/filosofia-platao.jpg', alt: 'Busto de Platão, filósofo da Grécia Antiga' },
        { src: 'imagem/filosofia-aristoteles.jpg', alt: 'Busto de Aristóteles, filósofo da Grécia Antiga' }
    ],
    sociologia: [
        { src: 'imagem/sociologia.jpg', alt: 'Ilustração sobre relações e grupos sociais' },
        { src: 'imagem/sociologia-movimentos-sociais.jpg', alt: 'Manifestação pública no Rio de Janeiro' },
        { src: 'imagem/sociologia-urbanizacao.jpg', alt: 'Vista urbana de Guangzhou e da Torre Canton' },
        { src: 'imagem/sociologia-cultura.jpg', alt: 'Pintura rupestre de bisão na caverna de Altamira' }
    ],
    geografia: [
        { src: 'imagem/geografia.jpg', alt: 'Ilustração de mapa-múndi e paisagens humanizadas' },
        { src: 'imagem/geografia-terra.jpg', alt: 'Imagem de satélite do planeta Terra' },
        { src: 'imagem/geografia-montanha.jpg', alt: 'Face norte do Monte Everest' },
        { src: 'imagem/geografia-rio.jpg', alt: 'Barco navegando pelo rio Mekong' }
    ]
};

const movimentoReduzido = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!movimentoReduzido) {
    document.querySelectorAll('[data-carrossel-materia]').forEach((carrossel) => {
        const imagens = imagensPorMateria[carrossel.dataset.carrosselMateria];
        const imagemAtual = carrossel.querySelector('img');
        if (!imagens || !imagemAtual || imagens.length < 2) return;

        imagens.slice(1).forEach((imagem) => {
            const imagemPrecarregada = new Image();
            imagemPrecarregada.src = imagem.src;
        });

        let indiceAtual = 0;
        window.setInterval(() => {
            indiceAtual = (indiceAtual + 1) % imagens.length;
            imagemAtual.src = imagens[indiceAtual].src;
            imagemAtual.alt = imagens[indiceAtual].alt;
            imagemAtual.classList.add('imagem-carrossel-trocando');
            window.setTimeout(() => imagemAtual.classList.remove('imagem-carrossel-trocando'), 400);
        }, 4000);
    });
}


// ── NAVEGAÇÃO SUAVE PARA ÂNCORAS INTERNAS (#secao) ───────────────────
document.addEventListener('click', (evento) => {
    const ancora = evento.target.closest('a[href^="#"]');
    if (!ancora) return;

    const ancora_href = ancora.getAttribute('href');
    if (ancora_href.length < 2) return;

    let destino = null;
    try { destino = document.querySelector(ancora_href); } catch (_) { /* seletor inválido */ }
    if (!destino) return;

    evento.preventDefault();
    destino.scrollIntoView({ behavior: 'smooth' });
});


// ── LINHA DO TEMPO ────────────────────────────────────────────────────
const dadosLinhaDoTempo = {
    antiga: [
        { ano: '3000 AC', titulo: 'Surgimento da Escrita',  descricao: 'Início da História documentada' },
        { ano: '500 AC',  titulo: 'Grécia Antiga',          descricao: 'Período Clássico da civilização grega' }
    ],
    media: [
        { ano: '476',  titulo: 'Queda de Roma',          descricao: 'Início da Idade Média' },
        { ano: '1453', titulo: 'Queda de Constantinopla', descricao: 'Fim da Idade Média' }
    ],
    moderna: [
        { ano: '1492', titulo: 'Descoberta da América', descricao: 'Início das Grandes Navegações' },
        { ano: '1789', titulo: 'Revolução Francesa',    descricao: 'Marco do fim da Idade Moderna' }
    ],
    contemporanea: [
        { ano: '1914', titulo: 'Primeira Guerra Mundial',    descricao: 'Início dos conflitos globais' },
        { ano: '1989', titulo: 'Queda do Muro de Berlim', descricao: 'Fim da Guerra Fria' }
    ]
};

const listaLinhaDoTempo = document.getElementById('listaLinhaDoTempo');
const seletorEra        = document.getElementById('seletorEra');
const btnEraAnterior    = document.getElementById('botaoEraAnterior');
const btnProximaEra     = document.getElementById('botaoProximaEra');

function atualizarLinhaDoTempo(era) {
    if (!listaLinhaDoTempo) return;

    const eventos = dadosLinhaDoTempo[era] || [];
    listaLinhaDoTempo.innerHTML = eventos.map(evento => `
        <div class="evento-linha-tempo">
            <div class="conteudo-evento">
                <h3>${evento.ano}</h3>
                <h4>${evento.titulo}</h4>
                <p>${evento.descricao}</p>
            </div>
        </div>
    `).join('');
}

function mudarEra(passo) {
    if (!seletorEra) return;
    const indiceNovo = seletorEra.selectedIndex + passo;
    if (indiceNovo >= 0 && indiceNovo < seletorEra.options.length) {
        seletorEra.selectedIndex = indiceNovo;
        atualizarLinhaDoTempo(seletorEra.value);
    }
}

seletorEra?.addEventListener('change', (e) => atualizarLinhaDoTempo(e.target.value));
btnEraAnterior?.addEventListener('click', () => mudarEra(-1));
btnProximaEra?.addEventListener('click',  () => mudarEra(1));


// ── LEITURAS AMPLIADAS ────────────────────────────────────────────────
const dadosLeitura = {
    'historia-antiga': { disciplina: 'História', titulo: 'História Antiga', paragrafos: [
        'A História Antiga estuda as sociedades que se desenvolveram desde o surgimento da escrita até a queda do Império Romano do Ocidente. Na Mesopotâmia e no Egito, a organização das cidades, a agricultura irrigada, os sistemas de escrita e a formação dos Estados transformaram a vida coletiva. Esses povos criaram leis, calendários, técnicas e formas de administração que influenciaram muitas sociedades posteriores.',
        'Na Grécia Antiga, diferentes cidades-Estado organizaram experiências políticas e culturais variadas. Atenas desenvolveu uma forma limitada de democracia, enquanto Esparta valorizava a formação militar. Roma construiu uma extensa experiência republicana e imperial, marcada por conflitos sociais, expansão territorial e diversidade cultural. Estudar esse período ajuda a compreender as origens de instituições, conceitos políticos, religiões e conhecimentos que ainda fazem parte do mundo contemporâneo.' ] },
    'historia-medieval': { disciplina: 'História', titulo: 'História Medieval', paragrafos: [
        'A Idade Média europeia começou após a fragmentação do Império Romano do Ocidente e foi marcada pela formação de novos reinos, pela ruralização e pelo fortalecimento das relações de dependência. O feudalismo combinou a posse da terra, o trabalho camponês e obrigações entre senhores e servos. A Igreja Católica exerceu grande influência cultural, política e econômica, preservando conhecimentos e organizando parte da vida social.',
        'O período também foi diverso e dinâmico. O Império Bizantino, as sociedades islâmicas e os reinos africanos desenvolveram comércio, ciência, literatura e arquitetura. A partir do crescimento das cidades, das feiras e das rotas comerciais, novas relações sociais surgiram. As crises do século XIV, as guerras e as transformações econômicas contribuíram para a formação das monarquias nacionais e para a transição à modernidade.' ] },
    'historia-moderna': { disciplina: 'História', titulo: 'História Moderna', paragrafos: [
        'A História Moderna abrange transformações iniciadas entre os séculos XV e XVI, como o Renascimento, as Grandes Navegações e a centralização do poder nas monarquias. A valorização da observação, da experiência e da cultura clássica estimulou novas formas de produzir conhecimento. Ao mesmo tempo, a expansão marítima europeia conectou continentes, criou redes comerciais e provocou violências, conquistas e resistências entre diferentes povos.',
        'A Reforma Protestante, a Contrarreforma e o absolutismo alteraram as relações entre religião e política. Mais tarde, o Iluminismo defendeu o uso da razão, os direitos e a crítica aos privilégios. A Revolução Industrial modificou o trabalho e as cidades, enquanto a Revolução Francesa questionou a sociedade de ordens. O período revela como mudanças econômicas, políticas e culturais se relacionam.' ] },
    'historia-contemporanea': { disciplina: 'História', titulo: 'História Contemporânea', paragrafos: [
        'A História Contemporânea é marcada pela industrialização, pelo imperialismo, pelas lutas sociais e pela consolidação dos Estados nacionais. As duas guerras mundiais produziram destruição em escala inédita e alteraram as relações de poder. A Revolução Russa, o fascismo, o nazismo e a crise de 1929 mostram como projetos políticos e econômicos disputaram os rumos das sociedades no século XX.',
        'Depois de 1945, a Guerra Fria dividiu o mundo em áreas de influência, enquanto processos de descolonização criaram novos países na África e na Ásia. No Brasil e em outros países latino-americanos, ditaduras, redemocratização e desigualdades fizeram parte da experiência recente. Hoje, globalização, tecnologias digitais, mudanças climáticas e disputas por direitos continuam transformando a vida social.' ] },
    'filosofia-antiga': { disciplina: 'Filosofia', titulo: 'Filosofia Antiga', paragrafos: [
        'A Filosofia Antiga surgiu quando pensadores passaram a buscar explicações racionais para a natureza, a vida humana e a organização da cidade. Os pré-socráticos investigaram a origem e os princípios do cosmos. Sócrates deslocou a reflexão para a vida ética e para o exame das próprias opiniões, utilizando o diálogo e a pergunta como instrumentos de conhecimento.',
        'Platão discutiu a relação entre aparência e verdade, a educação e a organização política da cidade. Aristóteles estudou lógica, ética, política, natureza e formas de conhecimento, defendendo a observação e a busca do equilíbrio. As escolas helenísticas, como estoicos e epicuristas, refletiram sobre a felicidade e a autonomia diante das dificuldades. Esse legado continua presente na ciência, na política e na educação.' ] },
    'etica-moral': { disciplina: 'Filosofia', titulo: 'Ética e Moral', paragrafos: [
        'Moral é o conjunto de valores, normas e costumes que orientam uma comunidade; ética é a reflexão crítica sobre esses valores e escolhas. A ética pergunta por que uma ação deve ser considerada justa, correta ou responsável. Por isso, não se limita a obedecer regras: ela analisa consequências, intenções, liberdade, responsabilidade e os conflitos entre diferentes princípios.',
        'As teorias éticas apresentam caminhos distintos. A ética das virtudes valoriza a formação do caráter; a ética do dever enfatiza princípios que devem ser respeitados; e as perspectivas consequencialistas avaliam os efeitos das ações. No cotidiano, esses debates aparecem no uso de dados, na inteligência artificial, no meio ambiente, nas relações de trabalho e no combate às discriminações.' ] },
    'filosofia-politica': { disciplina: 'Filosofia', titulo: 'Filosofia Política', paragrafos: [
        'A Filosofia Política investiga como as pessoas vivem juntas, como o poder é distribuído e quais instituições podem ser consideradas legítimas. Desde a cidade antiga, pensadores discutem cidadania, leis, justiça e participação. Na modernidade, autores como Hobbes, Locke e Rousseau analisaram o contrato social, os direitos e a relação entre indivíduo e Estado.',
        'As democracias contemporâneas dependem de participação, liberdade de expressão, igualdade perante a lei e proteção das minorias. Entretanto, desigualdade econômica, racismo, autoritarismo e desinformação dificultam a realização desses princípios. Estudar filosofia política permite reconhecer que a democracia não é apenas um sistema eleitoral, mas uma prática cotidiana de diálogo, responsabilidade e defesa dos direitos.' ] },
    'filosofia-contemporanea': { disciplina: 'Filosofia', titulo: 'Filosofia Contemporânea', paragrafos: [
        'A Filosofia Contemporânea reúne correntes que questionam certezas sobre razão, ciência, linguagem e progresso. O existencialismo refletiu sobre liberdade, angústia e responsabilidade; a fenomenologia investigou a experiência vivida; e a filosofia da linguagem mostrou como os significados dependem dos usos e contextos da comunicação.',
        'A teoria crítica analisou a cultura, o capitalismo e as formas de dominação presentes na sociedade. Outras correntes discutiram poder, gênero, colonialidade, tecnologia e identidade. Essas reflexões ajudam a interpretar problemas atuais, como a influência dos meios de comunicação, a vigilância digital e os impactos sociais das decisões automatizadas, sempre relacionando conceitos filosóficos com experiências concretas.' ] },
    'teoria-sociologica': { disciplina: 'Sociologia', titulo: 'Teoria Sociológica', paragrafos: [
        'A Sociologia nasceu no contexto das revoluções Industrial e Francesa, quando as cidades cresceram e antigas formas de organização foram transformadas. Émile Durkheim estudou os fatos sociais e a coesão; Karl Marx analisou o trabalho, as classes e os conflitos do capitalismo; Max Weber investigou a ação social, a burocracia e as formas de dominação.',
        'As teorias sociológicas não são apenas explicações abstratas. Elas oferecem instrumentos para observar a escola, a família, o trabalho, o Estado e as redes sociais. Comparar diferentes autores permite perceber que um mesmo fenômeno pode ser analisado por suas normas, por seus conflitos econômicos ou pelos sentidos atribuídos pelos indivíduos.' ] },
    'movimentos-sociais': { disciplina: 'Sociologia', titulo: 'Movimentos Sociais', paragrafos: [
        'Movimentos sociais são ações coletivas organizadas por pessoas que compartilham problemas, identidades ou projetos de mudança. Eles podem reivindicar direitos, denunciar injustiças e propor novas formas de participação. Trabalhadores, mulheres, movimentos negros, povos indígenas, estudantes e grupos ambientais construíram mobilizações que alteraram leis e práticas sociais.',
        'As estratégias variam entre manifestações, campanhas, ocupações, produção cultural, ações comunitárias e mobilização digital. Para compreender um movimento, é importante observar seu contexto, seus participantes, suas pautas e as relações de poder que enfrenta. A participação coletiva amplia a cidadania, mas também exige diálogo, organização e respeito à diversidade de posições.' ] },
    'cultura-sociedade': { disciplina: 'Sociologia', titulo: 'Cultura e Sociedade', paragrafos: [
        'Cultura é o conjunto de conhecimentos, valores, símbolos, linguagens e práticas aprendidos nas relações sociais. Ela não é fixa nem igual para todas as pessoas: transforma-se com as experiências, os conflitos, as migrações e os contatos entre grupos. A socialização ocorre na família, na escola, no trabalho, na comunidade e nos ambientes digitais.',
        'Observar a cultura sociologicamente significa evitar julgamentos baseados em uma única referência e reconhecer a diversidade dos modos de viver. Ao mesmo tempo, é necessário analisar quem controla os meios de produção cultural e como publicidade, entretenimento e plataformas digitais influenciam desejos e comportamentos. Cultura também é criação, resistência e disputa por representação.' ] },
    'desigualdade-social': { disciplina: 'Sociologia', titulo: 'Desigualdade Social', paragrafos: [
        'Desigualdade social ocorre quando recursos, oportunidades, direitos e reconhecimento são distribuídos de maneira injusta entre pessoas e grupos. Renda, escolaridade, moradia, saúde e acesso à tecnologia são dimensões relacionadas. A desigualdade não resulta apenas de escolhas individuais: ela também é produzida por estruturas econômicas, políticas e históricas.',
        'No Brasil, classe social, raça, gênero e território se combinam e geram experiências diferentes. Políticas públicas, educação, trabalho digno e participação social podem reduzir desigualdades, mas exigem enfrentar discriminações e privilégios. Estudar o tema ajuda a interpretar estatísticas e a perceber como decisões coletivas afetam a vida cotidiana.' ] },
    'geografia-populacao': { disciplina: 'Geografia', titulo: 'Geografia da População', paragrafos: [
        'A Geografia da População analisa como as pessoas se distribuem pelo espaço e como essa distribuição se relaciona a fatores naturais, econômicos, históricos e políticos. Densidade demográfica, crescimento, natalidade, mortalidade e expectativa de vida são indicadores que ajudam a comparar territórios e planejar políticas públicas.',
        'As migrações podem ocorrer por trabalho, estudo, conflitos, desastres ambientais ou busca por melhores condições de vida. Ao estudar fluxos populacionais, é importante considerar tanto as escolhas dos migrantes quanto as barreiras impostas por fronteiras e políticas. A população transforma o espaço, mas também é afetada por infraestrutura, emprego e acesso a serviços.' ] },
    'urbanizacao-cidades': { disciplina: 'Geografia', titulo: 'Urbanização e Cidades', paragrafos: [
        'Urbanização é o crescimento da população que vive em cidades e a expansão das atividades urbanas. As cidades concentram comércio, serviços, indústrias, universidades e redes de transporte, mas também enfrentam problemas de moradia, congestionamento, poluição e desigualdade. O espaço urbano é resultado de decisões públicas e de interesses econômicos que nem sempre atendem a todos.',
        'A segregação socioespacial aparece quando grupos vivem em áreas com diferentes condições de infraestrutura e acesso. Planejamento urbano, mobilidade sustentável, saneamento, áreas verdes e participação popular são caminhos para construir cidades mais justas. Ler a paisagem urbana permite perceber relações entre território, poder e qualidade de vida.' ] },
    'geopolitica-mundial': { disciplina: 'Geografia', titulo: 'Geopolítica Mundial', paragrafos: [
        'A Geopolítica estuda as relações de poder entre Estados, empresas, organizações e grupos sociais no espaço mundial. Fronteiras, recursos naturais, rotas comerciais, energia e tecnologia influenciam alianças e conflitos. O poder de um país não depende apenas de seu território: economia, população, conhecimento e capacidade diplomática também são importantes.',
        'A globalização aumentou a circulação de mercadorias, capitais, informações e pessoas, mas não eliminou desigualdades. Guerras, disputas territoriais, sanções e crises humanitárias revelam interesses diferentes. Analisar mapas e notícias com cuidado ajuda a evitar explicações simplistas e a compreender como decisões locais se relacionam com processos globais.' ] },
    'desenvolvimento-desigualdades': { disciplina: 'Geografia', titulo: 'Desenvolvimento e Desigualdades', paragrafos: [
        'Desenvolvimento não pode ser medido apenas pelo crescimento econômico. Saúde, educação, renda, moradia, segurança alimentar e preservação ambiental também indicam as condições de vida. O espaço mundial apresenta diferenças profundas entre países e dentro de cada país, resultado de histórias de exploração, decisões políticas, concentração de riqueza e acesso desigual a tecnologias.',
        'A sustentabilidade propõe atender às necessidades atuais sem destruir as possibilidades das próximas gerações. Isso envolve transição energética, consumo responsável, proteção de biomas e justiça ambiental. Comunidades mais vulneráveis costumam sofrer primeiro com poluição, falta de água e eventos extremos, por isso desenvolvimento precisa ser associado a direitos e participação social.' ] }
};

const tituloDaLeitura = document.getElementById('tituloDaLeitura');
const paginaLeitura   = document.getElementById('paginaLeitura');
const botaoBaixar     = document.getElementById('botaoBaixar');
const botaoImprimir   = document.getElementById('botaoImprimir');

let leituraAtiva = null;

function escaparHtml(valor) {
    return String(valor).replace(/[&<>'"]/g, caractere => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[caractere]));
}

function abrirLeitura(chave) {
    const leitura = dadosLeitura[chave];
    if (!leitura || !paginaLeitura) return;

    leituraAtiva = leitura;
    tituloDaLeitura.textContent = `${leitura.disciplina} — ${leitura.titulo}`;
    paginaLeitura.innerHTML = `<h3>${leitura.titulo}</h3>${leitura.paragrafos.map(p => `<p>${p}</p>`).join('')}`;

    botaoBaixar.disabled   = false;
    botaoImprimir.disabled = false;

    document.getElementById('leitura')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('.link-topico').forEach(botao => {
    botao.addEventListener('click', () => abrirLeitura(botao.dataset.reading));
});

botaoBaixar?.addEventListener('click', () => {
    if (!leituraAtiva) return;

    const paragrafos = leituraAtiva.paragrafos.map(p => `<p>${escaparHtml(p)}</p>`).join('');
    const htmlExportado = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${escaparHtml(leituraAtiva.titulo)}</title><style>@page{size:A4;margin:20mm}body{font-family:Georgia,serif;font-size:12pt;line-height:.5cm;max-width:170mm;margin:auto}h1{font-size:20pt;line-height:1.3;margin-bottom:1cm}p{margin:0 0 .5cm;text-align:justify}</style></head><body><h1>${escaparHtml(leituraAtiva.titulo)}</h1>${paragrafos}</body></html>`;

    const blob   = new Blob([htmlExportado], { type: 'text/html;charset=utf-8' });
    const url    = URL.createObjectURL(blob);
    const ancora = document.createElement('a');
    ancora.href  = url;
    ancora.download = `${leituraAtiva.titulo.toLowerCase().replace(/[^a-z0-9áéíóúãõç ]/gi, '').trim().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(ancora);
    ancora.click();
    ancora.remove();
    URL.revokeObjectURL(url);
});

botaoImprimir?.addEventListener('click', () => {
    if (leituraAtiva) window.print();
});


// ── BUSCA ─────────────────────────────────────────────────────────────
const campoBusca       = document.getElementById('campoBusca');
const painelResultados = document.getElementById('resultadosBusca');

const normalizar = (texto) =>
    texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function atrasar(funcao, espera) {
    let temporizador;
    return function (...args) {
        clearTimeout(temporizador);
        temporizador = setTimeout(() => funcao.apply(this, args), espera);
    };
}

function construirIndiceDeBusca() {
    const indice = [];

    const adicionar = (tipo, peso, titulo, contexto, destino) =>
        indice.push({ tipo, peso, titulo, contexto, destino,
            tituloNorm: normalizar(titulo), contextoNorm: normalizar(contexto) });

    const textoDoElemento = (el, seletor) => (el.querySelector(seletor)?.textContent || '').trim();

    document.querySelectorAll('.grade-cartoes .cartao').forEach(cartao => {
        const nomeDisciplina = textoDoElemento(cartao, 'h3');
        adicionar('Disciplina', 3, nomeDisciplina, textoDoElemento(cartao, '.cartao-corpo > p'), { el: cartao });
        cartao.querySelectorAll('li').forEach(item => {
            const btn = item.querySelector('.link-topico');
            adicionar('Tópico', 1, item.textContent.trim(), nomeDisciplina, {
                el: cartao,
                reading: btn?.dataset.reading || null
            });
        });
    });

    document.querySelectorAll('.item-recurso').forEach(item =>
        adicionar('Recurso', 2, textoDoElemento(item, 'h3'), textoDoElemento(item, 'p'), { el: item })
    );

    const nomeDaEra = (era) =>
        seletorEra?.querySelector(`option[value="${era}"]`)?.textContent || era;

    Object.entries(dadosLinhaDoTempo).forEach(([era, eventos]) =>
        eventos.forEach((ev, indiceEvento) =>
            adicionar('Linha do tempo', 2, ev.titulo,
                `${ev.ano} · ${nomeDaEra(era)} — ${ev.descricao}`,
                { era, indice: indiceEvento })
        )
    );

    return indice;
}

function executarBusca(consultaBruta) {
    const termos = normalizar(consultaBruta).split(/\s+/).filter(Boolean);
    if (termos.length === 0 || (termos.length === 1 && termos[0].length < 2)) return [];

    const encontrados = [];

    indiceDeBusca.forEach((item, ordem) => {
        const haystack = item.tituloNorm + ' ' + item.contextoNorm;
        if (!termos.every(termo => haystack.includes(termo))) return;

        let pontuacao = item.peso;
        termos.forEach(termo => {
            if (item.tituloNorm.startsWith(termo))          pontuacao += 4;
            else if (item.tituloNorm.includes(' ' + termo)) pontuacao += 3;
            else if (item.tituloNorm.includes(termo))       pontuacao += 2;
            else                                             pontuacao += 1;
        });
        encontrados.push({ item, pontuacao, ordem });
    });

    encontrados.sort((a, b) => b.pontuacao - a.pontuacao || a.ordem - b.ordem);
    return encontrados.slice(0, 8).map(f => f.item);
}

function inserirComDestaque(pai, texto, termos) {
    let textoNorm = '';
    const mapa = [];

    for (let i = 0; i < texto.length; i++) {
        for (const ch of normalizar(texto[i])) { textoNorm += ch; mapa.push(i); }
    }

    const marcado = new Array(texto.length).fill(false);
    termos.forEach(termo => {
        for (let pos = textoNorm.indexOf(termo); pos !== -1; pos = textoNorm.indexOf(termo, pos + termo.length)) {
            for (let k = pos; k < pos + termo.length; k++) marcado[mapa[k]] = true;
        }
    });

    let i = 0;
    while (i < texto.length) {
        let j = i;
        while (j < texto.length && marcado[j] === marcado[i]) j++;
        const trecho = texto.slice(i, j);
        if (marcado[i]) {
            const mark = document.createElement('mark');
            mark.textContent = trecho;
            pai.appendChild(mark);
        } else {
            pai.appendChild(document.createTextNode(trecho));
        }
        i = j;
    }
}

let indiceDeBusca    = [];
let resultadosAtuais = [];
let indiceAtivo      = -1;
let temporizadorDestaque = null;

function abrirPainelBusca() {
    const cabecalho = document.querySelector('header');
    if (cabecalho) {
        painelResultados.style.setProperty('--busca-topo', cabecalho.getBoundingClientRect().bottom + 'px');
    }
    painelResultados.style.display = 'block';
    campoBusca.setAttribute('aria-expanded', 'true');
}

function fecharPainelBusca() {
    painelResultados.style.display = 'none';
    campoBusca.setAttribute('aria-expanded', 'false');
    campoBusca.removeAttribute('aria-activedescendant');
    indiceAtivo = -1;
}

function definirItemAtivo(indice) {
    const opcoes = painelResultados.querySelectorAll('.item-resultado-busca');
    opcoes.forEach((opcao, i) => {
        const ativo = i === indice;
        opcao.classList.toggle('ativo', ativo);
        opcao.setAttribute('aria-selected', String(ativo));
    });
    indiceAtivo = indice;
    if (opcoes[indice]) {
        campoBusca.setAttribute('aria-activedescendant', opcoes[indice].id);
        opcoes[indice].scrollIntoView({ block: 'nearest' });
    } else {
        campoBusca.removeAttribute('aria-activedescendant');
    }
}

function renderizarResultados(resultados, consultaBruta) {
    const termos = normalizar(consultaBruta).split(/\s+/).filter(Boolean);
    resultadosAtuais = resultados;
    painelResultados.innerHTML = '';

    if (resultados.length === 0) {
        const semResultado = document.createElement('div');
        semResultado.className = 'busca-sem-resultados';
        semResultado.textContent = `Nenhum resultado para "${consultaBruta.trim()}"`;
        painelResultados.appendChild(semResultado);
        indiceAtivo = -1;
        abrirPainelBusca();
        return;
    }

    resultados.forEach((resultado, i) => {
        const opcao   = document.createElement('button');
        opcao.type    = 'button';
        opcao.className = 'item-resultado-busca';
        opcao.id        = `resultado-busca-${i}`;
        opcao.setAttribute('role', 'option');

        const linhaTopo = document.createElement('span');
        linhaTopo.className = 'resultado-linha-topo';

        const titulo = document.createElement('span');
        titulo.className = 'resultado-titulo';
        inserirComDestaque(titulo, resultado.titulo, termos);

        const categoria = document.createElement('span');
        categoria.className = 'resultado-categoria';
        categoria.textContent = resultado.tipo;

        linhaTopo.append(titulo, categoria);

        const contexto = document.createElement('span');
        contexto.className = 'resultado-contexto';
        inserirComDestaque(contexto, resultado.contexto, termos);

        opcao.append(linhaTopo, contexto);
        opcao.addEventListener('click', () => irParaResultado(resultado));
        opcao.addEventListener('mousemove', () => { if (indiceAtivo !== i) definirItemAtivo(i); });
        painelResultados.appendChild(opcao);
    });

    definirItemAtivo(-1);
    abrirPainelBusca();
}

function irParaResultado(resultado) {
    fecharPainelBusca();
    if (resultado.destino.reading) {
        abrirLeitura(resultado.destino.reading);
        return;
    }

    let destino = resultado.destino.el;

    if (resultado.destino.era) {
        seletorEra.value = resultado.destino.era;
        atualizarLinhaDoTempo(resultado.destino.era);
        destino = listaLinhaDoTempo.querySelectorAll('.evento-linha-tempo')[resultado.destino.indice];
    }
    if (!destino) return;

    destino.scrollIntoView({ behavior: 'smooth', block: 'center' });

    document.querySelectorAll('.destaque-busca').forEach(el => el.classList.remove('destaque-busca'));
    destino.classList.add('destaque-busca');
    clearTimeout(temporizadorDestaque);
    temporizadorDestaque = setTimeout(() => destino.classList.remove('destaque-busca'), 2500);
}

function atualizarBusca() {
    const consulta = campoBusca.value;
    if (consulta.trim().length < 2) { fecharPainelBusca(); return; }
    renderizarResultados(executarBusca(consulta), consulta);
}

if (campoBusca && painelResultados) {
    indiceDeBusca = construirIndiceDeBusca();

    campoBusca.addEventListener('input', atrasar(atualizarBusca, 120));
    campoBusca.addEventListener('focus', () => {
        if (campoBusca.value.trim().length >= 2) atualizarBusca();
    });

    campoBusca.addEventListener('keydown', (e) => {
        const painelAberto = painelResultados.style.display === 'block' && resultadosAtuais.length > 0;

        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!painelAberto) { atualizarBusca(); return; }
            const ultimo = resultadosAtuais.length - 1;
            const proximo = e.key === 'ArrowDown'
                ? (indiceAtivo >= ultimo ? 0 : indiceAtivo + 1)
                : (indiceAtivo <= 0 ? ultimo : indiceAtivo - 1);
            definirItemAtivo(proximo);

        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (!painelAberto) atualizarBusca();
            const escolhido = resultadosAtuais[indiceAtivo >= 0 ? indiceAtivo : 0];
            if (escolhido) irParaResultado(escolhido);

        } else if (e.key === 'Escape') {
            fecharPainelBusca();
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.caixa-busca')) fecharPainelBusca();
    });

    window.addEventListener('resize', () => {
        if (painelResultados.style.display === 'block') abrirPainelBusca();
    });
}


// ── SEÇÃO "SOBRE NÓS" ─────────────────────────────────────────────────
const secaoSobreNos = document.getElementById('sobre');
document.querySelectorAll('a[href="#sobre"]').forEach((link) => {
    link.addEventListener('click', () => {
        if (secaoSobreNos) secaoSobreNos.open = true;
    });
});


// ── MATERIAIS DO PROFESSOR (geração estática em formato A4 imprimível) ──
function baixarMaterialPdf(chave) {
    const material = window.MATERIAIS_ESTATICOS?.[chave];
    if (!material) {
        exibirNotificacao('Amostra demonstrativa indisponível.', 'erro');
        return;
    }

    const blocosHtml = material.secoes.map(sec =>
        `<h2>${escaparHtml(sec.titulo)}</h2><p>${escaparHtml(sec.texto)}</p>`
    ).join('');

    const documento = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${escaparHtml(material.titulo)}</title><style>@page{size:A4;margin:20mm}body{font-family:Georgia,serif;font-size:12pt;line-height:1.6;max-width:170mm;margin:24px auto;color:#222}header{border-bottom:2px solid #285b49;padding-bottom:12px;margin-bottom:20px}h1{font-size:18pt;color:#285b49;margin:0 0 6px}small{color:#5f6964;font-family:sans-serif}h2{font-size:13pt;color:#173b34;margin:18px 0 6px}p{margin:0 0 10px;text-align:justify}</style></head><body><header><h1>${escaparHtml(material.titulo)}</h1><small>${escaparHtml(material.disciplina)} · ${escaparHtml(material.subtitulo)}</small></header>${blocosHtml}</body></html>`;

    const blob = new Blob([documento], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const ancora = document.createElement('a');
    ancora.href = url;
    ancora.download = `${chave}-horizonte-educacional.html`;
    document.body.appendChild(ancora);
    ancora.click();
    ancora.remove();
    URL.revokeObjectURL(url);
    exibirNotificacao(`Material "${material.titulo}" baixado para leitura e impressão!`);
}

document.querySelectorAll('.botao-baixar-lista').forEach(botao => {
    botao.addEventListener('click', () => baixarMaterialPdf(botao.dataset.lista));
});

document.querySelectorAll('.botao-comprar-lista').forEach(botao => {
    botao.addEventListener('click', () => {
        exibirNotificacao(`“${botao.dataset.produto}” é uma demonstração. Nenhuma compra ou cobrança foi realizada.`);
    });
});

document.querySelectorAll('.botao-plano-demonstracao').forEach(botao => {
    botao.addEventListener('click', () => {
        const janela = document.getElementById('janelaAssinatura');
        if (janela && typeof janela.showModal === 'function') {
            janela.showModal();
        } else if (janela) {
            janela.setAttribute('open', '');
        }
    });
});

const janelaPropostaEscola = document.getElementById('janelaPropostaEscola');
const formPropostaEscola = document.getElementById('formPropostaEscola');
const botaoFecharJanelaPropostaEscola = document.getElementById('botaoFecharJanelaPropostaEscola');
const resultadoPropostaEscola = document.getElementById('resultadoPropostaEscola');

async function enviarFormularioEmail(formulario, rota, resultado) {
    const botao = formulario.querySelector('button[type="submit"]');
    const textoBotao = botao?.textContent;
    if (botao) {
        botao.disabled = true;
        botao.textContent = 'Registrando...';
    }

    const dadosFormulario = Object.fromEntries(new FormData(formulario));
    try {
        const historico = JSON.parse(localStorage.getItem(CHAVE_ENVIOS_DEMO) || '[]');
        historico.push({
            rota,
            data: new Date().toISOString(),
            dados: dadosFormulario
        });
        localStorage.setItem(CHAVE_ENVIOS_DEMO, JSON.stringify(historico.slice(-20)));
    } catch (_) { /* localStorage indisponível */ }

    await new Promise(resolve => setTimeout(resolve, 250));
    formulario.reset();
    resultado.textContent = 'Solicitação registrada em modo demonstrativo (site estático no GitHub Pages). Nenhum e-mail real ou cobrança foi processada.';

    if (botao) {
        botao.disabled = false;
        botao.textContent = textoBotao;
    }
}

document.querySelectorAll('.botao-proposta-escola').forEach(botao => {
    botao.addEventListener('click', () => {
        if (janelaPropostaEscola && typeof janelaPropostaEscola.showModal === 'function') {
            janelaPropostaEscola.showModal();
        } else if (janelaPropostaEscola) {
            janelaPropostaEscola.setAttribute('open', '');
        }
    });
});

formPropostaEscola?.addEventListener('submit', async evento => {
    evento.preventDefault();
    if (!formPropostaEscola.reportValidity()) return;
    if (!resultadoPropostaEscola) return;
    await enviarFormularioEmail(formPropostaEscola, 'proposta', resultadoPropostaEscola);
});

botaoFecharJanelaPropostaEscola?.addEventListener('click', () => {
    if (typeof janelaPropostaEscola?.close === 'function') {
        janelaPropostaEscola.close();
    } else {
        janelaPropostaEscola?.removeAttribute('open');
    }
});

janelaPropostaEscola?.addEventListener('click', evento => {
    if (evento.target === janelaPropostaEscola && typeof janelaPropostaEscola.close === 'function') {
        janelaPropostaEscola.close();
    }
});

const janelaSugestoes = document.getElementById('janelaSugestoes');
const formSugestoes = document.getElementById('formSugestoes');
const resultadoSugestoes = document.getElementById('resultadoSugestoes');

document.querySelectorAll('[data-abrir-sugestoes]').forEach(link => {
    link.addEventListener('click', evento => {
        evento.preventDefault();
        if (janelaSugestoes && typeof janelaSugestoes.showModal === 'function') {
            janelaSugestoes.showModal();
        } else if (janelaSugestoes) {
            janelaSugestoes.setAttribute('open', '');
        }
    });
});

document.getElementById('botaoFecharJanelaSugestoes')?.addEventListener('click', () => {
    if (typeof janelaSugestoes?.close === 'function') {
        janelaSugestoes.close();
    } else {
        janelaSugestoes?.removeAttribute('open');
    }
});

formSugestoes?.addEventListener('submit', async evento => {
    evento.preventDefault();
    if (!formSugestoes.reportValidity() || !resultadoSugestoes) return;
    await enviarFormularioEmail(formSugestoes, 'sugestoes', resultadoSugestoes);
});

janelaSugestoes?.addEventListener('click', evento => {
    if (evento.target === janelaSugestoes && typeof janelaSugestoes.close === 'function') {
        janelaSugestoes.close();
    }
});

// ── CATÁLOGO DE DOCENTES DEMONSTRATIVOS ──────────────────────────────
const listaDocentes = document.getElementById('listaDocentes');
const estadoDocentes = document.getElementById('estadoDocentes');
const palcoCarrosselDocentes = document.getElementById('palcoCarrosselDocentes');
const miniaturasDocentes = document.getElementById('miniaturasDocentes');
const botaoDocenteAnterior = document.getElementById('botaoDocenteAnterior');
const botaoDocenteProximo = document.getElementById('botaoDocenteProximo');
const filtroAreaDocentes = document.getElementById('filtroAreaDocentes');
const buscaDocentes = document.getElementById('buscaDocentes');
const janelaContratarDocente = document.getElementById('janelaContratarDocente');
const formContratarDocente = document.getElementById('formContratarDocente');
const resultadoContratacaoDocente = document.getElementById('resultadoContratacaoDocente');
const modalidadeContratacaoDocente = document.getElementById('modalidadeContratacaoDocente');
const periodoContratacaoDocente = document.getElementById('periodoContratacaoDocente');
let docentesDemonstrativos = [];
let indiceDocenteAtivo = 0;

function formatarMoedaDocente(valor) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}

function renderizarPrecosDocente(docente) {
    const corpoTabela = document.getElementById('precosDocenteJanela');
    if (!corpoTabela) return;
    corpoTabela.textContent = '';

    ['hora', 'dia', 'semana', 'mes', 'ano'].forEach(periodo => {
        const preco = docente.precos[periodo];
        const linha = document.createElement('tr');
        [preco.rotulo, formatarMoedaDocente(preco.online), formatarMoedaDocente(preco.presencial)]
            .forEach((valor, indice) => {
                const celula = document.createElement(indice === 0 ? 'th' : 'td');
                if (indice === 0) celula.scope = 'row';
                celula.textContent = valor;
                linha.appendChild(celula);
            });
        corpoTabela.appendChild(linha);
    });
}

function atualizarValorSelecionadoDocente(docente) {
    const valorSelecionado = document.getElementById('valorSelecionadoDocente');
    const preco = docente.precos[periodoContratacaoDocente?.value];
    const modalidade = modalidadeContratacaoDocente?.value;
    if (valorSelecionado && preco && modalidade) {
        valorSelecionado.textContent =
            `Valor demonstrativo selecionado: ${formatarMoedaDocente(preco[modalidade])} (${preco.horas} hora(s))`;
    }
}

function textoNormalizadoDocente(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

function abrirPerfilDocente(docente) {
    const campos = {
        nomeDocenteJanela: docente.nome,
        disciplinaDocenteJanela: docente.disciplina,
        graduacaoDocenteJanela: docente.graduacao,
        especializacaoDocenteJanela: docente.especializacao,
        formacaoComplementarDocenteJanela: docente.formacao_complementar,
        universidadeDocenteJanela: `${docente.universidade} (instituição fictícia)`,
        areaDocenteJanela: docente.area_atuacao,
        telefoneDocenteJanela: docente.telefone,
        emailDocenteJanela: docente.email,
        whatsappDocenteJanela: docente.whatsapp,
        pixDocenteJanela: docente.pix
    };

    Object.entries(campos).forEach(([id, valor]) => {
        const elemento = document.getElementById(id);
        if (elemento) elemento.textContent = valor;
    });

    const avatar = document.getElementById('avatarDocenteJanela');
    const titulo = document.getElementById('tituloJanelaContratarDocente');
    const idDocente = document.getElementById('idDocenteContratacao');
    if (!avatar || !titulo || !idDocente || !formContratarDocente || !janelaContratarDocente) return;

    avatar.src = docente.imagem;
    avatar.alt = `Foto ilustrativa de ${docente.nome}`;
    titulo.textContent = `Perfil de ${docente.nome}`;
    formContratarDocente.reset();
    idDocente.value = docente.id;
    if (resultadoContratacaoDocente) resultadoContratacaoDocente.textContent = '';
    renderizarPrecosDocente(docente);
    atualizarValorSelecionadoDocente(docente);

    if (typeof janelaContratarDocente.showModal === 'function') {
        janelaContratarDocente.showModal();
    } else {
        janelaContratarDocente.setAttribute('open', '');
    }
}

function renderizarDocentes() {
    if (!listaDocentes || !estadoDocentes) return;
    listaDocentes.textContent = '';
    if (miniaturasDocentes) miniaturasDocentes.textContent = '';
    const area = filtroAreaDocentes?.value || '';
    const termo = textoNormalizadoDocente(buscaDocentes?.value.trim() || '');
    const filtrados = docentesDemonstrativos.filter(docente => {
        const correspondeArea = !area || docente.area_atuacao === area;
        const textoPerfil = textoNormalizadoDocente([
            docente.nome,
            docente.disciplina,
            docente.graduacao,
            docente.especializacao,
            docente.formacao_complementar,
            docente.universidade,
            docente.area_atuacao
        ].join(' '));
        return correspondeArea && textoPerfil.includes(termo);
    });

    const haResultados = filtrados.length > 0;
    if (palcoCarrosselDocentes) palcoCarrosselDocentes.hidden = !haResultados;
    if (miniaturasDocentes) miniaturasDocentes.hidden = !haResultados;
    if (botaoDocenteAnterior) botaoDocenteAnterior.disabled = filtrados.length < 2;
    if (botaoDocenteProximo) botaoDocenteProximo.disabled = filtrados.length < 2;

    if (!haResultados) {
        estadoDocentes.textContent = 'Nenhum profissional encontrado com esses filtros.';
        return;
    }

    indiceDocenteAtivo = ((indiceDocenteAtivo % filtrados.length) + filtrados.length) % filtrados.length;
    const docenteAtivo = filtrados[indiceDocenteAtivo];
    estadoDocentes.textContent = `Perfil ${indiceDocenteAtivo + 1} de ${filtrados.length} profissionais encontrados (${docentesDemonstrativos.length} no catálogo).`;

    const cartao = document.createElement('article');
    cartao.className = 'cartao-docente cartao-docente--destaque';
    const foto = document.createElement('img');
    foto.className = 'foto-docente-destaque';
    foto.src = docenteAtivo.imagem;
    foto.alt = `Foto ilustrativa de ${docenteAtivo.nome}`;
    foto.loading = 'eager';

    const conteudo = document.createElement('div');
    conteudo.className = 'conteudo-cartao-docente';
    const cabecalho = document.createElement('div');
    cabecalho.className = 'cabecalho-cartao-docente';
    const identificacao = document.createElement('div');
    const nome = document.createElement('h3');
    nome.textContent = docenteAtivo.nome;
    const disciplina = document.createElement('p');
    disciplina.className = 'cartao-docente-cargo';
    disciplina.textContent = docenteAtivo.disciplina;
    identificacao.append(nome, disciplina);
    cabecalho.appendChild(identificacao);

    const areaDocente = document.createElement('span');
    areaDocente.className = 'etiqueta-atuacao-docente';
    areaDocente.textContent = docenteAtivo.area_atuacao;
    const graduacao = document.createElement('p');
    graduacao.textContent = docenteAtivo.graduacao;
    const especializacao = document.createElement('p');
    especializacao.textContent = `Especialização: ${docenteAtivo.especializacao}`;
    const formacaoComplementar = document.createElement('p');
    formacaoComplementar.textContent = `Formação complementar: ${docenteAtivo.formacao_complementar}`;
    const valores = document.createElement('p');
    valores.className = 'precos-docente';
    valores.textContent = `On-line: ${formatarMoedaDocente(docenteAtivo.valor_online)}/h · Presencial: ${formatarMoedaDocente(docenteAtivo.valor_presencial)}/h`;

    const botao = document.createElement('button');
    botao.className = 'btn btn-dourado';
    botao.type = 'button';
    botao.textContent = 'Ver perfil e solicitar aula';
    botao.addEventListener('click', () => abrirPerfilDocente(docenteAtivo));

    conteudo.append(cabecalho, areaDocente, graduacao, especializacao, formacaoComplementar, valores, botao);
    cartao.append(foto, conteudo);
    listaDocentes.appendChild(cartao);

    filtrados.forEach((docente, indice) => {
        const miniatura = document.createElement('button');
        miniatura.className = 'miniatura-docente';
        miniatura.type = 'button';
        miniatura.setAttribute('aria-pressed', String(indice === indiceDocenteAtivo));
        miniatura.setAttribute('aria-label', `Ver perfil de ${docente.nome}, ${docente.disciplina}`);
        const fotoMiniatura = document.createElement('img');
        fotoMiniatura.src = docente.imagem;
        fotoMiniatura.alt = '';
        fotoMiniatura.loading = 'lazy';
        const nomeMiniatura = document.createElement('span');
        nomeMiniatura.textContent = docente.nome;
        const disciplinaMiniatura = document.createElement('small');
        disciplinaMiniatura.textContent = docente.disciplina;
        miniatura.append(fotoMiniatura, nomeMiniatura, disciplinaMiniatura);
        miniatura.addEventListener('click', () => {
            indiceDocenteAtivo = indice;
            renderizarDocentes();
            miniaturasDocentes?.querySelectorAll('button')[indice]?.focus();
        });
        miniaturasDocentes?.appendChild(miniatura);
    });
}

function carregarDocentesDemonstrativos() {
    if (!listaDocentes || !estadoDocentes) return;
    if (Array.isArray(window.PROFESSORES_DEMONSTRATIVOS) && window.PROFESSORES_DEMONSTRATIVOS.length > 0) {
        docentesDemonstrativos = window.PROFESSORES_DEMONSTRATIVOS;
        renderizarDocentes();
    } else {
        estadoDocentes.textContent = 'Catálogo de professores indisponível no momento.';
    }
}

function atualizarFiltroDocentes() {
    indiceDocenteAtivo = 0;
    if (miniaturasDocentes) miniaturasDocentes.scrollLeft = 0;
    renderizarDocentes();
}

function rolarParaMiniaturaAtiva() {
    miniaturasDocentes?.querySelectorAll('button')[indiceDocenteAtivo]?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'smooth'
    });
}

filtroAreaDocentes?.addEventListener('change', atualizarFiltroDocentes);
buscaDocentes?.addEventListener('input', atualizarFiltroDocentes);
carregarDocentesDemonstrativos();

botaoDocenteAnterior?.addEventListener('click', () => {
    indiceDocenteAtivo -= 1;
    renderizarDocentes();
    rolarParaMiniaturaAtiva();
});

botaoDocenteProximo?.addEventListener('click', () => {
    indiceDocenteAtivo += 1;
    renderizarDocentes();
    rolarParaMiniaturaAtiva();
});

modalidadeContratacaoDocente?.addEventListener('change', () => {
    const docente = docentesDemonstrativos.find(item =>
        item.id === document.getElementById('idDocenteContratacao')?.value
    );
    if (docente) atualizarValorSelecionadoDocente(docente);
});

periodoContratacaoDocente?.addEventListener('change', () => {
    const docente = docentesDemonstrativos.find(item =>
        item.id === document.getElementById('idDocenteContratacao')?.value
    );
    if (docente) atualizarValorSelecionadoDocente(docente);
});

document.getElementById('botaoFecharJanelaContratarDocente')?.addEventListener('click', () => {
    if (typeof janelaContratarDocente?.close === 'function') {
        janelaContratarDocente.close();
    } else {
        janelaContratarDocente?.removeAttribute('open');
    }
});

janelaContratarDocente?.addEventListener('click', evento => {
    if (evento.target === janelaContratarDocente && typeof janelaContratarDocente.close === 'function') {
        janelaContratarDocente.close();
    }
});

formContratarDocente?.addEventListener('submit', async evento => {
    evento.preventDefault();
    if (!formContratarDocente.reportValidity() || !resultadoContratacaoDocente) return;
    await enviarFormularioEmail(
        formContratarDocente,
        'contrato-docente',
        resultadoContratacaoDocente
    );
});

const janelaAssinatura = document.getElementById('janelaAssinatura');
const formAssinaturaTeste = document.getElementById('formAssinaturaTeste');
const botaoFecharJanelaAssinatura = document.getElementById('botaoFecharJanelaAssinatura');
const resultadoAssinaturaTeste = document.getElementById('resultadoAssinaturaTeste');

formAssinaturaTeste?.addEventListener('submit', evento => {
    evento.preventDefault();
    if (!formAssinaturaTeste.reportValidity()) return;

    const dados = new FormData(formAssinaturaTeste);
    const email = dados.get('email');
    const metodo = dados.get('metodoPagamento');
    if (typeof email !== 'string' || typeof metodo !== 'string' || !resultadoAssinaturaTeste) {
        return;
    }

    resultadoAssinaturaTeste.textContent = `Teste concluído para ${email} usando ${metodo}. Nenhuma cobrança foi realizada.`;
});

botaoFecharJanelaAssinatura?.addEventListener('click', () => {
    if (typeof janelaAssinatura?.close === 'function') {
        janelaAssinatura.close();
    } else {
        janelaAssinatura?.removeAttribute('open');
    }
});

janelaAssinatura?.addEventListener('click', evento => {
    if (evento.target === janelaAssinatura && typeof janelaAssinatura.close === 'function') {
        janelaAssinatura.close();
    }
});

const cartoesDepoimento = [...document.querySelectorAll('[data-depoimento]')];
const indicadorDepoimento = document.getElementById('indicadorDepoimento');
let indiceDepoimentoAtual = 0;

function mostrarDepoimento(indice) {
    if (cartoesDepoimento.length === 0) return;
    indiceDepoimentoAtual = (indice + cartoesDepoimento.length) % cartoesDepoimento.length;
    cartoesDepoimento.forEach((cartao, posicao) => {
        cartao.hidden = posicao !== indiceDepoimentoAtual;
    });
    if (indicadorDepoimento) {
        indicadorDepoimento.textContent = `${indiceDepoimentoAtual + 1} de ${cartoesDepoimento.length}`;
    }
}

document.getElementById('botaoDepoimentoAnterior')?.addEventListener('click', () => {
    mostrarDepoimento(indiceDepoimentoAtual - 1);
});
document.getElementById('botaoProximoDepoimento')?.addEventListener('click', () => {
    mostrarDepoimento(indiceDepoimentoAtual + 1);
});

const instituicoesDemonstrativas = [...document.querySelectorAll('.instituicao-demonstrativa')];
const secaoInstituicoes = document.querySelector('.escolas-parceiras');
const indicadorInstituicoes = document.getElementById('indicadorInstituicoes');
const botaoInstituicaoAnterior = document.getElementById('botaoInstituicaoAnterior');
const botaoInstituicaoProxima = document.getElementById('botaoInstituicaoProxima');
const botaoPausarInstituicoes = document.getElementById('botaoPausarInstituicoes');
let inicioInstituicoes = 0;
let temporizadorInstituicoes = null;
let rotacaoPausada = Boolean(movimentoReduzido);

function instituicoesPorPagina() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 900) return 3;
    return 4;
}

function atualizarCarrosselInstituicoes() {
    if (!instituicoesDemonstrativas.length) return;

    const quantidadePorPagina = instituicoesPorPagina();
    const totalPaginas = Math.ceil(instituicoesDemonstrativas.length / quantidadePorPagina);
    const paginaAtual = Math.min(Math.floor(inicioInstituicoes / quantidadePorPagina), totalPaginas - 1);
    inicioInstituicoes = paginaAtual * quantidadePorPagina;
    const fim = Math.min(inicioInstituicoes + quantidadePorPagina, instituicoesDemonstrativas.length);

    instituicoesDemonstrativas.forEach((instituicao, indice) => {
        instituicao.hidden = indice < inicioInstituicoes || indice >= fim;
    });

    if (indicadorInstituicoes) {
        indicadorInstituicoes.textContent = `${inicioInstituicoes + 1}-${fim} de ${instituicoesDemonstrativas.length}`;
    }
}

function moverCarrosselInstituicoes(direcao) {
    const quantidadePorPagina = instituicoesPorPagina();
    const totalPaginas = Math.ceil(instituicoesDemonstrativas.length / quantidadePorPagina);
    if (totalPaginas <= 1) return;

    const paginaAtual = Math.floor(inicioInstituicoes / quantidadePorPagina);
    const proximaPagina = (paginaAtual + direcao + totalPaginas) % totalPaginas;
    inicioInstituicoes = proximaPagina * quantidadePorPagina;
    atualizarCarrosselInstituicoes();
}

function atualizarBotaoRotacaoInstituicoes() {
    if (!botaoPausarInstituicoes) return;
    botaoPausarInstituicoes.textContent = rotacaoPausada ? 'Retomar' : 'Pausar';
    botaoPausarInstituicoes.setAttribute('aria-pressed', String(rotacaoPausada));
    botaoPausarInstituicoes.setAttribute(
        'aria-label',
        rotacaoPausada ? 'Retomar avanço automático das instituições' : 'Pausar avanço automático das instituições'
    );
}

function sincronizarRotacaoInstituicoes() {
    if (rotacaoPausada || document.hidden || secaoInstituicoes?.matches(':hover')) {
        if (temporizadorInstituicoes !== null) {
            window.clearInterval(temporizadorInstituicoes);
            temporizadorInstituicoes = null;
        }
        return;
    }

    if (temporizadorInstituicoes === null && instituicoesDemonstrativas.length > instituicoesPorPagina()) {
        temporizadorInstituicoes = window.setInterval(() => moverCarrosselInstituicoes(1), 4000);
    }
}

if (instituicoesDemonstrativas.length) {
    atualizarCarrosselInstituicoes();
    atualizarBotaoRotacaoInstituicoes();
    sincronizarRotacaoInstituicoes();

    botaoInstituicaoAnterior?.addEventListener('click', () => {
        moverCarrosselInstituicoes(-1);
        sincronizarRotacaoInstituicoes();
    });
    botaoInstituicaoProxima?.addEventListener('click', () => {
        moverCarrosselInstituicoes(1);
        sincronizarRotacaoInstituicoes();
    });
    botaoPausarInstituicoes?.addEventListener('click', () => {
        rotacaoPausada = !rotacaoPausada;
        atualizarBotaoRotacaoInstituicoes();
        sincronizarRotacaoInstituicoes();
    });
    secaoInstituicoes?.addEventListener('mouseenter', sincronizarRotacaoInstituicoes);
    secaoInstituicoes?.addEventListener('mouseleave', sincronizarRotacaoInstituicoes);
    document.addEventListener('visibilitychange', sincronizarRotacaoInstituicoes);
    window.addEventListener('resize', atualizarCarrosselInstituicoes);
}

// ── BOTÃO "VOLTAR AO TOPO" ────────────────────────────────────────────
const btnVoltarAoTopo = document.createElement('button');
btnVoltarAoTopo.innerHTML = '↑';
btnVoltarAoTopo.className = 'btn-voltar-ao-topo';
btnVoltarAoTopo.setAttribute('aria-label', 'Voltar ao topo');
document.body.appendChild(btnVoltarAoTopo);

btnVoltarAoTopo.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
);

window.addEventListener('scroll', () => {
    btnVoltarAoTopo.style.display = window.scrollY > 300 ? 'block' : 'none';
});


// ── INICIALIZAÇÃO ─────────────────────────────────────────────────────
verificarAutenticacao();
atualizarLinhaDoTempo(seletorEra ? seletorEra.value : 'antiga');
