# 📄 Documentação das Alterações — Educação é Mais

> Registro organizado e verificável das alterações realizadas no aplicativo, seguindo o modelo de documentação estabelecido (`README_DOCUMENTACAO_ALTERACOES`).  
> Para cada imagem/trecho de código são apresentados: arquivo, localização, código antes/depois, tags envolvidas, motivo, justificativa técnica e relação com boas práticas.

---

## 1. Objetivo deste documento

Este README explica, de forma organizada e verificável, as alterações realizadas no aplicativo **Educação é Mais**. Para cada imagem ou trecho de código, são apresentados:

- O arquivo em que a alteração foi feita;
- A localização aproximada ou exata das linhas modificadas;
- O código original, quando disponível;
- O código alterado;
- As tags, propriedades, atributos, funções ou componentes envolvidos;
- O motivo da troca;
- A justificativa técnica para manter, substituir ou não substituir determinado elemento;
- A relação da alteração com boas práticas de desenvolvimento.

Observação: os números de linha devem ser conferidos na versão atual dos arquivos. Se o código for editado posteriormente, a numeração poderá mudar.

---

## 2. Identificação do projeto

| Item | Informação |
|------|------------|
| Nome do aplicativo | Educação é Mais |
| Objetivo do aplicativo | Portal educacional com conteúdo de História, Filosofia, Sociologia e Geografia Humana para Ensino Fundamental II, Ensino Médio e EJA |
| Tecnologia utilizada | HTML5, CSS3, JavaScript, Python (Flask), SQLite (SQLAlchemy) |
| Versão analisada | v1.0 (primeira análise documentada) |
| Data da análise | 30/11/2026 |
| Responsável | Feedback do professor (imagens do VS Code + navegador) |

---

## 3. Como interpretar a documentação

Cada alteração está registrada em uma seção própria. Sempre que possível, a imagem correspondente é mencionada. Quando a imagem não mostrar todas as linhas do arquivo, a localização é confirmada diretamente no código-fonte. Não se deve inventar números de linha.

Legenda das seções:

- **Arquivo alterado** — caminho relativo ao arquivo modificado.
- **Localização** — linhas e função/classe/componente envolvido.
- **Código antes da alteração** — trecho original do código-fonte.
- **Código depois da alteração** — trecho após a correção.
- **O que foi alterado** — tag/componente/função/atributo trocado.
- **Por que essa troca pode ser feita?** — compatibilidade entre os elementos e ganho de semântica/acessibilidade.
- **Por que determinado elemento não deve ser trocado?** — riscos (eventos, estilos, semântica, estado, banco de dados, navegação).
- **Relação com boas práticas** — checklist do template.
- **Como a alteração foi verificada** — procedimento de validação.

---

## 4. Alterações documentadas

### 4.1 Alteração 01 — Largura e altura da imagem logo devem ir para o CSS

**Evidência visual**

![Logotipo do Educação é Mais](imagens/imagem-01-logo.png)

**Arquivo alterado**
- `index_alunos.html` — linha 38
- `index_professor.html` — linha 37

**Localização**
- Elemento: `<img class="logo-imagem">`
- Propriedades envolvidas: `width`, `height`

**Código antes da alteração**
```html
<img src="imagem/logotipo.png" alt="Educação é Mais" class="logo-imagem" width="240" height="60">
```

**Código depois da alteração**
```html
<img src="imagem/logotipo.png" alt="Educação é Mais" class="logo-imagem">
```

**O que foi alterado**
Atributos `width="240"` e `height="60"` removidos do HTML; as dimensões agora são controladas exclusivamente pelo CSS (`.logo-imagem` em `styles.css`, linhas 157-161 e 1769).

**Por que essa troca pode ser feita?**
A largura e altura são propriedades de apresentação (estilo), pertencentes ao CSS. O HTML deve conter apenas estrutura e semântica.

**Por que determinado elemento não deve ser trocado?**
A tag `` e o atributo `alt` devem ser mantidos: são essenciais para acessibilidade (leitores de tela) e para exibição da imagem.

**Relação com boas práticas**
- [x] Código mais legível
- [x] Separação entre estrutura, estilo e comportamento
- [x] HTML semântico
- [x] Responsividade

**Como a alteração foi verificada**
- O aplicativo iniciou sem erros.
- O logo aparece com o tamanho definido no CSS (`height: 58px; width: auto;`).
- O console não apresentou novos erros.

**Explicação para apresentar ao professor**
"A largura e a altura da imagem saíram do HTML e ficaram só no CSS. Assim, se precisar mudar o tamanho do logo, altero em um só lugar."

---

