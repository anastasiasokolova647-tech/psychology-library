const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const read = file => fs.readFileSync(file, 'utf8');
const baseline = file => cp.execFileSync('git', ['show', '9d49ec6:' + file], {encoding:'utf8',maxBuffer:8_000_000});
const parse = s => JSON.parse(s.match(/const docs=(.*?);\nconst topics=/s)[1]);
const page = read('index.html'), docs = parse(page), before = parse(baseline('index.html'));
const manifest = JSON.parse(read('materials/lectures/2026-12-03/integration.json'));
function records(a,b){return vm.runInNewContext(a+'\n'+b+'\n'+read('search.js')+';({meta:clientRequests,ed:editorialRecords,score:requestSearchScore})');}
const current = records(read('client-requests.js'),read('editorial.js'));
const old = records(baseline('client-requests.js'),baseline('editorial.js'));
assert.equal(before.length,423);assert.deepEqual(docs.slice(0,423),before);
assert.equal(docs.slice(0,429).length,429);assert.equal(manifest.added.length,6);assert.equal(manifest.updated.length,7);
assert.equal(new Set(docs.map(d=>d.topic)).size,25);
assert.equal(new Set(docs.map(d=>d.id)).size,docs.length);
const normalized = value => value.normalize('NFC').toLocaleLowerCase('uk').replace(/[’ʼ`]/g,"'").replace(/[^\p{L}\p{N}]+/gu,'');
// Historical variants stay addressable; additions must not introduce collisions.
const collisions=items=>{
 const groups=new Map();
 for(const d of items){const key=normalized(d.title);groups.set(key,[...(groups.get(key)||[]),d.id]);}
 return [...groups.values()].filter(ids=>ids.length>1);
};
assert.deepEqual(collisions(docs),collisions(before),'new duplicate title');
assert.deepEqual(collisions(before),manifest.duplicate_audit.existing_groups.map(g=>g.ids));
assert.equal(manifest.duplicate_audit.new_collisions,0);
const byId=new Map(docs.map(d=>[d.id,d]));
assert.equal(Object.keys(current.meta).length,docs.length);
for(const doc of before){
 for(const q of old.meta[doc.id].requests)assert(current.meta[doc.id].requests.includes(q),doc.id+': lost request');
 const original=old.ed[doc.id]?.content??doc.content;
 const effective=current.ed[doc.id]?.content??byId.get(doc.id).content;
 assert(effective.startsWith(original),doc.id+': lost previous content');
}
const updated=before.filter(d=>(old.ed[d.id]?.content??d.content)!==(current.ed[d.id]?.content??d.content)).map(d=>d.id).sort();
assert.deepEqual(updated,manifest.updated.map(d=>d.id).sort());
assert.deepEqual(docs.slice(423,429).map(d=>d.id).sort(),manifest.added.map(d=>d.id).sort());
assert.equal(read(manifest.source.path),baseline(manifest.source.path));
assert.equal(crypto.createHash('sha256').update(read(manifest.source.path)).digest('hex'),manifest.source.sha256);
assert.deepEqual(manifest.source_coverage.map(s=>s.section),[1,2,3,4,5,6]);
assert(manifest.source_coverage.every(s=>s.ids.length&&s.ids.every(id=>byId.has(id))));
assert.equal(manifest.candidate_mapping.length,10);
for(const candidate of manifest.candidate_mapping){
 assert(read(manifest.source.path).includes('[['+candidate.candidate+']]'));
 assert(byId.has(candidate.id));
}
for(const record of [...manifest.added,...manifest.updated]){
 const card=byId.get(record.id), content=current.ed[record.id]?.content??card.content;
 for(const heading of ['Матеріал лекції','Практичні кроки — редакційна адаптація','Межі застосування','Пов’язані матеріали'])assert(content.includes(heading),record.id+heading);
 assert(content.includes('materials/lectures/2026-12-03/notes.md'));
 assert(fs.existsSync(record.path));assert(read(record.path).includes('[[materials/lectures/2026-12-03/notes|Конспекти 03.12.2026]]'));
 for(const query of record.requests)assert.equal(current.score({...card,search:card.search+' '+(current.ed[card.id]?.search??'')},query,current.meta[card.id]),1000,query);
}
const queries=manifest.candidate_mapping.map(c=>[c.candidate,c.id]).concat([
 ['Втрата інтересу до навчання','dec02-learning'],
 ['Знаю, чого хочу, але не починаю','nov26-knowledge-11'],
 ['Мені відмовили, і я відчуваю себе нікчемною','dec03-rejection'],
 ['Дитина боїться помилок і порівнює себе з іншими','dec03-child-esteem'],
 ['Роблю все через треба, а не через хочу','dec03-motivation'],
 ['Одночасні доручення і зовнішній тиск виснажують','n11-7'],
 ['Як перевіряти джерела, запропоновані ШІ?','n2-19'],
 ['Плутаю потребу і задоволення від результату','n11-1'],
 ['  ВТРАТА ІНТЕРЕСУ ДО НАВЧАННЯ!!!  ','dec02-learning']
]);
for(const [query,id] of queries){
 const ranked=docs.map(d=>({id:d.id,score:current.score({...d,search:d.search+' '+(current.ed[d.id]?.search??'')},query,current.meta[d.id])})).sort((a,b)=>b.score-a.score);
 assert.equal(ranked[0].id,id,query);assert(ranked[0].score>0,query);
}
for(const doc of docs){
 for(const content of [doc.content,current.ed[doc.id]?.content??'']){
  for(const [,href] of content.matchAll(/href="([^"]+)"/g)){
   if(href.startsWith('#note='))assert(byId.has(href.slice(6)),href);
   else if(!/^(https?:|mailto:|#)/.test(href))assert(fs.existsSync(decodeURIComponent(href.split(/[?#]/)[0])),href);
  }
 }
}
const markdown=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
 if(entry.name==='.git')continue;const file=path.join(dir,entry.name);
 if(entry.isDirectory())walk(file);else if(file.endsWith('.md'))markdown.push(file.replace(/^\.\//,''));
}}
walk('.');const wikiNames=new Map();
function add(name,file){const key=normalized(name);if(!wikiNames.has(key))wikiNames.set(key,new Set());wikiNames.get(key).add(file);}
for(const file of markdown){
 add(path.basename(file,'.md'),file);
 const aliases=read(file).match(/^---\naliases:\n((?:  - [^\n]+\n)+)---/);
 if(aliases)for(const line of aliases[1].trimEnd().split('\n'))add(JSON.parse(line.slice(4)),file);
}
function resolve(target){
 target=target.split('|')[0].split('#')[0];
 if(target.includes('/')){assert(fs.existsSync(target.endsWith('.md')?target:target+'.md'),target);return;}
 const matches=wikiNames.get(normalized(target));assert(matches&&matches.size===1,'unresolved/ambiguous wiki link: '+target);
}
for(const entry of [...manifest.added,...manifest.updated])for(const [,target] of read(entry.path).matchAll(/\[\[([^\]]+)\]\]/g))resolve(target);
for(const candidate of manifest.candidate_mapping)resolve(candidate.candidate);
const sw=read('sw.js');assert(/psychology-library-v\d+-[a-z0-9]+-[0-9]+/.test(sw));
for(const [,asset] of sw.matchAll(/["'](\.\/[^"']+)["']/g))if(asset!=='./')assert(fs.existsSync(asset.split('?')[0]),asset);
for(const entry of [...manifest.added,...manifest.updated])assert(sw.includes('./'+entry.path));
assert(/\d+ матеріал(ів|и):/.test(page));assert.equal(read('search.js'),baseline('search.js'));
for(const id of ['dec03-values-budget','dec03-values-sort','dec03-associations'])assert(current.meta[id].kind.includes('не діагностика'));
const budget=byId.get('dec03-values-budget').content;
assert(budget.includes('ціни не відновлено'));assert(budget.includes('10 умовних балів'));
assert(current.ed['n9-0'].content.includes('назву знайомого тесту за здогадом'));
assert(manifest.unresolved.some(s=>s.includes('11:56')));
console.log(`PASS: 423 originals preserved; 6 additions + 7 supplements; 10 candidates, six sections, ${queries.length} ranked queries, links, Obsidian aliases and cache assets.`);
