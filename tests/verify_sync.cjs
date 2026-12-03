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
const decemberBase = file => execFileSync('git', ['show', '6d5fa84:' + file], { encoding: 'utf8', maxBuffer: 5_000_000 });
const decemberPrevious = catalog(decemberBase('index.html'));
assert.deepEqual(current.slice(0, decemberPrevious.length), decemberPrevious);
const old = records(base('client-requests.js'), base('editorial.js'), read('search.js'));
const now = records(read('client-requests.js'), read('editorial.js'), read('search.js'));
assert.deepEqual(current.slice(0, previous.length), previous);
// Freeze the December 2 acceptance contract; later integrations append records.
const integrated = file => execFileSync('git', ['show', '9d49ec6:' + file], { encoding: 'utf8', maxBuffer: 5_000_000 });
const integratedCatalog = catalog(integrated('index.html'));
const integratedRecords = records(integrated('client-requests.js'), integrated('editorial.js'), read('search.js'));
assert.equal(integratedCatalog.length, 423);
assert(current.length >= integratedCatalog.length);
assert.deepEqual(current.slice(0, integratedCatalog.length), integratedCatalog);
assert.equal(new Set(current.map(card => card.topic)).size, 25);
const byId = new Map(current.map(card => [card.id, card]));
assert.equal(byId.size, current.length);
assert.equal(new Set(current.map(card => card.title.toLocaleLowerCase('uk').normalize('NFC'))).size, current.length);
assert.equal(Object.keys(now.metadata).length, current.length);
const updated = previous.filter(card =>
  old.editorial[card.id]?.content !== integratedRecords.editorial[card.id]?.content);
assert.equal(updated.length, 19);
const beforeDecember = records(decemberBase('client-requests.js'), decemberBase('editorial.js'), read('search.js'));
const updatedInDecember = decemberPrevious.filter(card =>
  beforeDecember.editorial[card.id]?.content !== integratedRecords.editorial[card.id]?.content);
assert.equal(updatedInDecember.length, 10);
for (const card of updatedInDecember) {
  assert(now.editorial[card.id].content.startsWith(beforeDecember.editorial[card.id]?.content ?? card.content));
  assert(now.editorial[card.id].content.includes('materials/lectures/2026-12-02/notes.md'));
}
assert.deepEqual(read('materials/lectures/2026-12-02/notes.md'), decemberBase('materials/lectures/2026-12-02/notes.md'));
const audit = read('study/_work/sync-2026-11-29/audit.md');
const lectureFiles = execFileSync('git', ['-c', 'core.quotePath=false', 'ls-tree', '-r', '--name-only', '4a41955', 'materials/lectures'], {encoding: 'utf8'}).trim().split('\n')
  .filter(file => !file.startsWith('materials/lectures/2026-12-02/'));
assert.equal(lectureFiles.length, 112);
for (const file of lectureFiles) assert(audit.includes('[' + file + ']('), file);
for (const [, id] of audit.matchAll(/#note=([\w-]+)/g)) assert(byId.has(id), id);
for (const card of decemberPrevious) {
  for (const request of beforeDecember.metadata[card.id].requests) assert(now.metadata[card.id].requests.includes(request), card.id);
}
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
  'Психогігієна психолога': 'n19-1',
  'Хочу, щоб мене вислухали без осуду': 'n16-1',
  'Факт та інтерпретація': 'n6-1',
  'Автономія клієнта': 'n14-2',
  'Як розпізнавати і називати емоції?': 'dec02-literacy',
  'Вітальність': 'dec02-vitality',
  'Афіліація': 'dec02-affiliation',
  'Як вести тренінг удвох і не перебивати колегу?': 'dec02-facilitation',
  'Як робити перерви під час роботи?': 'dec02-microbreaks',
  'Мікропаузи та баланс праці й відпочинку': 'dec02-microbreaks',
  'Не можу зосередитися на навчанні, хоча час є': 'dec02-learning',
  'Готовність до навчання': 'dec02-learning',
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
console.log('PASS: 415 preserved cards, eight additions, ten December supplements, 112 audited historical lecture files, no duplicate IDs or titles, valid links and 17 search queries.');