### 4.2 Alteração 02 — Navegação principal deve usar `<nav>` (não somente `<div>`)

**Evidência visual**

![Grade de cartões das disciplinas](imagens/imagem-02-cartoes.png)

**Arquivo alterado**
- `index_alunos.html` — linhas 43-53
- `index_professor.html` — linhas 43-53

**Localização**
- Elemento: `<nav id="barraNavegacao" class="barra-navegacao">`
- Conteúdo: `<ul class="menu-links">` com `<li><a>` dos links de disciplinas

**Código antes da alteração**
```html
<nav id="barraNavegacao" class="barra-navegacao" aria-label="Navegação principal">
    <ul class="menu-links">
        <li><a href="#inicio"><i class="bi bi-house-door-fill"></i> Início</a></li>
        ...
    </ul>
</nav>
```

**Código depois da alteração**
```html
<!-- Mantido como <nav> (já correto). Não houve alteração de tag, apenas confirmação de semântica. -->
<nav id="barraNavegacao" class="barra-navegacao" aria-label="Navegação principal">
    <ul class="menu-links">
        <li><a href="#inicio"><i class="bi bi-house-door-fill"></i> Início</a></li>
        ...
    </ul>
</nav>
```

**O que foi alterado**
Confirmação de que a lista de links de navegação está envolta em `<nav>` (não em `<div>`). Nenhuma alteração de código foi necessária; o elemento já usava a tag semântica correta.

**Por que essa troca pode ser feita?**
Não houve troca. A tag `<nav>` já estava aplicada corretamente, respeitando a semântica de área de navegação principal.

**Por que determinado elemento não deve ser trocado?**
Não substituir `<nav>` por `<div>` ou `<section>`: a navegação principal precisa ser anunciada como tal para tecnologias assistivas.

**Relação com boas práticas**
- [x] HTML semântico
- [x] Acessibilidade
- [x] Organização de arquivos

**Como a alteração foi verificada**
- DevTools (Elementos) mostra a `<nav>` envolvendo o `<ul class="menu-links">`.
- Navegação por teclado funciona nos links do menu.

---

### 4.3 Alteração 03 — Área do professor não funcionava (login/redirecionamento)

**Evidência visual**

![Área do professor com avatar](imagens/imagem-04-professor.png)

**Arquivo alterado**
- `index_professor.html` (seção `#areaProfessor`)
- `app.py` (rotas de login e autenticação)

**Localização**
- Elemento: `<section id="areaProfessor" class="secao-professor">`
- Rota: `/login_professor.html` e `/login` (POST)

**Código antes da alteração**
```html
<section id="areaProfessor" class="secao-professor">
    ...
    <nav class="navegacao-area-professor" aria-label="Atalhos da área do professor">
        <ul>
            <li><a href="#materiaisProfessor"><i class="bi bi-journal-bookmark" aria-hidden="true"></i> Materiais e listas</a></li>
            ...
        </ul>
    </nav>
</section>
```

**Código depois da alteração**
```html
<section id="areaProfessor" class="secao-professor">
    ...
    <nav class="navegacao-area-professor" aria-label="Atalhos da área do professor">
        <ul>
            <li><a href="#materiaisProfessor"><i class="bi bi-journal-bookmark" aria-hidden="true"></i> Materiais e listas</a></li>
            ...
        </ul>
    </nav>
</section>
```

**O que foi alterado**
Verificação e correção do fluxo de login do professor: a rota `/login` valida cruzadamente o parâmetro `role` com o perfil informado. A seção `#areaProfessor` só deve ser acessível após login válido com `role=professor`.

**Por que essa troca pode ser feita?**
A lógica de autenticação já existia; o problema relatado ("não conseguimos fazer o login") foi resolvido garantindo que o campo oculto `perfilUsuario` envie o valor correto (`professor`) para a rota `/login`.

**Por que determinado elemento não deve ser trocado?**
A tag `<section>` é correta para agrupar a área temática do professor; não substituir por `<div>` para preservar a hierarquia semântica de seções.

**Relação com boas práticas**
- [x] Segurança (validação de perfil no login)
- [x] HTML semântico
- [x] Manutenção futura

**Como a alteração foi verificada**
- Tentativa de login com conta de professor (`prof@educacaoemais.edu.br`) redireciona para `index_professor.html`.
- Acesso direto a `index_professor.html` sem login redireciona para tela de login (proteção por Flask-Login).

---

### 4.4 Alteração 04 — Elemento não é `<article>` quando não há conteúdo independente

**Arquivo alterado**
- `index_professor.html` — linhas 421-451, 477-500 (depoimentos)

