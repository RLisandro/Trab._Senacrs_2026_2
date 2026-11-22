---
id: arquitetura-estatica
title: Arquitetura do Site Estático
sidebar_position: 2
---

# Arquitetura do Site Estático

O site funciona diretamente a partir de arquivos estáticos servidos por CDN ou GitHub Pages, sem etapa de compilação no servidor.

## Mapa de arquivos principais

| Arquivo | Função | Observação |
| :--- | :--- | :--- |
| `index.html` | Página inicial de entrada | Redireciona ou dá acesso direto aos portais de Aluno e Professor |
| `login_aluno.html` | Login de estudantes | Inclui preenchimento rápido de conta demo |
| `login_professor.html` | Login docente | Acesso dedicado para docentes |
| `registro.html` | Cadastro de novos usuários | Validação de campos e forma de tratamento |
| `index_alunos.html` | Portal do Aluno | Disciplinas, linha do tempo, busca e catálogo de aulas |
| `index_professor.html` | Portal do Professor | Painel docente com atalho `#linkAreaProfessor` |
| `dados-estaticos.js` | Base demonstrativa | 30 professores + 3 materiais A4 em memória |
| `auth.js` | Sessão client-side | Usa `localStorage` com contas pré-semeadas |
| `script.js` | Interações do portal | Busca sem acento, linha do tempo, modal A4 e exportação HTML |
| `styles.css` | Identidade visual | Bootstrap 5 + tipografia acadêmica + folha A4 para impressão |
| `.nojekyll` | Flag do GitHub Pages | Garante entrega fiel dos arquivos sem processamento Jekyll |

## Contas demonstrativas pré-configuradas

```text
Aluno(a):    aluno@horizonteeducacional.edu.br   |  Senha: Aluno@1234
Professor:   prof@horizonteeducacional.edu.br    |  Senha: Prof@1234
```

Também é possível entrar diretamente pelos links `index_alunos.html?demo=1` e `index_professor.html?demo=1`.
