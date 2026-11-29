const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFileSync, existsSync } = require('node:fs');
const vm = require('node:vm');

const read = file => readFileSync(file, 'utf8');
const base = file => execFileSync('git', ['show', '4a41955:' + file], {
  encoding: 'utf8', maxBuffer: 5_000_000
});
const catalog = page => JSON.parse(page.match(/const docs=(.*?);\nconst topics=/s)[1]);
function records(...scripts) {
  const result = {};
  vm.runInNewContext(scripts.join('\n') + '\n' +
    'Object.assign(this, { metadata: clientRequests, editorial: editorialRecords, score: requestSearchScore });', result);
  return result;
}

const previous = catalog(base('index.html'));
const current = catalog(read('index.html'));
const old = records(base('client-requests.js'), base('editorial.js'), read('search.js'));
const now = records(read('client-requests.js'), read('editorial.js'), read('search.js'));
assert.deepEqual(current.slice(0, previous.length), previous);
assert.equal(current.length, 415);
assert.equal(new Set(current.map(card => card.topic)).size, 25);
const byId = new Map(current.map(card => [card.id, card]));
assert.equal(byId.size, current.length);
assert.equal(new Set(current.map(card => card.title.toLocaleLowerCase('uk').normalize('NFC'))).size, current.length);
assert.equal(Object.keys(now.metadata).length, current.length);
const updated = previous.filter(card =>
  old.editorial[card.id]?.content !== now.editorial[card.id]?.content);
assert.equal(updated.length, 9);
for (const card of updated) {
  assert(now.editorial[card.id].content.startsWith(old.editorial[card.id]?.content ?? card.content));
}
for (const card of previous) {
  for (const request of old.metadata[card.id].requests) {
    assert(now.metadata[card.id].requests.includes(request), card.id);
  }
}
for (const card of current) {
  for (const content of [card.content, now.editorial[card.id]?.content ?? '']) {
    for (const [, target] of content.matchAll(/href="([^"]+)"/g)) {
      if (target.startsWith('#note=')) assert(byId.has(target.slice(6)), target);
      else if (!/^(?:https?:|#|mailto:)/.test(target)) {
        assert(existsSync(decodeURIComponent(target.split(/[?#]/)[0])), target);
      }
    }
  }
}
const queries = {
  'Мені страшно': 'n5-13',
  'Не можу заспокоїтися': 'nov26-knowledge-24',
  'Не розумію своїх емоцій': 'nov29-emotion',
  'Боюся майбутнього': 'n5-13',
  'Як допомогти людині після обстрілу?': 'lecture-20261121-1'
};
for (const [query, expected] of Object.entries(queries)) {
  const scores = current.map(card => ({
    id: card.id,
    score: now.score({ ...card, search: card.search + ' ' + (now.editorial[card.id]?.search ?? '') },
      query, now.metadata[card.id])
  })).sort((a, b) => b.score - a.score);
  assert.equal(scores[0].id, expected, query);
}
console.log('PASS: 408 original records, seven additions, nine supplements, 25 categories, unique titles and IDs, local links and five client queries.');