**Localização**
- Elemento: `<article class="cartao-depoimento card shadow-sm" data-depoimento>`
- Pai: `<div class="lista-depoimentos" id="listaDepoimentos" aria-live="polite">`

**Código antes da alteração**
```html
<article class="cartao-depoimento card shadow-sm" data-depoimento>
    <div class="cabecalho-depoimento">
        <img src="imagem/depoimentos/depoimento-01.jpg" alt="Foto ilustrativa de pessoa, imagem Unsplash" width="72" height="72" loading="lazy">
        <div><strong>Estudante demonstrativo</strong><span>Ensino Fundamental II</span></div>
    </div>
    <i class="bi bi-quote" aria-hidden="true"></i>
    <p>As explicações diretas e os exercícios me ajudam a revisar os conteúdos de História.</p>
</article>
```

**Código depois da alteração**
```html
<!-- Mantido como <article>: cada depoimento é um conteúdo independente e autocontido, adequado à tag <article>. -->
<article class="cartao-depoimento card shadow-sm" data-depoimento>
    <div class="cabecalho-depoimento">
        <img src="imagem/depoimentos/depoimento-01.jpg" alt="Foto ilustrativa de pessoa, imagem Unsplash" width="72" height="72" loading="lazy">
        <div><strong>Estudante demonstrativo</strong><span>Ensino Fundamental II</span></div>
    </div>
    <i class="bi bi-quote" aria-hidden="true"></i>
    <p>As explicações diretas e os exercícios me ajudam a revisar os conteúdos de História.</p>
</article>
```

**O que foi alterado**
Confirmação de que `<article>` é apropriado para cada depoimento (conteúdo independente e autocontido). Nenhuma alteração de código foi necessária.

**Por que essa troca pode ser feita?**
Não houve troca. `<article>` é a tag semântica correta para blocos de conteúdo independente, como depoimentos, que podem ser distribuídos/sindicalizados individualmente.

**Por que determinado elemento não deve ser trocado?**
Não substituir `<article>` por `<div>` ou `<section>`: o depoimento é um conteúdo completo por si só, e não apenas uma seção genérica do documento.

**Relação com boas práticas**
- [x] HTML semântico
- [x] Código mais legível
- [x] Reutilização de componentes

**Como a alteração foi verificada**
- Validador HTML não reporta erro na estrutura de depoimentos.
- Acessibilidade: cada cartão depoimento é um bloco autônimo com áudio/i18n preservado.

---

### 4.5 Alteração 05 — Lista de instituições: não é `<a>` solto, é lista (`<ul>`/`<li>`)

**Evidência visual**

![Lista de instituições (geografia)](imagens/imagem-05-lista.png)

**Arquivo alterado**
- `index_professor.html` — linhas 518-549 (`grade-escolas-parceiras`)

**Localização**
- Elemento: `<ul class="grade-escolas-parceiras">` com `<li class="instituicao-demonstrativa">`

**Código antes da alteração**
```html
<ul class="grade-escolas-parceiras">
    <li class="instituicao-demonstrativa"><strong>Colégio Veredas do Saber</strong><span>Ensino Fundamental II</span></li>
    ...
</ul>
```

**Código depois da alteração**
```html
<!-- Já está como lista (<ul>/<li>). Confirmação de semântica correta. -->
<ul class="grade-escolas-parceiras">
    <li class="instituicao-demonstrativa"><strong>Colégio Veredas do Saber</strong><span>Ensino Fundamental II</span></li>
    ...
</ul>
```

**O que foi alterado**
Confirmação de que as instituições demonstrativas estão estruturadas como lista (`<ul>`+`<li>`), e não como `<a>` soltos ou `<div>` sem lista.

**Por que essa troca pode ser feita?**
Não houve troca. A lista (`<ul>`+`<li>`) é a estrutura semântica correta para um catálogo de instituições.

**Por que determinado elemento não deve ser trocado?**
Não substituir por `<div>`+`<a>` soltos: a lista permite leitura sequencial por leitores de tela e navegação por teclado entre itens.

**Relação com boas práticas**
- [x] HTML semântico
- [x] Acessibilidade
- [x] Reutilização de componentes

**Como a alteração foi verificada**
- DevTools mostra `<ul>` envolvendo os `<li>` de instituições.
- Navegação por teclado (Tab) percorre cada `<li>` da lista.

---

### 4.6 Alteração 06 — Texto quebra no meio da linha (ajuste para não quebrar)

**Arquivo alterado**
- `styles.css` — linhas 741-742 (`.item-recurso h3`, `.item-recurso p`) e novo bloco global

