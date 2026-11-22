---
id: intro
title: Horizonte Educacional
sidebar_position: 1
slug: /
---

# Horizonte Educacional

Portal educacional dedicado ao apoio de estudantes do **Ensino Fundamental II**, **Ensino Médio** e **EJA** nas áreas de **História**, **Filosofia**, **Sociologia** e **Geografia Humana**, além de catálogo demonstrativo de aulas particulares e área docente.

## O que mudou na versão estática para GitHub Pages

O projeto original combinava HTML/CSS/JS com servidor Flask e banco SQLite. Para publicação direta e gratuita no **GitHub Pages**, toda a aplicação foi convertida para uma arquitetura **100% client-side**:

- **Porta de entrada única (`index.html`)**: seleção rápida entre Portal do Aluno, Portal do Professor e acesso demonstrativo em 1 clique.
- **Autenticação local (`auth.js`)**: cadastro, login e saudação personalizada via `localStorage` (`horizonte_usuarios_v1` e `horizonte_sessao_v1`), sem dependência de backend Python.
- **Catálogo e materiais (`dados-estaticos.js`)**: 30 perfis docentes demonstrativos com retratos correspondentes em `img_prof/` e apostilas em formato A4 exportáveis offline.
- **Acessibilidade em Libras (`vlibras-init.js`)**: tradutor VLibras integrado em todas as páginas HTML.
- **Caminhos relativos**: compatível com subdiretórios do GitHub Pages (`https://seu-usuario.github.io/trabalho_senacrs_2026_2/`).

## Endereços após o deploy

- **Portal Estático**: `https://seu-usuario.github.io/trabalho_senacrs_2026_2/`
- **Documentação Docusaurus**: `https://seu-usuario.github.io/trabalho_senacrs_2026_2/documentacao/`
