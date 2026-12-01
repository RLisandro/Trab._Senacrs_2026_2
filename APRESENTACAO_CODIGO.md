# 📋 Como mostrar o código HTML e CSS ao professor

> Guia prático para apresentar o código sem precisar decorar nada.  
> Estratégia: **mostre o site funcionando → aponte o trecho de código → explique em 1 frase.**

---

## 🛠️ Prepare o ambiente (faça antes de chegar)

| Janela | O que abrir |
|---|---|
| **Navegador** | `http://127.0.0.1:5000` com o site funcionando |
| **VS Code** | `index_alunos.html` e `styles.css` lado a lado |
| **DevTools** | `F12` → aba *Elements* |

> Coloque o VS Code e o navegador lado a lado na tela — assim o professor vê o visual e o código ao mesmo tempo.

---

## 🗺️ Roteiro passo a passo

### PASSO 1 — Mostre a estrutura do arquivo HTML

**Abra `index_alunos.html` no VS Code e mostre o esqueleto:**

```html
<!DOCTYPE html>          ← diz ao navegador que é HTML5
<html lang="pt-BR">      ← idioma da página (acessibilidade e SEO)
  <head>                 ← configurações invisíveis (título, CSS, fontes)
  <body>                 ← tudo que o usuário vê
    <header>             ← cabeçalho fixo no topo
    <main>               ← conteúdo principal
    <footer>             ← rodapé
```

**Fale:** *"O HTML organiza a página em blocos. Cada tag tem uma função específica — o `<header>` é o cabeçalho, o `<main>` é o conteúdo e o `<footer>` é o rodapé. Usar as tags certas é o que chamamos de HTML semântico."*

---

### PASSO 2 — Cabeçalho fixo

**No VS Code, aponte o bloco do `<header>`:**
```html
<header>
  <div id="cabecalho">
    <div id="logo"> ... </div>
    <nav class="barra-navegacao"> ... </nav>
    <div class="acoes-cabecalho"> ... </div>
  </div>
</header>
```

**No `styles.css`, aponte:**
```css
header {
    position: sticky;   /* fica fixo enquanto o usuário rola */
    top: 0;
    z-index: 1000;      /* fica na frente de tudo */
}
```

**Demonstre no navegador:** role a página → o cabeçalho acompanha.

**Fale:** *"`position: sticky` faz o cabeçalho grudar no topo da tela enquanto o usuário rola a página. O `z-index` garante que ele apareça na frente de outros elementos."*

---

### PASSO 3 — Menu e links de navegação

**No VS Code, aponte a `<nav>`:**
```html
<nav class="barra-navegacao">
  <ul class="menu-links">
    <li><a href="#historia"> História </a></li>
    <li><a href="#filosofia"> Filosofia </a></li>
  </ul>
</nav>
```

**No CSS, aponte:**
```css
.menu-links a:hover {
    background: rgba(255,255,255,0.12);  /* destaca ao passar o mouse */
}
```

**Demonstre:** clique em "História" → rola suavemente para a seção.

**Fale:** *"Os links usam `href="#historia"` — o `#` indica uma âncora dentro da mesma página. O `scroll-behavior: smooth` no CSS faz a rolagem ser suave."*

---

### PASSO 4 — Variáveis CSS (a grande sacada)

**No `styles.css`, vá para o topo — bloco `:root`:**
```css
:root {
    --cor-primaria:    #285b49;   /* verde escuro */
    --cor-secundaria:  #3498db;   /* azul */
    --sombra-media:    0 8px 24px ...;
    --transicao:       0.3s ease;
}
```

**Demonstre no DevTools:**  
`F12` → selecione `<html>` → em *Styles* aparecem as variáveis → mude `--cor-primaria` para vermelho → toda a página muda.

**Fale:** *"Variáveis CSS funcionam como configurações globais. Se o cliente mudar a cor principal do site, altero só essa linha e muda tudo — botões, links, destaques. Sem precisar procurar cor por cor no arquivo."*

---

### PASSO 5 — Cartões das disciplinas (CSS Grid)

**No VS Code, aponte a `.grade-cartoes`:**
```html
<div class="grade-cartoes">
  <div class="cartao" id="historia"> ... </div>
  <div class="cartao" id="filosofia"> ... </div>
  <div class="cartao" id="sociologia"> ... </div>
  <div class="cartao" id="geografia"> ... </div>
</div>
```

**No CSS, aponte:**
```css
.grade-cartoes {
    display: grid;
    grid-template-columns: repeat(2, 1fr);  /* 2 colunas iguais */
    gap: 1.75rem;
}
.cartao:hover {
    transform: translateY(-6px);    /* sobe ao passar o mouse */
    box-shadow: var(--sombra-grande);
}
```

