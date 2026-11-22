---
id: deploy-github-pages
title: Deploy no GitHub Pages
sidebar_position: 4
---

# Deploy no GitHub Pages

O repositório já inclui o workflow `.github/workflows/deploy-pages.yml` configurado para publicação automática a cada `push` na branch `main`.

## Passo a passo inicial

1. Crie um repositório no GitHub chamado `trabalho_senacrs_2026_2`.
2. Envie os arquivos deste pacote para a branch `main`.
3. No GitHub, acesse **Settings > Pages**.
4. Em **Build and deployment > Source**, selecione **GitHub Actions**.
5. Aguarde a execução do workflow **Deploy Horizonte Educacional**.

## Desenvolvimento local da documentação

```bash
cd docs-docusaurus
npm install
npm start
```

Para gerar o build de produção localmente:

```bash
npm run build
npm run serve
```