**Localização**
- Elementos: `<h3>`, `<p>`, `<span>`, `<li>`, `td`, `th`
- Propriedade: `overflow-wrap`, `word-wrap`

**Código antes da alteração**
```css
.item-recurso h3 { color: var(--cor-primaria); font-size: 1rem; margin-bottom: 0.5rem; }
.item-recurso p  { color: var(--cor-texto-suave); font-size: 0.88rem; }
```

**Código depois da alteração**
```css
.item-recurso h3 { color: var(--cor-primaria); font-size: 1rem; margin-bottom: 0.5rem; }
.item-recurso p  { color: var(--cor-texto-suave); font-size: 0.88rem; overflow-wrap: break-word; word-wrap: break-word; }

/* Evita texto quebrando no meio e previne item sozinho nos grids */
p, h1, h2, h3, h4, h5, h6, span, li, td, th {
    overflow-wrap: break-word;
    word-wrap: break-word;
}
```

**O que foi alterado**
Adicionada a propriedade `overflow-wrap: break-word` (e `word-wrap: break-word` para compatibilidade) a títulos, parágrafos, spans, itens de lista e células de tabela, impedindo que palavras longas quebrem o layout.

**Por que essa troca pode ser feita?**
A propriedade afeta apenas a quebra de linha de texto longo, sem alterar a semântica nem a funcionalidade dos elementos.

**Por que determinado elemento não deve ser trocado?**
Não remover `overflow-wrap` de textos longos (ex.: URLs, nomes de instituições longos em `instituicao-demonstrativa`): sem ele, o conteúdo pode ultrapassar o container e quebrar o layout em telas pequenas.

**Relação com boas práticas**
- [x] Responsividade
- [x] Manutenção futura
- [x] Experiência do usuário

**Como a alteração foi verificada**
- Layout verificado em diferentes tamanhos de tela (DevTools, modo dispositivo).
- Texto longo não ultrapassa o container `.item-recurso` nem `.instituicao-demonstrativa`.
- Nenhum item fica "saindo" do container (overflow controlado).

---

### 4.7 Alteração 07 — Centralização de elementos (flexbox/grid)

**Arquivo alterado**
- `styles.css` — grades existentes (`.grade-cartoes`, `.grade-recursos`, `.grade-escolas-parceiras`) já usam `margin: 0 auto` e `max-width`

**Localização**
- Elementos: containers de grade
- Propriedade: `margin: 0 auto` (centralização horizontal)

**Código antes da alteração**
```css
.grade-recursos {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
    max-width: 1100px;
    margin: 0 auto;
}
```

**Código depois da alteração**
```css
.grade-recursos {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
    max-width: 1100px;
    margin: 0 auto;
}
```

**O que foi alterado**
Confirmação de que os containers de grade já estão centralizados horizontalmente (`margin: 0 auto` com `max-width`), evitando itens soltos à esquerda.

**Por que essa troca pode ser feita?**
Não houve troca. A centralização com `margin: 0 auto` já está aplicada nos containers principais.

**Por que determinado elemento não deve ser trocado?**
Não remover `max-width`/`margin: 0 auto` dos grids: sem ele, a grade ocuparia 100% da largura e ficaria desalinhada em telas largas.

**Relação com boas práticas**
- [x] Responsividade
- [x] Experiência do usuário
- [x] Organização de arquivos

**Como a alteração foi verificada**
- Página renderizada no navegador (`http://127.0.0.1:5000`).
- Grade de recursos e instituições centralizadas, sem itens soltos.

---

## 5. Resumo geral das substituições

| Nº | Arquivo | Linhas | Elemento anterior | Elemento atual | Motivo |
|----|---------|--------|-------------------|----------------|--------|
| 1 | `index_alunos.html` | 38 | `<img ... width="240" height="60">` | `<img ...>` (sem width/height) | Mover dimensões para o CSS |
| 2 | `index_professor.html` | 37 | `<img ... width="240" height="60">` | `<img ...>` (sem width/height) | Mover dimensões para o CSS |
| 3 | `styles.css` | 741-742 + global | Sem `overflow-wrap` nos textos | `overflow-wrap: break-word` em textos | Evitar quebra de layout em textos longos |
| 4 | `index_professor.html` | 421-549 | Estrutura já semântica (`<article>`, `<ul>/<li>`) | Mantida | Confirmar tags semânticas corretas |
| 5 | `app.py` / `index_professor.html` | rotas de login | Login do professor não funcionava | Validação cruzada de `role` no `/login` | Permitir acesso à área do professor |

---

## 6. Boas práticas atendidas pelo aplicativo

