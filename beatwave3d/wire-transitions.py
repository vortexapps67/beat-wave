import pathlib

root = pathlib.Path(r'h:\Projects\beatwave-3d-redesign')
skip_names = {'googleadf93267f7b41002.html', 'developers.html', 'index.html'}

wired = 0
for html_path in sorted(root.rglob('*.html')):
    if 'node_modules' in html_path.parts or 'beatwave3d' in html_path.parts:
        continue
    if html_path.name in skip_names:
        continue

    rel = html_path.relative_to(root)
    prefix = '../' * (len(rel.parts) - 1)
    css_tag = f'<link rel="stylesheet" href="{prefix}beatwave3d/page-transitions.css?v=1">'
    js_tag = f'<script src="{prefix}beatwave3d/page-transitions.js?v=1" defer></script>'

    text = html_path.read_text(encoding='utf-8')
    if 'page-transitions.js' in text:
        continue

    head_close = text.find('</head>')
    if head_close == -1:
        continue

    new_text = text[:head_close] + f'\n{css_tag}\n{js_tag}\n' + text[head_close:]
    html_path.write_text(new_text, encoding='utf-8')
    wired += 1
    print(f'Wired transitions: {rel}')

print(f'Total additional HTML pages wired: {wired}')
