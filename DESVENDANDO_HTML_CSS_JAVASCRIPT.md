# 📚 Desvendando o HTML, CSS e JavaScript — Guia Didático

> **Projeto:** Educação é Mais — Portal Educacional  
> **Público:** Estudantes e professores de desenvolvimento web  
> **Objetivo:** Explicar cada tag, ID, classe, seletor CSS e função JavaScript de forma didática, com referências exatas de linhas nos arquivos do projeto.

---

## 📁 Estrutura dos Arquivos Analisados

| Arquivo | Descrição | Linhas |
|---------|-----------|--------|
| `index_alunos.html` | Página principal da área do aluno | 496 |
| `index_professor.html` | Página principal da área do professor | 760 |
| `login_aluno.html` | Tela de login do aluno | ~200 |
| `login_professor.html` | Tela de login do professor | ~200 |
| `registro.html` | Tela de cadastro (aluno/professor) | ~200 |
| `styles.css` | Folha de estilos principal (customizada) | 1.782 |
| `script.js` | Lógica compartilhada das páginas iniciais | 897 |
| `auth.js` | Lógica de autenticação (login/registro) | ~300 |
| `app.py` | Backend Flask (rotas, banco, segurança) | 859 |
| `vlibras-init.js` | Inicialização do widget VLibras (acessibilidade) | 59 |

---

## 🌐 PARTE 1 — HTML: Tags, IDs, Classes e Atributos

### 1.1 Estrutura Básica do Documento

#### `index_alunos.html` (linhas 1–18)

| Linha | Código | Explicação Didática |
|-------|--------|---------------------|
| 1 | `<!DOCTYPE html>` | Declara que este é um documento **HTML5**. Obrigatório na primeira linha. |
| 2 | `<html lang="pt-BR">` | Elemento raiz. `lang="pt-BR"` informa aos leitores de tela e buscadores que o conteúdo está em **português do Brasil**. |
| 4–17 | `<head>...</head>` | Cabeçalho do documento: metadados, títulos, imports de CSS/fonts, **não aparece na tela**. |
| 5 | `<meta charset="UTF-8">` | Define codificação de caracteres (**UTF-8** = acentos, emojis, símbolos). |
| 6 | `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | **Responsividade**: diz ao navegador mobile para não zoomar a página; 1px CSS = 1px device. |
| 7–11 | `<meta name="description/keywords/author/robots/theme-color">` | **SEO e metadados**: descrição para Google, palavras-chave, autor, indexação, cor da aba no mobile. |
| 13 | `<title>Educação é Mais - Área do Aluno</title>` | Título da aba do navegador e favoritos. |
| 14 | `<link href="bootstrap.min.css" rel="stylesheet" ...>` | Importa **Bootstrap 5.3.3** via CDN (jsDelivr). `integrity` + `crossorigin` = segurança (SRI). |
| 15 | `<link rel="stylesheet" href="bootstrap-icons.min.css">` | Importa **Bootstrap Icons** (ícones como `<i class="bi bi-house">`). |
| 16 | `<link href="fonts.googleapis.com...Inter,Playfair Display" rel="stylesheet">` | Importa fontes Google: **Inter** (corpo) e **Playfair Display** (títulos serifados). |
| 17 | `<link rel="stylesheet" href="styles.css">` | Importa o **CSS customizado do projeto** (sobrescreve/estende o Bootstrap). |

---

### 1.2 Body e Acessibilidade

#### `index_alunos.html` (linhas 20–28)

| Linha | Código | Explicação |
|-------|--------|------------|
| 20 | `<body data-perfil="aluno">` | Corpo da página. `data-perfil="aluno"` é um **atributo de dados customizado** usado pelo `script.js` (linha 41) para saber qual API chamar e para onde redirecionar. |
| 21 | `<a class="skip-link" href="#conteudoPrincipal">Pular para o conteúdo principal</a>` | **Link de salto** (skip link) — acessibilidade: permite usuário de teclado pular menu e ir direto ao conteúdo. CSS (linhas 101–115) esconde visualmente e mostra só no `:focus`. |

---

### 1.3 Cabeçalho (Header) — Navegação Principal

#### `index_alunos.html` (linhas 33–89)

| Linha | Código | Explicação |
|-------|--------|------------|
| 33 | `<header>...</header>` | Tag semântica HTML5: **cabeçalho da página** (logo + navegação + ações). `position: sticky; top: 0` no CSS (linha 138) fixa no topo ao rolar. |
| 34 | `<div id="cabecalho">` | **ID único** `#cabecalho` — container flex do header (logo + nav + ações). Usado no CSS para `max-width: 1300px; margin: 0 auto`. |
| 36–40 | `<div id="logo">` | **ID** `#logo` — `flex-shrink: 0` (não encolhe). Contém link com `aria-label` para leitores de tela. |
| 43 | `<nav id="barraNavegacao" class="barra-navegacao" aria-label="Navegação principal">` | Tag semântica `<nav>` = navegação. **ID** `#barraNavegacao` (JS: linha 130) + **classe** `.barra-navegacao` (CSS: linha 166). `aria-label` descreve o propósito. |
| 44–52 | `<ul class="menu-links"> <li><a href="#inicio"><i class="bi bi-house-door-fill"></i> Início</a></li> ...` | Lista de links do menu. **Classe** `.menu-links` (CSS: linha 169) faz `display: flex; gap: 0.25rem`. Ícones via **Bootstrap Icons** (`bi bi-*`). `href="#inicio"` = âncora interna (scroll suave via JS linha 220). |
| 56–82 | `<div class="acoes-cabecalho">` | Container à direita: **busca**, **nome do usuário**, **botão sair**, **hambúrguer mobile**. |
| 59–72 | `<div class="caixa-busca"> <input id="campoBusca" ...> <div id="resultadosBusca" class="lista-resultados-busca">` | **Busca com autocomplete**. `id="campoBusca"` (JS: linha 418) + `aria-controls="resultadosBusca"` (acessibilidade). Painel de resultados `#resultadosBusca` (JS: linha 419) é populado dinamicamente. |
| 76 | `<span id="nomeUsuario" class="nome-usuario" aria-live="polite"></span>` | **ID** `#nomeUsuario` (JS: linha 37) — preenchido via `fetch('/api/usuario-atual')`. `aria-live="polite"` avisa leitores de tela quando o nome aparece. |
| 79 | `<button id="botaoSair" class="btn-sair">` | **ID** `#botaoSair` (JS: linha 38) — `fetch('/logout', {method:'POST'})`. Classe `.btn-sair` estiliza (CSS: linha 333). |
| 85–87 | `<button class="botao-menu-celular" aria-label="Abrir menu" aria-expanded="false" aria-controls="barraNavegacao">` | **Hambúrguer mobile**. **Classe** `.botao-menu-celular` (CSS: linha 380). Atributos ARIA para acessibilidade. JS (linha 129) alterna `.ativa` na nav e `.aberto` no botão. |