**Demonstre:** passe o mouse sobre os cartões → eles sobem.

**Fale:** *"CSS Grid cria grades de linhas e colunas. `repeat(2, 1fr)` cria 2 colunas de tamanho igual. O efeito de levantar o cartão usa `transform` — é CSS puro, sem JavaScript."*

---

### PASSO 6 — Responsividade (tela de celular)

**No CSS, aponte o bloco `@media`:**
```css
@media (max-width: 768px) {
    .grade-cartoes {
        grid-template-columns: 1fr;  /* 1 coluna só */
    }
    .barra-navegacao { display: none; }    /* menu some */
    .botao-menu-celular { display: flex; } /* hambúrguer aparece */
}
```

**Demonstre no DevTools:**  
`Ctrl + Shift + M` → escolha "iPhone 14" → veja o layout mudar.

**Fale:** *"`@media` detecta o tamanho da tela. Abaixo de 768px — tamanho de celular — os cartões ficam em 1 coluna e o menu hambúrguer substitui a barra de navegação. Isso é design responsivo."*

---

### PASSO 7 — Folha de leitura em formato A4

**No VS Code, aponte o `<article class="pagina-leitura">`**

**No CSS:**
```css
.pagina-leitura {
    width: min(100%, 210mm);  /* largura máxima = folha A4 real */
    min-height: 297mm;        /* altura mínima = folha A4 real */
    padding: 20mm;            /* margens de impressão */
    font-size: 12pt;          /* tamanho padrão de impressão */
}
```

**Demonstre:** clique em um tópico (ex: "História Antiga") → texto aparece na folha → clique "Imprimir" → só a folha aparece na pré-visualização.

**Fale:** *"O CSS usa milímetros (`mm`) e pontos (`pt`) — unidades de impressão. A `@media print` esconde cabeçalho, rodapé e menus na hora de imprimir, deixando só o texto, como uma folha de papel."*

---

### PASSO 8 — Acessibilidade

**No VS Code, mostre atributos `aria-` nos elementos:**
```html
<input aria-label="Campo de busca"
       role="combobox"
       aria-expanded="false"
       aria-controls="resultadosBusca">

<button aria-label="Abrir menu" aria-expanded="false">

<a aria-label="Ir para o início">
```

**No CSS:**
```css
:focus-visible {
    outline: 3px solid var(--cor-secundaria);
    outline-offset: 3px;
}
```

**Fale:** *"Os atributos `aria-` informam para leitores de tela o que cada elemento faz — essencial para usuários com deficiência visual. O `:focus-visible` mostra um contorno azul ao navegar com teclado. O site também tem VLibras integrado para Libras."*

---

### PASSO 9 — Formulário de Login

**Abra `login_aluno.html`:**
```html
<form id="formularioLogin">
  <input type="email" id="email" required>
  <input type="password" id="senha" required minlength="8">
  <button type="submit">Entrar</button>
</form>
```

**No CSS:**
```css
.caixa-autenticacao {
    background: white;
    border-radius: 12px;
    box-shadow: var(--sombra-grande);  /* sombra da caixinha */
}
input:focus {
    border-color: var(--cor-secundaria);  /* borda azul ao digitar */
}
```

**Fale:** *"`type="email"` faz o navegador validar o formato do e-mail automaticamente. O `required` impede o envio sem preencher. O `minlength="8"` exige ao menos 8 caracteres na senha — tudo isso é validação do próprio HTML5."*

---

## 💡 Dicas para não travar

|  Perguntas prováveis ... | Você responde... |
|---|---|
| "Como você aprendeu isso?" | *"Estudei as documentações e fui testando cada funcionalidade"* |
| "Por que usou Flask?" | *"É um framework Python simples, ideal para projetos acadêmicos locais"* |
| "O que é uma variável CSS?" | *"É como uma configuração global — defino a cor uma vez e uso em todo o site"* |
| "O que é responsivo?" | *"O layout se adapta ao tamanho da tela — funciona no celular, tablet e PC"* |
| "O que é acessibilidade?" | *"Recursos que permitem pessoas com deficiência usar o site — como os atributos `aria-` e o VLibras"* |
| Algo que você não sabe | *"Essa parte foi gerada com apoio de IA — posso explicar o que faz, mas o detalhe técnico está no código comentado"* |

---

## ✅ Checklist antes da apresentação

- [ ] Servidor rodando: `.\.venv\Scripts\python.exe .\app.py`
- [ ] Site aberto em `http://127.0.0.1:5000`
- [ ] VS Code com `index_alunos.html` e `styles.css` lado a lado
- [ ] DevTools (`F12`) aberto na aba *Elements*
- [ ] Conta de teste cadastrada para mostrar o login
- [ ] Este arquivo aberto como cola 😄
