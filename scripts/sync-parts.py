#!/usr/bin/env python3
"""header.html / footer.html（部品の正本）を index.html へ静的に埋め込む。
使い方: python3 scripts/sync-parts.py
index.html 内の <!-- parts:header --> ... <!-- /parts:header --> の間を部品ファイルの内容で置き換える。
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

def read(p):
    return (ROOT / p).read_bytes().decode('utf-8')

def region_re(name):
    return re.compile(r'(<!-- parts:' + name + r' -->\r?\n).*?(\r?\n<!-- /parts:' + name + r' -->)', re.S)

def main():
    idx = read('index.html')
    nl = '\r\n' if '\r\n' in idx else '\n'
    for name, part in [('header', 'header.html'), ('footer', 'footer.html')]:
        content = read(part).replace('\r\n', '\n').strip('\n')
        if nl == '\r\n':
            content = content.replace('\n', '\r\n')
        pat = region_re(name)
        if pat.search(idx):
            idx = pat.sub(lambda m: m.group(1) + content + m.group(2), idx, count=1)
        else:
            # 初回: プレースホルダを置き換える
            ph = f'<div id="{name}-placeholder"></div>'
            assert ph in idx, f'placeholder not found: {name}'
            block = f'<!-- parts:{name} -->{nl}{content}{nl}<!-- /parts:{name} -->'
            idx = idx.replace(ph, block, 1)
        print(f'{name}: synced from {part}')
    (ROOT / 'index.html').write_bytes(idx.encode('utf-8'))

if __name__ == '__main__':
    main()