---

### 1.4 Seção Hero (Banner Principal)

#### `index_alunos.html` (linhas 97–116)

| Linha | Código | Explicação |
|-------|--------|------------|
| 97 | `<section id="inicio" class="secao-banner">` | **Section** semântica = seção de conteúdo. **ID** `#inicio` = alvo do link "Começar Agora" e do menu. **Classe** `.secao-banner` (CSS: linha 404) faz gradiente, `min-height: 520px`, `flex` centralizado. |
| 99–115 | `<div class="conteudo-banner">` | Container do conteúdo textual. Animação `surgirDeBaixo` (CSS: linha 437). |
| 100–102 | `<span class="etiqueta-banner"><i class="bi bi-mortarboard-fill"></i> Educação é Mais</span>` | **Classe** `.etiqueta-banner` (CSS: linha 443) = pílula decorativa acima do título. |
| 103 | `<h1>Explore o Mundo <span class="destaque">Educacional</span></h1>` | **H1** = título principal da página (SEO). `.destaque` (CSS: linha 467) colore "Educacional" de laranja. |
| 105–109 | `<a href="#categorias" class="btn botao-banner-principal"><i class="bi bi-arrow-up-circle"></i> Começar Agora</a>` | Botão com **classes Bootstrap** `.btn` + custom `.botao-banner-principal` (CSS: linha 490). `href="#categorias"` scroll suave. |
| 110–114 | `<div class="estatisticas-banner"> <div class="estatistica"><strong>4</strong><span>Áreas de estudo</span></div> ...` | Estatísticas visuais. `.estatisticas-banner` (CSS: linha 510) = flex com divisores. |

---

### 1.5 Seção Categorias (Cartões das Disciplinas)

#### `index_alunos.html` (linhas 119–204)

| Linha | Código | Explicação |
|-------|--------|------------|
| 119 | `<section id="categorias" class="secao-categorias">` | **ID** `#categorias` (alvo do botão "Começar Agora"). **Classe** `.secao-categorias` (CSS: linha 564) = fundo claro, padding 5rem. |
| 120–124 | `<div class="cabecalho-secao"> <span class="etiqueta-secao">Estude com a gente</span> <h2>Áreas de Estudo</h2> <p class="descricao-secao">...</p>` | Cabeçalho reutilizável. `.cabecalho-secao` (CSS: linha 528) centraliza. `.etiqueta-secao` (linha 534) = pílula laranja. |
| 126 | `<div class="grade-cartoes">` | **Grid CSS** (linha 572): `grid-template-columns: repeat(2, 1fr)` → 2 colunas desktop. |
| 129 | `<article class="cartao card shadow-sm" id="historia">` | **Article** = conteúdo independente. **Classes**: `.cartao` (custom, CSS: linha 580) + `.card .shadow-sm` (Bootstrap). **ID** `#historia` = alvo de scroll da busca. |
| 130 | `<div class="cartao-imagem" data-carrossel-materia="historia" role="group" aria-label="Imagens de História">` | **Classe** `.cartao-imagem` (CSS: linha 598). **Atributo `data-carrossel-materia="historia"`** → JS (linha 196) lê esse valor para saber qual array de imagens usar. |
| 131 | `<img src="/imagem/historia.jpg" alt="...">` | Imagem do cartão. `alt` = acessibilidade. |
| 132 | `<div class="cartao-icone"><i class="bi bi-bank"></i></div>` | Ícone circular no canto (CSS: linha 618). |
| 134–144 | `<div class="cartao-corpo"> <h3>História</h3> <p>...</p> <ul> <li><button class="link-topico" data-reading="historia-antiga"><i class="bi bi-chevron-right"></i> História Antiga</button></li> ...` | **Classe** `.cartao-corpo` (CSS: linha 632). Botões `.link-topico` (CSS: linha 677) têm `data-reading` → JS (linha 386) abre leitura ampliada. |
| 143 | `<a href="#historia" class="cartao-btn">Explorar <i class="bi bi-arrow-right"></i></a>` | Botão inferior. `.cartao-btn` (CSS: linha 660). |

> **Repete-se para Filosofia (`#filosofia`), Sociologia (`#sociologia`), Geografia (`#geografia`)** — mesmo padrão, apenas mudam IDs, imagens, ícones e `data-reading`.

---

### 1.6 Seção "Contrate Professores" (Carrossel de Docentes)

#### `index_alunos.html` (linhas 207–250)