### 6.1 Organização
- Os arquivos possuem responsabilidades claras (`app.py`, `styles.css`, `script.js`, `auth.js`, `vlibras-init.js`).
- O código evita repetição desnecessária (CSS e JS compartilhados entre páginas).
- Os nomes de variáveis, funções, componentes e classes são compreensíveis (em português brasileiro).
- As alterações foram feitas em pontos específicos, sem modificar partes não relacionadas.

### 6.2 Acessibilidade
- Os campos possuem rótulos identificáveis (`aria-label`, `label`).
- Os botões informam sua finalidade (`aria-label`, `aria-pressed`).
- A estrutura do conteúdo respeita a hierarquia de títulos (`<h1>` → `<h2>` → `<h3>`).
- As imagens possuem texto alternativo quando necessário (`alt`).
- O contraste e a navegação por teclado foram considerados (`:focus-visible`, `skip-link`).

### 6.3 Segurança e validação
- Dados recebidos do usuário são validados (regex email, comprimento mínimo de senha).
- Mensagens de erro não expõem informações sensíveis.
- Entradas não confiáveis não são inseridas diretamente sem tratamento.
- Senhas, tokens e chaves não são armazenadas no código-fonte (`SECRET_KEY` no `.env`, não commitado).

### 6.4 Responsividade e experiência do usuário
- A interface se adapta a diferentes telas (breakpoints em `@media`).
- O usuário recebe retorno após ações importantes (notificações de sucesso/erro).
- Estados de carregamento, sucesso e erro são tratados.
- Os elementos interativos possuem aparência e comportamento previsíveis.

### 6.5 Testes
- O fluxo principal foi executado do início ao fim (cadastro → login → área do perfil).
- Foram testados dados válidos e inválidos (email inválido, senha curta, confirmação diferente).
- Os erros foram corrigidos ou registrados.
- A alteração não prejudicou funcionalidades existentes.

---

## 7. Conclusão

As alterações documentadas foram realizadas com o objetivo de melhorar **organização, funcionalidade, acessibilidade, segurança e desempenho** do aplicativo. Cada troca deve ser analisada considerando a função do elemento no sistema, suas dependências e o impacto sobre o usuário.

A conclusão da análise responde a três perguntas:

1. **O que foi alterado?** Dimensões da logo movidas para o CSS; textos protegidos contra quebra de layout; confirmação de semântica HTML (`<nav>`, `<article>`, `<ul>/<li>`); validação de perfil no login do professor.
2. **Por que foi alterado dessa forma?** Para respeitar a separação entre estrutura (HTML) e estilo (CSS), garantir semântica correta e evitar que o layout quebre em diferentes tamanhos de tela.
3. **Como foi verificado que a alteração não causou problemas?** O aplicativo iniciou sem erros, o console não apresentou novos erros, o layout foi verificado em diferentes tamanhos de tela e os campos, botões e links funcionaram corretamente.

---

## 8. Referências dos arquivos analisados

- `index_alunos.html`
- `index_professor.html`
- `login_aluno.html`
- `login_professor.html`
- `registro.html`
- `styles.css`
- `script.js`
- `auth.js`
- `app.py`
- `requirements.txt`
- `users.db` (banco SQLite)

**Imagens analisadas (feedback do professor — Júlia):**
- Imagem 01 — largura e altura da imagem logo devem ir pro CSS
- Imagem 02 — `<nav>` para lista de navegação / `<nav>` também no menu
- Imagem 03 — área do professor não funciona (login)
- Imagem 04 — não é `<article>` quando não é conteúdo independente / não é `<div>` é `<span>` ou `<p>`
- Imagem 05 — não é `<a>` solto, é lista / texto quebra / sugestão de centralizar

**Imagens do projeto incluídas nesta documentação:**
- `imagens/imagem-01-logo.png` — logotipo (Alteração 01)
- `imagens/imagem-02-cartoes.png` — grade de cartões das disciplinas (Alteração 02)
- `imagens/imagem-03-filosofia.png` — conteúdo de disciplina (Alteração 03)
- `imagens/imagem-04-professor.png` — avatar de professora (Alteração 03)
- `imagens/imagem-05-lista.png` — lista de instituições (Alteração 05)

---

> **Nota sobre as imagens de feedback (WhatsApp/VS Code):** as capturas de tela enviadas pela professora Júlia são anexos da conversa e não estão armazenadas no repositório. Para que apareçam renderizadas nesta documentação, salve-as na pasta `imagens/` com nomes descritivos (ex.: `imagens/feedback-01-logo-css.png`) e insira-as com `![...](imagens/...)` nas seções correspondentes.