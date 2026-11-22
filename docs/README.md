# Horizonte Educacional

Portal educacional estático de **História**, **Filosofia**, **Sociologia** e **Geografia Humana**, estruturado em **HTML5, CSS3 e JavaScript puros** com documentação técnica em **Docusaurus v3** e publicação automatizada no **GitHub Pages**.

---

## 1. Links do Projeto (após o deploy)

- **Portal Estático (Entrada, Alunos e Professores)**: https://seu-usuario.github.io/trabalho_senacrs_2026_2/
- **Documentação Técnica (Docusaurus)**: https://seu-usuario.github.io/trabalho_senacrs_2026_2/documentacao/

---

## 2. Passo a Passo para Fazer o Deploy no GitHub Pages

### Passo 1 — Criar o repositório no GitHub
1. Acesse [github.com/new](https://github.com/new).
2. Defina o nome do repositório como **`trabalho_senacrs_2026_2`** (público ou privado, conforme seu plano).
3. **Não** marque "Add a README file" nem ".gitignore" (este pacote já contém ambos configurados).
4. Clique em **Create repository**.

### Passo 2 — Enviar os arquivos para a branch `main`
Abra o terminal (PowerShell, CMD ou Git Bash) dentro da pasta extraída do projeto e execute:

```bash
git init
git add .
git commit -m "Deploy inicial Horizonte Educacional"
git branch -M main
git remote add origin https://github.com/seu-usuario/trabalho_senacrs_2026_2.git
git push -u origin main
```

> **Dica:** Caso peça login no GitHub pelo terminal, utilize seu usuário e um **Personal Access Token (PAT)** ou faça login via **GitHub CLI (`gh auth login`)** / **GitHub Desktop**.

### Passo 3 — Ativar o GitHub Pages via GitHub Actions
1. No repositório no GitHub, clique na aba **Settings** (Configurações).
2. No menu lateral esquerdo, clique em **Pages**.
3. Em **Build and deployment > Source**, selecione **GitHub Actions** (não use "Deploy from a branch").
4. Vá até a aba **Actions** no topo do repositório para acompanhar o workflow **`deploy-pages.yml`**.
5. Assim que o status ficar verde, o link público aparecerá no próprio resumo do workflow e em **Settings > Pages**.

---

## 3. Acesso Demonstrativo ao Portal (100% Client-Side)

Esta versão não precisa de Python, Flask nem banco SQLite em produção. O login, o cadastro e os dados demonstrativos funcionam diretamente no navegador (`localStorage`):

| Perfil | E-mail demonstrativo | Senha | Atalho direto |
| :--- | :--- | :--- | :--- |
| **Aluno(a)** | `aluno@horizonteeducacional.edu.br` | `Aluno@1234` | `index_alunos.html?demo=1` |
| **Professor(a)** | `prof@horizonteeducacional.edu.br` | `Prof@1234` | `index_professor.html?demo=1` |

### Recursos incluídos no site estático
- **Página inicial (`index.html`)**: porta de entrada unificada para os portais de Alunos e Professores.
- **Busca inteligente**: pesquisa sem acento em disciplinas, tópicos, recursos e Linha do Tempo (com navegação por teclado `↑`, `↓`, `Enter`, `Esc`).
- **Leituras ampliadas em formato A4**: visualização e exportação offline em HTML ou impressão em PDF pelo navegador.
- **Catálogo de aulas particulares**: 30 perfis docentes demonstrativos com retratos correspondentes em `img_prof/`.
- **Acessibilidade VLibras**: widget oficial integrado em todas as páginas HTML.

---

## 4. Estrutura de Pastas

```text
trabalho_senacrs_2026_2/
├── .github/workflows/deploy-pages.yml   # Publicação automática no GitHub Pages
├── .gitignore                           # Arquivos ignorados pelo Git
├── README.md                            # Este guia de deploy e operação
├── site/                                # Portal estático (HTML, CSS, JS, imagens)
│   ├── index.html
│   ├── index_alunos.html
│   ├── index_professor.html
│   ├── login_aluno.html / login_professor.html / registro.html
│   ├── auth.js / script.js / dados-estaticos.js / vlibras-init.js
│   ├── styles.css
│   ├── .nojekyll
│   ├── imagem/
│   └── img_prof/
└── docs-docusaurus/                     # Documentação em Docusaurus v3
    ├── docusaurus.config.ts
    ├── sidebars.ts
    ├── package.json
    ├── static/img/logotipo.png
    ├── src/css/custom.css
    └── docs/
```

---

## 5. Testando Localmente Antes do Push

### Testar o Site Estático localmente
Você pode abrir um servidor estático simples na pasta `site/`:

```bash
npx serve site
```
### Rodar a Documentação Docusaurus localmente (Node.js 20+)

```bash
cd docs-docusaurus
npm install
npm start
```

Para validar a geração de produção antes de enviar ao GitHub:

```bash
npm run build
npm run serve
```

---

## 6. Solução de Problemas Comuns

- **Erro 404 ou página em branco no GitHub Pages**: confirme em **Settings > Pages** se a origem está em **GitHub Actions** (e não "Deploy from a branch").
- **CSS ou imagens não carregam na subpasta**: verifique se `url` (`https://seu-usuario.github.io`) e `baseUrl` (`/trabalho_senacrs_2026_2/documentacao/`) em `docusaurus.config.ts` correspondem ao nome exato do seu repositório.
- **Permissão negada no workflow do Actions**: acesse **Settings > Actions > General > Workflow permissions** e garanta que **Read and write permissions** esteja habilitado.

---

*© 2026 Horizonte Educacional — Projeto educacional.*