| Linha | Código | Explicação |
|-------|--------|------------|
| 207 | `<section id="contratar-professores" class="secao-docentes">` | Seção com carrossel de 30 perfis fictícios. |
| 218–235 | `<div class="filtros-docentes"> <select id="filtroAreaDocentes" class="form-select"> <input id="buscaDocentes" class="form-control" type="search">` | **Filtros Bootstrap**: `.form-select` + `.form-control`. IDs usados no `script.js` (linhas 861, 862). |
| 237 | `<p id="estadoDocentes" class="estado-docentes" role="status" aria-live="polite">` | Feedback de carregamento. `aria-live` avisa leitores de tela. |
| 238–249 | `<div id="carrosselDocentes" class="carrossel-docentes"> <div id="palcoCarrosselDocentes" class="palco-carrossel-docentes" hidden> <button id="botaoDocenteAnterior" class="btn btn-secundario controle-carrossel-docente ..."> <div id="listaDocentes" class="perfil-docente-atual" aria-live="polite"></div> <button id="botaoDocenteProximo" ...> <div id="miniaturasDocentes" class="miniaturas-docentes" role="group" hidden></div>` | **Estrutura do carrossel**: palco central (`#listaDocentes`) + botões anterior/próximo + miniaturas (thumbnails). `hidden` = oculto até carregar dados. Classes CSS em `styles.css` linhas 1086–1151. |

---

### 1.7 Seção Leitura Ampliada (Formato A4)

#### `index_alunos.html` (linhas 253–274)

| Linha | Código | Explicação |
|-------|--------|------------|
| 253 | `<section id="leitura" class="secao-leitura">` | Seção onde o texto completo aparece. |
| 254–258 | `<div class="cabecalho-secao"> <span class="etiqueta-secao">Leitura ampliada</span> <h2 id="tituloDaLeitura">Escolha um tema...</h2> <p class="descricao-secao">...</p>` | Título dinâmico `#tituloDaLeitura` (JS: linha 348). |
| 261 | `<article class="pagina-leitura" id="paginaLeitura" aria-live="polite"> <p class="texto-inicial-leitura">O texto selecionado aparecerá aqui.</p>` | **Article** = conteúdo principal. `#paginaLeitura` (JS: linha 349) recebe HTML via `innerHTML`. `aria-live` avisa mudança. |
| 266–273 | `<div class="acoes-leitura"> <button class="btn" id="botaoBaixar" disabled><i class="bi bi-download"></i> Baixar</button> <button class="btn" id="botaoImprimir" disabled><i class="bi bi-printer"></i> Imprimir/PDF</button>` | Botões de exportação. `#botaoBaixar` (JS: linha 350) gera HTML para download. `#botaoImprimir` (linha 351) chama `window.print()`. `disabled` até haver leitura ativa. |

---

### 1.8 Seção Recursos Educacionais

#### `index_alunos.html` (linhas 277–305)

| Linha | Código | Explicação |
|-------|--------|------------|
| 277 | `<section id="recursos" class="secao-recursos">` | Seção de cards informativos. |
| 283 | `<div class="grade-recursos">` | **Grid 4 colunas** (CSS: linha 701: `repeat(4, minmax(0, 1fr))`). |
| 284–303 | `<div class="item-recurso card shadow-sm"> <div class="icone-recurso"><i class="bi bi-file-earmark-text"></i></div> <h3>Materiais Didáticos</h3> <p>...</p>` | 4 cards idênticos em estrutura. `.item-recurso` (CSS: linha 709). `.icone-recurso` (linha 724) = círculo gradiente. Ícones `bi bi-*`. |

---

### 1.9 Seção Linha do Tempo

#### `index_alunos.html` (linhas 308–327)

| Linha | Código | Explicação |
|-------|--------|------------|
| 308 | `<section id="linha-do-tempo" class="secao-linha-tempo">` | Seção com timeline histórica. |
| 313–322 | `<div class="controles-linha-tempo"> <button id="botaoEraAnterior" class="btn"><i class="bi bi-chevron-left"></i> Anterior</button> <select id="seletorEra"> <option value="antiga">Idade Antiga</option> ... <button id="botaoProximaEra" class="btn">Próximo <i class="bi bi-chevron-right"></i></button>` | Controles: botões + `<select>`. `#seletorEra` (JS: linha 259) dispara `change` → `atualizarLinhaDoTempo()`. Botões chamam `mudarEra(±1)`. |
| 325 | `<div class="lista-linha-tempo" id="listaLinhaDoTempo"></div>` | Container vazio preenchido por JS (linha 268) com `innerHTML` baseado em `dadosLinhaDoTempo` (linha 238). |

---

### 1.10 Rodapé (Footer)

#### `index_alunos.html` (linhas 336–394)

| Linha | Código | Explicação |
|-------|--------|------------|
| 336 | `<footer>...</footer>` | Tag semântica rodapé. CSS (linha 855): fundo escuro, grid 3 colunas. |
| 337 | `<div class="conteudo-rodape">` | Grid interno (CSS: linha 864): `grid-template-columns: 2fr 1fr 1fr`. |
| 340–354 | `<div class="coluna-rodape marca-rodape"> <img class="logo-rodape"> <p>...</p> <nav class="redes-sociais"> <a href="..." aria-label="Instagram"><i class="bi bi-instagram"></i></a> ...` | Coluna 1: logo + texto + redes sociais. `.redes-sociais` (CSS: linha 885) = flex com gap. |
| 357–365 | `<nav class="coluna-rodape" aria-label="Disciplinas"> <h4><i class="bi bi-book"></i> Disciplinas</h4> <ul><li><a href="#historia"><i class="bi bi-chevron-right"></i> História</a></li> ...` | Coluna 2: links das disciplinas (âncoras internas). |
| 368–378 | `<nav class="coluna-rodape" aria-label="Links úteis"> <h4><i class="bi bi-link-45deg"></i> Links Úteis</h4> <ul><li><a href="#inicio">...</a></li> <li><a href="#janelaSugestoes" data-abrir-sugestoes>...</a></li>` | Coluna 3: links úteis. `data-abrir-sugestoes` (JS: linha 824) abre modal `<dialog>`. |
| 382–388 | `<details id="sobre" class="sobre-nos"> <summary><i class="bi bi-mortarboard-fill"></i> Sobre nós <i class="bi bi-chevron-down icone-expandir"></i></summary> <p>...</p>` | **`<details>`/`<summary>`** nativo = accordion acessível sem JS. `#sobre` (JS: linha 703) força `open=true` ao clicar link âncora. |
| 391–393 | `<div class="faixa-direitos"><p>&copy; 2026 Educação é Mais. ... <i class="bi bi-heart-fill icone-coracao"></i></p></div>` | Faixa de copyright. `.icone-coracao` (CSS: linha 951) colore o coração. |

