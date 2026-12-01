# 📄 Geração do PDF a partir do README

Este documento descreve a regra de construção do `README.pdf` a partir do `README.md`.

## Por que não é gerado diretamente do Markdown

O VS Code desta máquina não possui uma extensão de PDF instalada (apenas Python, Pylance, SSH e debug). Por isso o fluxo utilizado é:

```
README.md  →  HTML estilizado  →  PDF (via Edge headless)
```

## Ferramentas necessárias

- **Python 3** com a biblioteca `markdown` instalada:
  ```powershell
  python -m pip install markdown
  ```
- **Microsoft Edge** instalado (para gerar o PDF headless).

## Arquivos envolvidos

| Arquivo | Função |
|---------|--------|
| `README.md` | Fonte em Markdown (capítulo, seções, tabelas, imagens). |
| `gerar-pdf.py` | Converte o Markdown em HTML com layout de impressão (A4, capa, sumário, estilos). |
| `gerar-pdf.bat` | Executa o Edge headless para transformar o HTML em PDF. |
| `README.html` | Arquivo intermediário (gerado e removido automaticamente). |
| `README.pdf` | Saída final na raiz do projeto. |

## Como regenerar o PDF (passo a passo)

1. Certifique-se de que o `README.md` está atualizado na raiz do projeto.
2. Execute o script Python para gerar o HTML:
   ```powershell
   python gerar-pdf.py
   ```
3. Execute o script batch para gerar o PDF:
   ```powershell
   gerar-pdf.bat
   ```
4. O arquivo `README.pdf` será criado/atualizado na raiz do projeto.
5. O `README.html` é removido automaticamente após a geração.

## Visualização

O VS Code não renderiza PDF nativamente. Abra o `README.pdf` com:

- Microsoft Edge / Google Chrome, ou
- Adobe Acrobat Reader, ou
- Instale a extensão **`tomoki1207.pdf`** no VS Code para abri-lo dentro do editor.

## Conteúdo do README.pdf

- Capa com nome do projeto ("Educação é Mais") e metadados.
- Sumário numerado.
- Todas as seções do `README.md` (objetivo, identificação, alterações, boas práticas, conclusão, referências).
- Imagens embutidas nas seções de alterações.
- Rodapé com numeração de páginas e cabeçalho com versão.

## Automação futura

Os scripts `gerar-pdf.py` e `gerar-pdf.bat` podem ser reutilizados sempre que o `README.md` for alterado. Basta executar os dois comandos acima novamente.
