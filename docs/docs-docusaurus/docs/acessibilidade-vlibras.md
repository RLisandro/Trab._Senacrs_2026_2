---
id: acessibilidade-vlibras
title: Acessibilidade Digital e VLibras
sidebar_position: 3
---

# Acessibilidade Digital e VLibras

Todas as páginas HTML do Horizonte Educacional carregam o script `vlibras-init.js`, garantindo tradução automática de português para Libras sem conflitar com o layout responsivo.

## Práticas implementadas

1. **Widget VLibras flutuante**: inicializado em `index.html`, telas de login, cadastro e portais de alunos e professores.
2. **Navegação por teclado na busca**: suporte completo às teclas `ArrowUp`, `ArrowDown`, `Enter` e `Escape`.
3. **Busca tolerante a acentuação**: normalização Unicode (`NFD`) para localizar tópicos mesmo sem acentos.
4. **Leitura A4 acessível**: textos ampliados com tipografia legível, alto contraste e botão nativo de impressão em PDF.