---

### 1.11 Modais (Dialogs) — VLibras, Contratação, Sugestões

#### `index_alunos.html` (linhas 396–490)

| Linha | Código | Explicação |
|-------|--------|------------|
| 396 | `<dialog id="janelaContratarDocente" class="janela-professor janela-contratacao-docente" aria-labelledby="tituloJanelaContratarDocente">` | **`<dialog>`** nativo HTML5 = modal acessível. `#janelaContratarDocente` (JS: linha 863). Classes CSS em `styles.css` linhas 1583–1593. `aria-labelledby` aponta para `<h2>` interno. |
| 397–405 | `<div class="cabecalho-janelas-professor"> <div><span class="etiqueta-secao">...</span><h2 id="tituloJanelaContratarDocente">Perfil do professor</h2></div> <button class="botao-fechar-janelas" id="botaoFecharJanelaContratarDocente" aria-label="Fechar..."><i class="bi bi-x-lg"></i></button>` | Cabeçalho do modal com botão fechar. `#botaoFecharJanelaContratarDocente` (JS: fecha dialog). |
| 407–435 | `<div class="perfil-docente-janelas"> <img id="avatarDocenteJanela" class="avatar-docente avatar-docente-janelas foto-docente" alt=""> <dl class="dados-docente-janelas"> <div><dt>Graduação</dt><dd id="graduacaoDocenteJanela"></dd></div> ...` | Preenchido dinamicamente via JS (linhas 875–892). `<dl>` = lista de descrição (termos `<dt>` + definições `<dd>`). |
| 427–435 | `<div class="tabela-precos-docente"> <table> <caption>Valores demonstrativos...</caption> <thead><tr><th scope="col">Período</th><th scope="col">On-line</th><th scope="col">Presencial</th></tr></thead> <tbody id="precosDocenteJanela"></tbody>` | Tabela semântica. `scope="col"` = acessibilidade. `#precosDocenteJanela` preenchido por `renderizarPrecosDocente()` (JS: linha 875). |
| 437–460 | `<form id="formContratarDocente"> <input id="idDocenteContratacao" name="professor_id" type="hidden"> <div class="mb-3"><label class="form-label" for="modalidadeContratacaoDocente">Modalidade</label> <select class="form-select" id="modalidadeContratacaoDocente" name="modalidade" required>...` | Formulário de contratação (demo). `.mb-3` + `.form-label` + `.form-select` = Bootstrap Forms. `#modalidadeContratacaoDocente` e `#periodoContratacaoDocente` (JS: linhas 866, 867) atualizam valor em tempo real. `fetch('/api/emails/contrato-docente')` no submit. |
| 463–490 | `<dialog id="janelaSugestoes" ...> <form id="formSugestoes"> <div class="mb-3"><label for="nomeSugestao">Nome</label><input class="form-control" id="nomeSugestao" name="name" required> ... <button class="btn btn-dourado" type="submit">Enviar sugestão de teste</button>` | Modal de sugestões. Mesmo padrão Bootstrap Forms. Submit → `fetch('/api/emails/sugestoes')` (JS: linha 846). |

---

### 1.12 Scripts no Final do Body

#### `index_alunos.html` (linhas 492–494)

| Linha | Código | Explicação |
|-------|--------|------------|
| 492 | `<script src="/script.js"></script>` | Carrega lógica compartilhada (busca, carrosséis, linha do tempo, leituras, modais). |
| 493 | `<script src="/vlibras-init.js" defer></script>` | Inicializa widget VLibras. `defer` = executa após parsing do HTML. |

---

## 🎨 PARTE 2 — CSS: Seletores, Variáveis, Componentes

### 2.1 Variáveis CSS (Custom Properties) — `styles.css` linhas 27–81

| Linha | Código | Explicação |
|-------|--------|------------|
| 27–81 | `:root { --cor-primaria: #285b49; --cor-secundaria: #c46243; ... --bs-primary: #285b49; --bs-primary-rgb: 40, 91, 73; ... }` | **`:root`** = seletor de maior especificidade (html). Define **tokens de design**: cores, sombras, bordas, transições. `--bs-*` **sobrescreve variáveis do Bootstrap** para usar a paleta do projeto. `var(--cor-primaria)` usado em todo o CSS. |

---

### 2.2 Reset & Base — linhas 84–133

