import pathlib
import re

root = pathlib.Path(r'h:\Projects\beatwave-3d-redesign')
skip_names = {'googleadf93267f7b41002.html', 'console.html', 'index.html'}

wired = 0
for html_path in sorted(root.rglob('*.html')):
    if 'node_modules' in html_path.parts or 'beatwave3d' in html_path.parts:
        continue
    if html_path.name in skip_names:
        continue

    rel = html_path.relative_to(root)
    prefix = '../' * (len(rel.parts) - 1)
    text = html_path.read_text(encoding='utf-8')
    orig = text

    # Update page-transitions.js cache-bust to v2
    text = re.sub(r'page-transitions\.js(\?v=\d+)?', 'page-transitions.js?v=2', text)

    # Inject site-shell.css and site-shell.js once before </head>
    if 'site-shell.js' not in text:
        head_close = text.find('</head>')
        if head_close != -1:
            inject = (
                f'<link rel="stylesheet" href="{prefix}beatwave3d/site-shell.css?v=1">\n'
                f'<script src="{prefix}beatwave3d/site-shell.js?v=1" defer></script>\n'
            )
            text = text[:head_close] + inject + text[head_close:]

    # Fix any stray /feature.html or ./feature.html -> features.html
    text = re.sub(r'href="(?:\./|/)?feature(?:\.html)?"', f'href="{prefix}features.html"', text)

    if text != orig:
        html_path.write_text(text, encoding='utf-8')
        wired += 1
        print(f'Updated: {rel}')

print(f'Total HTML files updated with site shell & route fixes: {wired}')
