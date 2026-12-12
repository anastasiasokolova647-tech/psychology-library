"""Check that the December seminar can be followed from search cards and back."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re

root = Path('materials/lectures/2026-12-12')
page = Path('index.html').read_text()
docs = json.loads(re.search(r'const docs=(.*?);\nconst topics=', page, re.S)[1])
doc_ids = {doc['id'] for doc in docs}


class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == 'article':
            self.ids.append(data['id'])
        if tag == 'a':
            self.links.append(data['href'])


cards = Cards()
cards.feed((root / 'index.html').read_text())
assert len(cards.ids) == len(set(cards.ids)) == 10
for href in cards.links:
    if href.startswith('https://'):
        continue
    path, _, anchor = href.partition('#')
    if not path:
        assert anchor in cards.ids, href
    else:
        assert (root / path).exists(), href
        if anchor.startswith('note='):
            assert anchor[5:] in doc_ids, href
supplements = Path('issue1-sources.js').read_text()
assert set(re.findall(r'2026-12-12/index\.html#([\w-]+)', supplements)) == set(cards.ids)
assert any(link.endswith('#note=dec09-stb') for link in cards.links)
sw = Path('sw.js').read_text()
for name in ('notes.md', 'index.html'):
    assert f'./{root}/{name}' in sw
print('PASS: 10 unique lecture cards, valid anchors, reverse links and offline assets.')