| Linha | Código | Explicação |
|-------|--------|------------|
| 85–89 | `*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }` | **Reset universal**: zera margens/paddings, `border-box` = width/height incluem padding+border. |
| 91–99 | `html { scroll-behavior: smooth; overflow-x: hidden; } body { overflow-x: hidden; max-width: 100vw; }` | Scroll suave nativo para âncoras. Evita scroll horizontal acidental. |
| 101–115 | `.skip-link { position: absolute; top: -5rem; ... } .skip-link:focus { top: 1rem; }` | **Skip link** acessível: escondido fora da tela, aparece no `:focus` (teclado Tab). |
| 117–122 | `body { font-family: 'Inter', 'Roboto', sans-serif; color: var(--cor-texto); line-height: 1.7; background: var(--cor-branca); }` | Tipografia base. `line-height: 1.7` = legibilidade. |
| 125–128 | `h1, h2, h3, h4 { font-family: 'Playfair Display', 'Georgia', serif; line-height: 1.3; }` | Títulos com fonte serifada (acadêmica). |

---

### 2.3 Componentes Principais (com line numbers)

| Componente | Linhas CSS | Classes/IDs Principais | Descrição |
|------------|------------|------------------------|-----------|
| **Header** | 136–142 | `header`, `#cabecalho` | `position: sticky; top: 0; z-index: 1000;` |
| **Navegação** | 166–204 | `.barra-navegacao`, `.menu-links`, `.menu-links a` | Flex, gaps, hover com `rgba(255,255,255,0.12)` |
| **Busca** | 216–330 | `.caixa-busca`, `#campoBusca`, `.lista-resultados-busca`, `.item-resultado-busca` | Input com ícone absoluto. Painel resultados `position: absolute; z-index: 1000`. Destaque com `<mark>` (linha 310). |
| **Botão Sair** | 333–348 | `.btn-sair` | Gradiente terracota, hover `transform: translateY(-1px)` |
| **Hambúrguer** | 380–400 | `.botao-menu-celular`, `.botao-menu-celular.aberto span:nth-child(1/2/3)` | Animação CSS puro para virar "X" |
| **Hero/Banner** | 404–524 | `.secao-banner`, `.conteudo-banner`, `.etiqueta-banner`, `.botao-banner-principal`, `.estatisticas-banner` | Gradiente 3 cores, animação `surgirDeBaixo`, botão com sombra |
| **Cabeçalho Seção** | 528–560 | `.cabecalho-secao`, `.etiqueta-secao`, `.descricao-secao` | Reutilizável em todas as sections |
| **Cartões Disciplinas** | 564–692 | `.secao-categorias`, `.grade-cartoes`, `.cartao`, `.cartao-imagem`, `.cartao-corpo`, `.cartao-btn` | Grid 2×2. Hover `translateY(-6px)`. Carrossel imagens via `data-carrossel-materia` |
| **Recursos** | 695–748 | `.secao-recursos`, `.grade-recursos`, `.item-recurso`, `.icone-recurso` | Grid 4 col. Ícone circular gradiente. Hover `translateY(-5px)` + rotação `-5deg` |
| **Linha do Tempo** | 752–814 | `.secao-linha-tempo`, `.lista-linha-tempo::before` (linha central), `.evento-linha-tempo`, `.evento-linha-tempo::before` (ponto) | Linha central `::before` com gradiente. Eventos alternados esquerda/direita (nth-child odd/even) |
| **Botões Compartilhados** | 817–851 | `.btn`, `.grupo-campo`, `.grupo-campo input` | Base `.btn` terracota. Inputs com foco borda secundária |
| **Rodapé** | 855–952 | `footer`, `.conteudo-rodape`, `.coluna-rodape`, `.redes-sociais`, `.sobre-nos`, `.faixa-direitos` | Grid 3 col → 2 col → 1 col (responsivo). `<details>` stylizado |
| **Notificações** | 956–991 | `.notificacao`, `.notificacao.sucesso`, `.notificacao.erro`, `.notificacao.notificacao-centralizada` | `position: fixed; bottom: 24px; right: 24px`. Animações `entrarDaDireita`, `aparecerCentralizada` |
| **Autenticação** | 996–1058 | `.pagina-autenticacao`, `.container-autenticacao`, `.caixa-autenticacao`, `.seletor-perfil`, `.aba-perfil` | Gradiente full-screen. Abas aluno/professor com estados `.ativa` |
| **Área Professor** | 1286–1592 | `.secao-professor`, `.navegacao-area-professor`, `.grade-materiais-professor`, `.grade-planos-professor`, `.cartao-material-professor`, `.cartao-plano-professor`, `.carrossel-depoimentos`, `.escolas-parceiras` | Layouts complexos: grids, carrosséis, tabelas, modais |
| **Janelas/Modais** | 1583–1639 | `.janela-professor`, `.cabecalho-janelas-professor`, `.botao-fechar-janelas`, `.conteudo-janelas-professor` | Estilos para `<dialog>` |
| **Acessibilidade** | 1731–1739 | `:focus-visible`, `[vw] .vw-plugin-wrapper` | Foco visível 3px. VLibras z-index alto |
| **Responsivo** | 1742–1820 | `@media (max-width: 1100px)`, `@media (max-width: 999px)`, `@media (max-width: 900px)`, `@media (max-width: 768px)`, `@media (max-width: 600px)`, `@media (max-width: 480px)` | Breakpoints: menu colapsa, grids reduzem colunas, footer reorganiza, hero ajusta padding |

---

### 2.4 Exemplos de Seletores Importantes

```css
/* Variável usada em todo lugar */
background: var(--cor-primaria);

/* Pseudo-elemento para linha central da timeline */
.lista-linha-tempo::before {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    width: 3px; height: 100%;
    background: linear-gradient(to bottom, var(--cor-secundaria), var(--cor-primaria));
    transform: translateX(-50%);
}

/* Alternância esquerda/direita na timeline */
.evento-linha-tempo:nth-child(odd)  { left: 0; text-align: right; }
.evento-linha-tempo:nth-child(even) { left: 50%; }

/* Animação do hambúrguer virar X */
.botao-menu-celular.aberto span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.botao-menu-celular.aberto span:nth-child(2) { opacity: 0; }
.botao-menu-celular.aberto span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Hover nos cards com transform */
.cartao:hover { transform: translateY(-6px); box-shadow: var(--sombra-grande); }
.cartao:hover .cartao-imagem img { transform: scale(1.07); }

/* Focus visível global (acessibilidade) */
:focus-visible { outline: 3px solid var(--cor-secundaria); outline-offset: 3px; }
```

