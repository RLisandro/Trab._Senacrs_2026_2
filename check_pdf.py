import fitz  # pymupdf
doc = fitz.open('DESVENDANDO_HTML_CSS_JAVASCRIPT.pdf')
print(f'Pages: {doc.page_count}')
for i, page in enumerate(doc):
    text = page.get_text()
    print(f'--- Page {i+1} ({len(text)} chars) ---')
    print(text[:300])
    print('...')
    print()