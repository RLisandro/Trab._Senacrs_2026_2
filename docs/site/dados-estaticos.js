// Horizonte Educacional — dados estáticos para execução 100% no navegador (GitHub Pages)
// 30 perfis docentes demonstrativos (15 professoras e 15 professores) + roteiros de materiais

(function (global) {
    function montarPrecos(valorOnline, valorPresencial) {
        return {
            hora: { rotulo: 'Por hora (1h)', horas: 1, online: valorOnline, presencial: valorPresencial },
            dia: { rotulo: 'Por dia (4h)', horas: 4, online: valorOnline * 4, presencial: valorPresencial * 4 },
            semana: { rotulo: 'Por semana (20h)', horas: 20, online: valorOnline * 20, presencial: valorPresencial * 20 },
            mes: { rotulo: 'Por mês (80h)', horas: 80, online: valorOnline * 80, presencial: valorPresencial * 80 },
            ano: { rotulo: 'Por ano (960h)', horas: 960, online: valorOnline * 960, presencial: valorPresencial * 960 }
        };
    }

    const professoresBase = [
        // 15 Professoras (imagens femininas correspondentes ao gênero)
        ['prof-01', 'Profa. Ana Beatriz Nogueira', 'História', 'Licenciatura em História', 'História do Brasil Contemporâneo', 'Análise de fontes iconográficas e documentais', 'Universidade Fictícia Vale do Saber', 'Ensino Fundamental II', 'img_prof/profa-01.jpg', 55, 80],
        ['prof-02', 'Profa. Camila Ferreira Lima', 'Filosofia', 'Licenciatura em Filosofia', 'Ética e Filosofia Política', 'Mediação de debates filosóficos no Ensino Médio', 'Centro Universitário Fictício Horizonte', 'Ensino Médio', 'img_prof/profa-02.jpg', 65, 95],
        ['prof-03', 'Profa. Juliana Rocha Mendes', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Sociologia Urbana e Movimentos Sociais', 'Oficinas de leitura crítica e cidadania', 'Faculdade Fictícia Ponte Nova', 'Educação de Jovens e Adultos (EJA)', 'img_prof/profa-03.jpg', 50, 75],
        ['prof-04', 'Profa. Mariana Oliveira Costa', 'Geografia Humana', 'Licenciatura em Geografia', 'Urbanização e Planejamento Territorial', 'Cartografia temática e leitura de mapas', 'Universidade Fictícia Serra Azul', 'Aulas particulares — Ensino Médio', 'img_prof/profa-04.jpg', 70, 100],
        ['prof-05', 'Profa. Helena Martins Duarte', 'História', 'Licenciatura em História', 'História Antiga e Medieval', 'Metodologias ativas e linha do tempo', 'Faculdade Fictícia Campo Largo', 'Aulas particulares — Ensino Fundamental II', 'img_prof/profa-05.jpg', 60, 85],
        ['prof-06', 'Profa. Conceição Aparecida Silva', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Educação de Jovens e Adultos e Trabalho', 'Alfabetização midiática e leitura social', 'Instituto Superior Fictício Aurora', 'Educação de Jovens e Adultos (EJA)', 'img_prof/profa-06.jpg', 55, 80],
        ['prof-07', 'Profa. Larissa Santos Almeida', 'Filosofia', 'Licenciatura em Filosofia', 'Lógica, Argumentação e Redação', 'Preparação argumentativa para vestibulares', 'Universidade Fictícia Atlântico Sul', 'Aulas particulares — Ensino Médio', 'img_prof/profa-07.jpg', 75, 110],
        ['prof-08', 'Profa. Renata Vieira Cardoso', 'História', 'Licenciatura em História', 'Didática e Ensino de História', 'Acompanhamento escolar personalizado', 'Centro Universitário Fictício Veredas', 'Ensino Fundamental II', 'img_prof/profa-08.jpg', 58, 82],
        ['prof-09', 'Profa. Margarida Sousa Tavares', 'Geografia Humana', 'Licenciatura em Geografia', 'Geopolítica e Relações Internacionais', 'Atualidades e análise espacial', 'Universidade Fictícia Planalto Central', 'Ensino Médio', 'img_prof/profa-09.jpg', 68, 95],
        ['prof-10', 'Profa. Sofia Carvalho Ribeiro', 'Filosofia', 'Licenciatura em Filosofia', 'Filosofia Antiga e Teoria do Conhecimento', 'Leitura guiada de textos clássicos', 'Faculdade Fictícia Caminhos do Sul', 'Aulas particulares — EJA', 'img_prof/avatar-professora-01.png', 52, 78],
        ['prof-11', 'Profa. Dandara Gomes Pereira', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Cultura, Identidade e Desigualdades', 'Seminários interdisciplinares de Humanas', 'Universidade Fictícia Rio Claro', 'Ensino Médio', 'img_prof/avatar-professora-02.png', 62, 90],
        ['prof-12', 'Profa. Patrícia Azevedo Lopes', 'Geografia Humana', 'Licenciatura em Geografia', 'Demografia e Fluxos Migratórios', 'Interpretação de gráficos e indicadores', 'Instituto Fictício Estação do Saber', 'Aulas particulares — Ensino Fundamental II', 'imagem/depoimentos/depoimento-02.jpg', 56, 82],
        ['prof-13', 'Profa. Beatriz Nunes Teixeira', 'História', 'Licenciatura em História', 'História Moderna e Iluminismo', 'Resumos estruturados e simulados comentados', 'Centro Universitário Fictício Nova Era', 'Aulas particulares — Ensino Médio', 'imagem/depoimentos/depoimento-04.jpg', 64, 92],
        ['prof-14', 'Profa. Luísa Moraes Fonseca', 'Filosofia', 'Licenciatura em Filosofia', 'Filosofia Contemporânea e Tecnologia', 'Debates éticos sobre sociedade digital', 'Universidade Fictícia Litoral Norte', 'Ensino Médio', 'imagem/depoimentos/depoimento-06.jpg', 66, 94],
        ['prof-15', 'Profa. Aline Barbosa Castro', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Cidadania e Políticas Públicas', 'Apoio pedagógico para EJA e ENEM', 'Faculdade Fictícia Raízes Brasileiras', 'Aulas particulares — EJA', 'imagem/depoimentos/depoimento-07.jpg', 54, 78],

        // 15 Professores (imagens masculinas correspondentes ao gênero)
        ['prof-16', 'Prof. Ricardo Mendes Cavalcanti', 'História', 'Licenciatura em História', 'História da América e República Brasileira', 'Revisão intensiva com mapas mentais', 'Universidade Fictícia Vale do Saber', 'Ensino Médio', 'img_prof/prof-01.jpg', 72, 105],
        ['prof-17', 'Prof. Lucas Takahashi Sato', 'Geografia Humana', 'Licenciatura em Geografia', 'Geopolítica Mundial e Globalização', 'Análise cartográfica e atualidades', 'Centro Universitário Fictício Horizonte', 'Aulas particulares — Ensino Médio', 'img_prof/prof-02.jpg', 70, 100],
        ['prof-18', 'Prof. Eduardo Henrique Cunha', 'Filosofia', 'Licenciatura em Filosofia', 'Ética Aplicada e Filosofia Moral', 'Oficinas de pensamento crítico', 'Universidade Fictícia Serra Azul', 'Ensino Médio', 'img_prof/prof-03.jpg', 65, 92],
        ['prof-19', 'Prof. André Luiz Nascimento', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Teoria Sociológica Clássica', 'Aulas expositivas com estudos de caso', 'Faculdade Fictícia Ponte Nova', 'Aulas particulares — EJA', 'img_prof/prof-04.jpg', 58, 84],
        ['prof-20', 'Prof. Gustavo Moreira Franco', 'História', 'Licenciatura em História', 'Revolução Industrial e Mundo Contemporâneo', 'Resolução comentada de questões', 'Universidade Fictícia Atlântico Sul', 'Aulas particulares — Ensino Fundamental II', 'img_prof/prof-05.jpg', 60, 88],
        ['prof-21', 'Prof. Mateus Rodrigues Santana', 'Geografia Humana', 'Licenciatura em Geografia', 'Desenvolvimento e Desigualdades Regionais', 'Leitura crítica de dados socioeconômicos', 'Instituto Superior Fictício Aurora', 'Educação de Jovens e Adultos (EJA)', 'img_prof/prof-06.jpg', 55, 80],
        ['prof-22', 'Prof. Arthur Guimarães Pires', 'Filosofia', 'Licenciatura em Filosofia', 'História da Filosofia Medieval e Moderna', 'Tutoria individual de leitura filosófica', 'Universidade Fictícia Planalto Central', 'Aulas particulares — Ensino Médio', 'img_prof/prof-07.jpg', 74, 108],
        ['prof-23', 'Prof. Sérgio Augusto Monteiro', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Sociologia da Educação e Cultura', 'Projetos interdisciplinares para escolas', 'Faculdade Fictícia Campo Largo', 'Ensino Fundamental II', 'img_prof/prof-08.jpg', 62, 90],
        ['prof-24', 'Prof. Rubens Valente Azevedo', 'História', 'Licenciatura em História', 'História Geral e Fontes Primárias', 'Didática lúdica para Fundamental II', 'Centro Universitário Fictício Veredas', 'Ensino Fundamental II', 'img_prof/prof-09.jpg', 60, 86],
        ['prof-25', 'Prof. Daniel Almeida Prado', 'Geografia Humana', 'Licenciatura em Geografia', 'Geografia da População e Migrações', 'Simulados e acompanhamento semanal', 'Universidade Fictícia Rio Claro', 'Aulas particulares — Ensino Médio', 'img_prof/avatar-professor-01.png', 58, 85],
        ['prof-26', 'Prof. Thiago Batista Correia', 'Sociologia', 'Ciências Sociais (Licenciatura)', 'Movimentos Sociais no Brasil', 'Preparação para ciências humanas no ENEM', 'Faculdade Fictícia Caminhos do Sul', 'Ensino Médio', 'img_prof/avatar-professor-02.png', 56, 82],
        ['prof-27', 'Prof. Antônio Carlos Viana', 'Filosofia', 'Licenciatura em Filosofia', 'Filosofia Política e Contratualismo', 'Orientação para redação dissertativa', 'Instituto Fictício Estação do Saber', 'Educação de Jovens e Adultos (EJA)', 'img_prof/avatar-professor-03.png', 64, 92],
        ['prof-28', 'Prof. João Pedro Macedo', 'História', 'Licenciatura em História', 'História Contemporânea e Guerra Fria', 'Aulas dinâmicas com documentos históricos', 'Universidade Fictícia Litoral Norte', 'Aulas particulares — Ensino Fundamental II', 'img_prof/avatar-professor-04.png', 55, 80],
        ['prof-29', 'Prof. Rafael Queiroz Borges', 'Geografia Humana', 'Licenciatura em Geografia', 'Espaço Urbano e Segregação Socioespacial', 'Estudos de caso de cidades brasileiras', 'Centro Universitário Fictício Nova Era', 'Ensino Médio', 'imagem/depoimentos/depoimento-01.jpg', 63, 90],
        ['prof-30', 'Prof. Bruno Farias Peixoto', 'Filosofia', 'Licenciatura em Filosofia', 'Filosofia da Ciência e Epistemologia', 'Apoio personalizado para EJA e vestibulares', 'Faculdade Fictícia Raízes Brasileiras', 'Aulas particulares — EJA', 'imagem/depoimentos/depoimento-03.jpg', 58, 84]
    ];

    global.PROFESSORES_DEMONSTRATIVOS = professoresBase.map((item, idx) => {
        const [
            id, nome, disciplina, graduacao, especializacao,
            formacaoComplementar, universidade, areaAtuacao, imagem,
            valorOnline, valorPresencial
        ] = item;

        const slug = nome
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/profa?\.\s*/g, '')
            .replace(/[^a-z0-9]+/g, '.')
            .replace(/^\.+|\.+$/g, '');

        const ddd = 11 + (idx % 9) * 10;
        const numero = 98000 + idx * 137;

        return {
            id,
            nome,
            disciplina,
            graduacao,
            especializacao,
            formacao_complementar: formacaoComplementar,
            universidade,
            area_atuacao: areaAtuacao,
            imagem,
            telefone: `(${ddd}) 3${String(210 + idx).padStart(3, '0')}-${String(4100 + idx * 17).padStart(4, '0')}`,
            email: `${slug}@horizontedemo.edu.br`,
            whatsapp: `(${ddd}) 9${numero}-${String(1000 + idx * 29).slice(0, 4)}`,
            pix: `pix-demo-${id}@horizontedemo.edu.br`,
            valor_online: valorOnline,
            valor_presencial: valorPresencial,
            precos: montarPrecos(valorOnline, valorPresencial)
        };
    });

    global.MATERIAIS_ESTATICOS = {
        'roteiro-fontes': {
            titulo: 'Roteiro de Análise de Fontes Históricas',
            disciplina: 'História',
            subtitulo: 'Amostra gratuita · Ensino Fundamental II, Médio e EJA',
            secoes: [
                {
                    titulo: '1. Identificação da fonte',
                    texto: 'Antes de interpretar o documento, observe quem o produziu, em qual data e em qual lugar. Pergunte: trata-se de um texto oficial, carta pessoal, fotografia, charge, pintura ou relato oral?'
                },
                {
                    titulo: '2. Contexto histórico e intencionalidade',
                    texto: 'Toda fonte responde a disputas e valores de sua época. Identifique o público-alvo original e o objetivo do autor ao registrar aquela mensagem.'
                },
                {
                    titulo: '3. Cruzamento com outras evidências',
                    texto: 'Nenhuma fonte explica o passado sozinha. Compare diferentes perspectivas (documentos oficiais, imprensa e memórias comunitárias) para construir uma leitura crítica.'
                }
            ]
        },
        'brasil-republica': {
            titulo: 'Brasil República: Conceitos e Processos',
            disciplina: 'História',
            subtitulo: 'Amostra demonstrativa com gabarito comentado',
            secoes: [
                {
                    titulo: 'Síntese conceitual',
                    texto: 'Da Proclamação da República (1889) à Constituição de 1988, o período republicano brasileiro alternou momentos de restrição de direitos e avanços democráticos: Primeira República, Era Vargas, Experiência Democrática (1945–1964), Ditadura Civil-Militar e Redemocratização.'
                },
                {
                    titulo: 'Questão modelo',
                    texto: 'Enunciado: Explique como o voto aberto e o coronelismo limitavam a participação política durante a Primeira República. Gabarito comentado: A ausência do voto secreto permitia o controle eleitoral por chefes políticos locais ("voto de cabresto"), favorecendo fraudes e a política dos governadores.'
                }
            ]
        },
        'iluminismo': {
            titulo: 'Iluminismo e Filosofia Política',
            disciplina: 'Filosofia',
            subtitulo: 'Amostra demonstrativa com questões comentadas',
            secoes: [
                {
                    titulo: 'Ideias centrais do Iluminismo',
                    texto: 'Pensadores do século XVIII defenderam o uso autônomo da razão, a separação entre os poderes (Montesquieu), a soberania popular (Rousseau), a proteção dos direitos naturais (Locke) e a liberdade de expressão e tolerância (Voltaire).'
                },
                {
                    titulo: 'Questão modelo',
                    texto: 'Enunciado: Por que a divisão dos poderes proposta por Montesquieu busca evitar o abuso de autoridade? Gabarito comentado: Ao separar Legislativo, Executivo e Judiciário em instâncias distintas, um poder limita e fiscaliza o outro, impedindo a concentração absolutista.'
                }
            ]
        }
    };
})(window);