---

## ⚡ PARTE 3 — JAVASCRIPT: Funções, Eventos, APIs

### 3.1 `script.js` — Lógica Compartilhada (linhas 1–897)

| Seção | Linhas | Funções/Variáveis Principais | Descrição |
|-------|--------|------------------------------|-----------|
| **Notificações** | 9–18 | `exibirNotificacao(msg, tipo, duracao, centralizada)` | Cria `<div class="notificacao tipo">`, insere no body, remove após `setTimeout`. |
| **Saudação** | 20–33 | `preencherSaudacaoUsuario(el, tratamento, nome)` | Cria `<span.linha-saudacao-usuario>` + `<span.nome-usuario-completo>` no `#nomeUsuario`. |
| **Autenticação** | 36–111 | `verificarAutenticacao()` | `fetch('/api/usuario-atual')` → valida role, preenche nome, exibe boas-vindas se `mostrarBoasVindas`. |
| **Logout** | 114–125 | `botaoSair.addEventListener('click', ...)` | `fetch('/logout', {method:'POST'})` → redireciona para login. |
| **Menu Mobile** | 128–162 | `fecharMenuMobile()`, `botaoMenuCelular.addEventListener('click', ...)`, delegação de clique fora | Alterna `.ativa` na nav + `.aberto` no botão + `aria-expanded`. |
| **Carrosséis Matérias** | 164–215 | `imagensPorMateria`, `setInterval` trocando `src` + classe `.imagem-carrossel-trocando` | 4 imagens por disciplina. Respeita `prefers-reduced-motion`. |
| **Scroll Suave** | 218–233 | Delegação em `document` para `a[href^="#"]` | `scrollIntoView({behavior:'smooth'})` para âncoras internas. |
| **Linha do Tempo** | 236–291 | `dadosLinhaDoTempo`, `atualizarLinhaDoTempo(era)`, `mudarEra(passo)` | Renderiza `innerHTML` no `#listaLinhaDoTempo`. Controles: select + botões anterior/próximo. |
| **Leituras Ampliadas** | 294–410 | `dadosLeitura`, `abrirLeitura(chave)`, `escaparHtml()`, `botaoBaixar` (download HTML), `botaoImprimir` (print) | `data-reading` nos botões → abre artigo formatado A4. Exporta HTML com CSS `@page` para A4. |
| **Busca** | 413–698 | `normalizar()`, `atrasar()`, `construirIndiceDeBusca()`, `executarBusca()`, `inserirComDestaque()`, `renderizarResultados()`, `irParaResultado()`, `atualizarBusca()` | **Sistema completo**: indexa DOM (cartões, recursos, timeline), busca com scoring, destaca termos com `<mark>`, navegação por teclado (ArrowUp/Down, Enter, Escape), fecha ao clicar fora. |
| **Sobre Nós** | 701–708 | `document.querySelectorAll('a[href="#sobre"]')` → `secaoSobreNos.open = true` | Força `<details>` abrir ao clicar link no rodapé. |
| **PDFs / Compras / Planos** | 711–739 | `baixarMaterialPdf(chave)`, `.botao-baixar-lista`, `.botao-comprar-lista`, `.botao-plano-demonstracao` | Download via `/materiais/:chave.pdf`. Botões demo só mostram notificação. |
| **Modais Proposta/ Sugestões** | 741–853 | `enviarFormularioEmail(form, rota, resultadoEl)`, `formPropostaEscola`, `formSugestoes`, `janelaPropostaEscola`, `janelaSugestoes` | `FormData` → `fetch(POST /api/emails/...)` → exibe resultado no modal. |
| **Carrossel Docentes** | 855–897 | `docentesDemonstrativos`, `indiceDocenteAtivo`, `renderizarPrecosDocente()`, `atualizarValorSelecionadoDocente()` | Filtros por área/busca. Miniaturas clicáveis. Modal contratação com tabela de preços. |

---

### 3.2 `auth.js` — Autenticação (Login/Registro)

| Função | Descrição |
|--------|-----------|
| `alternarVisibilidade(inputId, botao)` | Alterna `type="password"` ↔ `type="text"` + ícone olho/olho riscado (`aria-pressed`). |
| `validarFormulario(form)` | Valida campos: nome, email (regex), senha (min 8), confirmação, role, gender. Mostra erros inline. |
| `submeterFormulario(form, rota, redirect)` | `fetch(POST rota)` com `FormData`. Sucesso → `login_user` via Flask → redireciona. Erro → notificação. |
| `inicializarPaginaLogin()` / `inicializarPaginaRegistro()` | Bind de eventos nos formulários das páginas `login_aluno.html`, `login_professor.html`, `registro.html`. |

---

### 3.3 `vlibras-init.js` — Acessibilidade (Libras)

```javascript
// Linhas 1–59: IIFE que:
// 1. Evita duplicação (window.__horizonteVLibrasIniciado)
// 2. Cria container [vw] com botão de acesso + wrapper do plugin
// 3. Carrega script https://vlibras.gov.br/app/vlibras-plugin.js
// 4. Instancia new VLibras.Widget({ rootPath, avatar: 'icaro', position: 'C' })
// 5. Trata erros de carregamento e inicialização
```

---

### 3.4 `app.py` — Backend Flask (Principais Rotas)

