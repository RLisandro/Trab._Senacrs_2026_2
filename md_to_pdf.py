#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Converte o arquivo DESVENDANDO_HTML_CSS_JAVASCRIPT.md para PDF
Usa markdown + reportlab (já disponível no projeto)
"""
import markdown
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, Preformatted
from reportlab.lib.colors import HexColor, black, white, grey
from reportlab.lib import colors
import re
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MD_FILE = os.path.join(BASE_DIR, 'DESVENDANDO_HTML_CSS_JAVASCRIPT.md')
PDF_FILE = os.path.join(BASE_DIR, 'DESVENDANDO_HTML_CSS_JAVASCRIPT.pdf')

# Ler o markdown
with open(MD_FILE, 'r', encoding='utf-8') as f:
    md_content = f.read()

# Criar PDF
doc = SimpleDocTemplate(
    PDF_FILE,
    pagesize=A4,
    rightMargin=20*mm,
    leftMargin=20*mm,
    topMargin=20*mm,
    bottomMargin=20*mm,
    title='Desvendando HTML, CSS e JavaScript',
    author='Educação é Mais'
)

styles = getSampleStyleSheet()

# Estilos customizados
styles.add(ParagraphStyle(
    name='CustomTitle', parent=styles['Title'],
    fontSize=22, textColor=HexColor('#1e5d63'),
    spaceAfter=16, alignment=TA_CENTER, fontName='Helvetica-Bold'
))

styles.add(ParagraphStyle(
    name='CustomH1', parent=styles['Heading1'],
    fontSize=18, textColor=HexColor('#1e5d63'),
    spaceBefore=20, spaceAfter=10, fontName='Helvetica-Bold',
))

styles.add(ParagraphStyle(
    name='CustomH2', parent=styles['Heading2'],
    fontSize=15, textColor=HexColor('#285b49'),
    spaceBefore=16, spaceAfter=8, fontName='Helvetica-Bold',
))

styles.add(ParagraphStyle(
    name='CustomH3', parent=styles['Heading3'],
    fontSize=12, textColor=HexColor('#c46243'),
    spaceBefore=12, spaceAfter=6, fontName='Helvetica-Bold',
))

styles.add(ParagraphStyle(
    name='CustomH4', parent=styles['Heading4'],
    fontSize=11, textColor=HexColor('#c46243'),
    spaceBefore=10, spaceAfter=4, fontName='Helvetica-Bold',
))

styles.add(ParagraphStyle(
    name='CustomBody', parent=styles['Normal'],
    fontSize=10, leading=14, alignment=TA_JUSTIFY,
    spaceAfter=6, fontName='Helvetica',
))

styles.add(ParagraphStyle(
    name='CustomCode', parent=styles['Code'],
    fontSize=8, leading=10, fontName='Courier',
    backColor=HexColor('#f5f5f5'), borderWidth=0.5,
    borderColor=HexColor('#ddd'), borderPadding=4, spaceAfter=8,
))

styles.add(ParagraphStyle(
    name='CustomBullet', parent=styles['Normal'],
    fontSize=10, leading=14, leftIndent=20,
    bulletIndent=8, spaceAfter=3, fontName='Helvetica',
))

styles.add(ParagraphStyle(
    name='TableHeader', parent=styles['Normal'],
    fontSize=8, leading=10, fontName='Helvetica-Bold',
    textColor=white, alignment=TA_CENTER,
))

styles.add(ParagraphStyle(
    name='TableCell', parent=styles['Normal'],
    fontSize=7.5, leading=9.5, fontName='Helvetica',
    alignment=TA_LEFT,
))

# Funções auxiliares
def escape_html(text):
    return (text
        .replace('&', '&amp;')
        .replace('<', '&lt;')
        .replace('>', '&gt;')
        .replace('"', '&quot;')
        .replace("'", '&apos;'))

def process_inline(text):
    """Processa formatação inline: **bold**, *italic*, `code`"""
    text = escape_html(text)
    text = re.sub(r'`([^`]+)`', r'<font face="Courier" backColor="#f0f0f0">\1</font>', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', text)
    text = re.sub(r'\*([^*]+)\*', r'<i>\1</i>', text)
    return text

def add_para(text, style='CustomBody'):
    if not text.strip():
        return Spacer(1, 3)
    return Paragraph(process_inline(text), styles[style])

def add_code(code_text):
    code_text = escape_html(code_text)
    return Preformatted(code_text, styles['CustomCode'])

# ============================================================
# PARSE MARKDOWN MANUALMENTE (mais confiável)
# ============================================================
lines = md_content.split('\n')
story = []

# --- CAPA ---
story.append(Spacer(1, 60*mm))
story.append(Paragraph('Desvendando o HTML, CSS e JavaScript', styles['CustomTitle']))
story.append(Spacer(1, 10*mm))
story.append(Paragraph('<b>Guia Didatico - Projeto Educacao e Mais</b>', styles['CustomBody']))
story.append(Spacer(1, 8*mm))
story.append(Paragraph('Referencia completa de tags, IDs, classes, seletores CSS e funcoes JavaScript<br/>com numeros de linha exatos dos arquivos do projeto.', styles['CustomBody']))
story.append(Spacer(1, 30*mm))
story.append(Paragraph('<i>Dezembro 2026</i>', styles['CustomBody']))
story.append(PageBreak())

# --- SUMÁRIO ---
story.append(Paragraph('Sumario', styles['CustomH1']))
story.append(Spacer(1, 6*mm))
toc_items = [
    '1. Estrutura dos Arquivos Analisados',
    '2. PARTE 1 - HTML: Tags, IDs, Classes e Atributos',
    '3. PARTE 2 - CSS: Seletores, Variaveis, Componentes',
    '4. PARTE 3 - JavaScript: Funcoes, Eventos, APIs',
    '5. PARTE 4 - Como Tudo se Conecta (Fluxo de Dados)',
    '6. PARTE 5 - Dicionario Rapido: Tag/ID/Classe -> Onde Esta',
    '7. PARTE 6 - Exercicios Sugeridos para Sala de Aula',
    '8. Referencias Rapidas',
]
for item in toc_items:
    story.append(Paragraph(item, styles['CustomBody']))
story.append(PageBreak())

# --- PROCESSAR LINHA A LINHA ---
i = 0
in_code_block = False
code_buffer = []
in_table = False
table_buffer = []

def flush_code():
    global code_buffer, in_code_block, story
    if code_buffer:
        story.append(add_code('\n'.join(code_buffer)))
        story.append(Spacer(1, 6))
        code_buffer = []
    in_code_block = False

def flush_table():
    global table_buffer, in_table, story
    if table_buffer:
        try:
            table_data = []
            for row in table_buffer:
                cells = [c.strip() for c in row.split('|') if c.strip() != '']
                if cells:
                    table_data.append([Paragraph(process_inline(c), styles['TableCell']) for c in cells])
            if table_data:
                ncols = len(table_data[0])
                col_w = (A4[0] - 40*mm) / ncols
                t = Table(table_data, colWidths=[col_w]*ncols)
                t.setStyle(TableStyle([
                    ('BACKGROUND', (0,0), (-1,0), HexColor('#1e5d63')),
                    ('TEXTCOLOR', (0,0), (-1,0), white),
                    ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
                    ('FONTSIZE', (0,0), (-1,0), 8),
                    ('BOTTOMPADDING', (0,0), (-1,0), 5),
                    ('TOPPADDING', (0,0), (-1,0), 5),
                    ('BACKGROUND', (0,1), (-1,-1), HexColor('#fafafa')),
                    ('GRID', (0,0), (-1,-1), 0.5, HexColor('#ddd')),
                    ('VALIGN', (0,0), (-1,-1), 'TOP'),
                    ('LEFTPADDING', (0,0), (-1,-1), 3),
                    ('RIGHTPADDING', (0,0), (-1,-1), 3),
                ]))
                story.append(t)
                story.append(Spacer(1, 6))
        except Exception as e:
            # Se falhar tabela, renderiza como texto
            for row in table_buffer:
                story.append(add_para(row))
        table_buffer = []
    in_table = False

while i < len(lines):
    line = lines[i]
    stripped = line.strip()
    
    # --- Code block ---
    if stripped.startswith('```'):
        if not in_code_block:
            flush_table()
            in_code_block = True
            code_buffer = []
        else:
            flush_code()
        i += 1
        continue
    
    if in_code_block:
        code_buffer.append(line)
        i += 1
        continue
    
    # --- Table detection ---
    # Linha com | e pelo menos 2 pipes (não header separator)
    if '|' in stripped and stripped.count('|') >= 2 and not stripped.startswith('|---'):
        if not in_table:
            flush_code()
            in_table = True
            table_buffer = []
        table_buffer.append(line)
        i += 1
        continue
    
    # Header separator |---|---| -> parte da tabela
    if in_table and re.match(r'^\|?\s*:?-+:?\s*\|', stripped):
        table_buffer.append(line)
        i += 1
        continue
    
    # Fim de tabela
    if in_table and ('|' not in stripped or stripped.count('|') < 2):
        flush_table()
        # não continue, processa esta linha normalmente
    
    # --- Headers ---
    h_match = re.match(r'^(#{1,6})\s+(.+)$', stripped)
    if h_match:
        flush_table()
        level = len(h_match.group(1))
        title = h_match.group(2)
        if level == 1:
            story.append(Paragraph(title, styles['CustomH1']))
        elif level == 2:
            story.append(Paragraph(title, styles['CustomH2']))
        elif level == 3:
            story.append(Paragraph(title, styles['CustomH3']))
        elif level >= 4:
            story.append(Paragraph(title, styles['CustomH4']))
        story.append(Spacer(1, 3))
        i += 1
        continue
    
    # --- Horizontal rule ---
    if re.match(r'^[-*_]{3,}$', stripped):
        flush_table()
        story.append(Spacer(1, 8))
        i += 1
        continue
    
    # --- List items ---
    if stripped.startswith('- ') or stripped.startswith('* '):
        flush_table()
        bullet = stripped[2:]
        story.append(Paragraph(f'\u2022 {process_inline(bullet)}', styles['CustomBullet']))
        i += 1
        continue
    
    # --- Numbered list ---
    if re.match(r'^\d+\.\s+', stripped):
        flush_table()
        num_text = re.sub(r'^\d+\.\s+', '', stripped)
        story.append(Paragraph(f'{process_inline(num_text)}', styles['CustomBullet']))
        i += 1
        continue
    
    # --- Blockquote ---
    if stripped.startswith('> '):
        flush_table()
        quote = stripped[2:]
        story.append(Paragraph(f'<i>{process_inline(quote)}</i>', styles['CustomBody']))
        i += 1
        continue
    
    # --- Empty line ---
    if not stripped:
        story.append(Spacer(1, 3))
        i += 1
        continue
    
    # --- Paragraph normal ---
    flush_table()
    story.append(add_para(line))
    i += 1

# Flush final
flush_code()
flush_table()

# --- BUILD ---
doc.build(story)
print(f'[OK] PDF gerado: {PDF_FILE}')
print(f'[INFO] Tamanho: {os.path.getsize(PDF_FILE) / 1024:.1f} KB')