| Rota | Método | Descrição |
|------|--------|-----------|
| `/` | GET | Redireciona autenticado para sua área; visitante → `/login_aluno.html` |
| `/index_alunos.html` | GET | `@login_required` + role=aluno → `send_file` |
| `/index_professor.html` | GET | `@login_required` + role=professor → `send_file` |
| `/login_aluno.html` | GET | Página de login (pública) |
| `/login_professor.html` | GET | Página de login professor |
| `/registro.html` | GET | Página de cadastro |
| `/register` | POST | Cria `User` no SQLite, hash senha, `login_user`, session |
| `/login` | POST | Valida email/senha/role, `login_user`, session |
| `/logout` | POST | `logout_user`, `session.clear()` |
| `/check-auth` | GET | Retorna `{authenticated: true, user: {...}}` ou false |
| `/api/usuario-atual` | GET | `@login_required` → dados do usuário + flags boas-vindas |
| `/api/professores` | GET | `@login_required` (aluno) → lista `PROFESSORES_DEMONSTRATIVOS` |
| `/api/emails/proposta` | POST | `@login_required` → envia email via Mailtrap (proposta escola) |
| `/api/emails/sugestoes` | POST | `@login_required` → envia sugestão via Mailtrap |
| `/api/emails/contrato-docente` | POST | `@login_required` (aluno) → solicita aula particular (demo) |
| `/materiais/<chave>.pdf` | GET | Gera PDF A4 com `reportlab` a partir de `MATERIAIS_PDF` |
| `/imagem/<path>` | GET | Serve imagens da pasta `imagem/` (extensões permitidas) |
| `/img_prof/<path>` | GET | Serve retratos da pasta `img_prof/` |

**Segurança (after_request):**
- CSP estrito (linhas 287–295): `script-src`, `style-src`, `font-src`, `img-src`, `connect-src`, `frame-src` permitindo `vlibras.gov.br` e `cdn.jsdelivr.net`
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`
- `Permissions-Policy`: câmera/microfone/geolocalização desabilitados
- Injeção automática do `<script src="/vlibras-init.js" defer></script>` antes de `</body>` em todas as páginas HTML

---

## 🔗 PARTE 4 — Como Tudo se Conecta (Fluxo de Dados)

```mermaid
flowchart TD
    A[Usuário acessa /] --> B{Autenticado?}
    B -- Não --> C[/login_aluno.html]
    B -- Sim, aluno --> D[/index_alunos.html]
    B -- Sim, professor --> E[/index_professor.html]
    
    C --> F[Preenche formulário]
    F --> G[auth.js: validarFormulario()]
    G --> H[POST /register ou /login]
    H --> I[Flask: User.set_password / check_password]
    I --> J[login_user + session]
    J --> K[Redireciona para index_*.html]
    
    D --> L[script.js: verificarAutenticacao()]
    L --> M[GET /api/usuario-atual]
    M --> N[Preenche #nomeUsuario + exibe boas-vindas]
    
    D --> O[Clica botão tópico .link-topico]
    O --> P[data-reading="historia-antiga"]
    P --> Q[abrirLeitura(chave)]
    Q --> R[Renderiza #paginaLeitura + habilita botões]
    
    D --> S[Digita no #campoBusca]
    S --> T[atrasar(atualizarBusca, 120ms)]
    T --> U[executarBusca() no índice DOM]
    U --> V[renderizarResultados() no #resultadosBusca]
    
    D --> W[Clica contratar professor]
    W --> X[fetch /api/professores]
    X --> Y[Preenche carrossel #listaDocentes]
    Y --> Z[Clica miniatura → abre #janelaContratarDocente]
    Z --> AA[Seleciona modalidade/período → atualiza valor]
    AA --> AB[Submit form → POST /api/emails/contrato-docente]
```

---

## 📋 PARTE 5 — Dicionário Rápido: Tag/ID/Classe → Onde Está

| Termo | Tipo | Arquivo | Linha | Para que serve |
|-------|------|---------|-------|----------------|
| `data-perfil` | attr | `index_*.html` | 20 | Identifica área (aluno/professor) para JS |
| `#cabecalho` | ID | `index_*.html` | 34 | Container flex do header |
| `#barraNavegacao` | ID | `index_*.html` | 43 | Nav principal (JS mobile) |
| `.menu-links` | class | `index_*.html` | 44 | Lista de links (flex) |
| `.caixa-busca` | class | `index_*.html` | 59 | Container input + ícone |
| `#campoBusca` | ID | `index_*.html` | 61 | Input de busca (JS) |
| `#resultadosBusca` | ID | `index_*.html` | 72 | Painel autocomplete |
| `#nomeUsuario` | ID | `index_*.html` | 76 | Span preenchido com nome/logado |
| `#botaoSair` | ID | `index_*.html` | 79 | Botão logout (JS) |
| `.botao-menu-celular` | class | `index_*.html` | 85 | Hambúrguer mobile |
| `#inicio` | ID | `index_*.html` | 97 | Hero section (alvo menu) |
| `.secao-banner` | class | `index_*.html` | 97 | Estilo banner (CSS) |
| `#categorias` | ID | `index_*.html` | 119 | Seção cards (alvo botão) |
| `.grade-cartoes` | class | `index_*.html` | 126 | Grid 2×2 (CSS) |
| `.cartao` | class | `index_*.html` | 129 | Card disciplina (CSS) |
| `data-carrossel-materia` | attr | `index_*.html` | 130 | Diz qual array de imagens usar |
| `.link-topico` | class | `index_*.html` | 138 | Botão abre leitura (JS) |
| `data-reading` | attr | `index_*.html` | 138 | Chave do `dadosLeitura` |
| `#contratar-professores` | ID | `index_*.html` | 207 | Seção carrossel docentes |
| `#filtroAreaDocentes` | ID | `index_*.html` | 221 | Select filtro (JS) |
| `#buscaDocentes` | ID | `index_*.html` | 233 | Input busca docentes (JS) |
| `#palcoCarrosselDocentes` | ID | `index_*.html` | 239 | Container palco carrossel |
| `#listaDocentes` | ID | `index_*.html` | 243 | Perfil atual (aria-live) |
| `#miniaturasDocentes` | ID | `index_*.html` | 248 | Thumbnails clicáveis |
| `#leitura` | ID | `index_*.html` | 253 | Seção leitura ampliada |
| `#tituloDaLeitura` | ID | `index_*.html` | 256 | Título dinâmico (JS) |
| `#paginaLeitura` | ID | `index_*.html` | 261 | Article conteúdo (JS) |
| `#botaoBaixar` | ID | `index_*.html` | 267 | Download HTML (JS) |
| `#botaoImprimir` | ID | `index_*.html` | 270 | Print/PDF (JS) |
| `#recursos` | ID | `index_*.html` | 277 | Seção recursos |
| `.grade-recursos` | class | `index_*.html` | 283 | Grid 4 col (CSS) |
| `#linha-do-tempo` | ID | `index_*.html` | 308 | Seção timeline |
| `#seletorEra` | ID | `index_*.html` | 315 | Select era (JS change) |
| `#botaoEraAnterior` | ID | `index_*.html` | 314 | Botão anterior (JS) |
| `#botaoProximaEra` | ID | `index_*.html` | 321 | Botão próximo (JS) |
| `#listaLinhaDoTempo` | ID | `index_*.html` | 325 | Container eventos (JS) |
| `#sobre` | ID | `index_*.html` | 382 | Details accordion |
| `#janelaContratarDocente` | ID | `index_*.html` | 396 | Dialog contratação |
| `#janelaSugestoes` | ID | `index_*.html` | 463 | Dialog sugestões |
| `--cor-primaria` | var | `styles.css` | 29 | Cor verde principal |
| `--cor-secundaria` | var | `styles.css` | 31 | Cor terracota |
| `--bs-primary` | var | `styles.css` | 49 | Override Bootstrap |
| `.secao-banner` | class | `styles.css` | 404 | Hero styles |
| `.grade-cartoes` | class | `styles.css` | 572 | Grid cards |
| `.cartao` | class | `styles.css` | 580 | Card base |
| `.lista-linha-tempo::before` | pseudo | `styles.css` | 782 | Linha central timeline |
| `.evento-linha-tempo:nth-child(odd)` | pseudo | `styles.css` | 799 | Alterna esquerda |
| `@media (max-width: 1100px)` | media | `styles.css` | 1739 | Breakpoint menu mobile |
| `exibirNotificacao()` | fn | `script.js` | 12 | Cria toast |
| `verificarAutenticacao()` | fn | `script.js` | 46 | Check session + UI |
| `abrirLeitura()` | fn | `script.js` | 364 | Renderiza leitura A4 |
| `construirIndiceDeBusca()` | fn | `script.js` | 435 | Indexa DOM para busca |
| `executarBusca()` | fn | `script.js` | 475 | Busca com scoring |
| `inserirComDestaque()` | fn | `script.js` | 502 | Marca termos com `<mark>` |
| `atualizarLinhaDoTempo()` | fn | `script.js` | 264 | Renderiza era selecionada |

---

## 🎯 PARTE 6 — Exercícios Sugeridos para Sala de Aula

1. **Identifique no HTML:** Quantos `<section>` existem em `index_alunos.html`? Qual o `id` de cada uma?
2. **CSS:** O que faz `.evento-linha-tempo:nth-child(odd)` vs `nth-child(even)`? Altere para inverter.
3. **JS:** Na função `executarBusca`, o que faz `pontuacao += 4` quando `item.tituloNorm.startsWith(termo)`?
4. **Acessibilidade:** Por que `aria-live="polite"` em `#nomeUsuario` e `#paginaLeitura`?
5. **Bootstrap:** Quais classes `.btn`, `.form-control`, `.form-select`, `.card`, `.shadow-sm` estão sendo usadas? Onde?
6. **CSP:** No `app.py`, por que `img-src` precisa de `https://cdn.jsdelivr.net` para o VLibras funcionar?
7. **Responsivo:** Em `@media (max-width: 768px)`, o que acontece com `.conteudo-rodape` e `.marca-rodape`?
8. **Modais:** Diferença entre `<dialog>` nativo e modal Bootstrap (JS). Vantagens do `<dialog>`.

---

## 📌 Referências Rápidas

- **HTML Semântico:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<details>`, `<dialog>`
- **ARIA:** `aria-label`, `aria-labelledby`, `aria-controls`, `aria-expanded`, `aria-live`, `role`
- **CSS Moderno:** Custom Properties (`--var`), Grid (`repeat`, `minmax`), Flexbox (`gap`), `:focus-visible`, `::before`/`::after`, `@media`
- **JS Moderno:** `fetch`, `async/await`, `const/let`, arrow functions, `dataset` (`data-*`), `classList`, `scrollIntoView`, `FormData`
- **Bootstrap 5:** Utilitários (`.d-flex`, `.gap-2`, `.mb-3`), Componentes (`.btn`, `.card`, `.form-control`, `.form-select`, `.badge`), Grid (`.row`, `.col`)
- **Segurança:** CSP, SRI (`integrity`), `HttpOnly`/`Secure`/`SameSite` cookies, hash de senha (`werkzeug`), CSRF protection via `SameSite`

---

> **Documento gerado para fins didáticos** — Projeto "Educação é Mais"  
> Última atualização: Dezembro 2026  
> Arquivos de referência: `index_alunos.html`, `index_professor.html`, `styles.css`, `script.js`, `auth.js`, `app.py`, `vlibras-init.js`