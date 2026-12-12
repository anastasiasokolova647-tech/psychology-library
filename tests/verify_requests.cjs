const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const docs=JSON.parse(html.match(/const docs=(.*?);\nconst topics=/s)[1]);
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync('client-requests.js','utf8')+'\n'+fs.readFileSync('search.js','utf8')+'\nthis.meta=clientRequests;this.score=requestSearchScore;this.matching=matchingRequestPhrase;',ctx);
assert.equal(Object.keys(ctx.meta).length,docs.length);
for(const d of docs){const m=ctx.meta[d.id];assert(m&&m.requests.length&&m.purpose&&m.kind,d.id);for(const q of m.requests){assert(q.trim().length>0);assert.equal(ctx.score(d,q,m),1000,d.id+q)}}
const cases=[['не можу сказати ні','n24-0'],['Мене ранять чужі слова','lake-and-litter'],['постійно прокручую розмову','lake-and-litter'],['Немає сил','n11-18'],['просто хочу поплакати','n4-23'],['Людина зникла безвісти','n1-2'],['накручую себе','n5-4'],['боюся відмовляти людям','n24-0'],['Мене не чують','n8-2']];
cases.push(
 ['Мені здається, що світ нереальний','dec05-derealization'],
 ['Усе довкола ніби уві сні','dec05-derealization'],
 ['Мене накриває між консультаціями','dec09-stb'],
 ['Чи може СТБ замінити EMDR?','dec09-stb'],
 ['Глибинна переорієнтація мозку','dec09-dbr'],
 ['Чи DBR ефективніша за EMDR?','dec09-dbr'],
 ['Чи допомагає гіпноз при ПТСР?','n2-0'],
 ['Чи можна відновити спогади під гіпнозом?','n2-0'],
 ['Нейролінгвістичне програмування','n2-0'],
 ['EFT Джонсон чи Грінберга','n2-5'],
 ['Чим ЕФТ відрізняється від тепінгу?','n2-5'],
 ['Емоційно-фокусована терапія','n2-5'],
);
cases.push(
 ['Не хочу нічого робити','dec03-motivation'],
 ['Не знаю, чого хочу','dec03-values-sort'],
 ['Чому винагорода не мотивує?','dec03-motivation'],
 ['Після травмівної події не можу повернутися до звичного життя','lecture-20261121-1'],
 ['Повернувся з війни і не можу адаптуватися','lecture-20261024-3'],
 ['Після переїзду важко пристосуватися','lecture-20261031-1'],
 ['Після травми тривалий час не можу працювати','lecture-20261121-2'],
 ['Потрібна психологічна допомога на тлі тяжкого захворювання','n14-4'],
 ['Є ризик самопошкодження або загроза життю','lecture-20261121-1'],
);
cases.push(
 [ "Мені важко через тривалий стрес", "n0-0" ],
 [ "Я довго живу в напрузі", "n0-0" ],
 [ "Я не можу вплинути на ситуацію", "n6-0" ],
 [ "Мені бракує передбачуваності", "n6-0" ],
 [ "Чи депресія означає, що я ледача?", "n11-18" ],
 [ "Чи люди з депресією бачать реальність точніше?", "n11-18" ],
 [ "Чому я різко реагую на провокацію?", "n4-22" ],
 [ "Чи тестостерон спричиняє агресію?", "n4-22" ],
 [ "Чому мене тягне перевіряти непередбачувані сповіщення?", "nov29-neurosignals" ],
 [ "Як очікування винагороди підтримує звичку?", "nov29-neurosignals" ],
 [ "Як з’являється поділ на своїх і чужих?", "nov29-social-categorization" ],
 [ "Як образ ворога впливає на емпатію?", "nov29-social-categorization" ],
 [ "Мене виснажує шум", "n5-9" ],
 [ "Я хочу зрозуміти свої сенсорні потреби", "n5-9" ],
 [ "Мені важко з монотонними завданнями", "n5-9" ],
 [ "Чому після травмівної події пам’ятаю уривками?", "lecture-20261106-1" ],
 [ "Мені страшно у стосунках", "n24-0" ],
 [ "Моє тіло напружується поруч із цією людиною", "n24-0" ],
 [ "Що може підтримати мене між консультаціями під час тривалого стресу?", "dec09-stb" ],
);
for(const [q,id] of cases){const ranked=docs.map(d=>({id:d.id,s:ctx.score(d,q,ctx.meta[d.id])})).sort((a,b)=>b.s-a.s);assert.equal(ranked[0].id,id,q)}
for(const q of ['критика','образа','румінація','психологічні межі','емоційна регуляція','метафоричні техніки'])assert(ctx.score(docs.find(d=>d.id==='lake-and-litter'),q,ctx.meta['lake-and-litter'])>0,q);
assert.equal(ctx.score(docs[0],'космічна піца',ctx.meta[docs[0].id]),0);
for(const d of docs.filter(d=>[3,20].includes(d.topicid)))assert.equal(ctx.meta[d.id].kind,'Критичний навчальний матеріал');
assert.equal(ctx.score(docs.find(d=>d.id==='n24-0'),'  НЕ МОЖУ СКАЗАТИ НІ!!! ',ctx.meta['n24-0']),1000);
console.log('PASS: all request entries, every curated phrase retrievable; 49 natural queries ranked first; 6 lake keywords; critical labels; normalization and no-result case.');

const sensory=docs.find(d=>d.id==='n5-9');
for(const q of ['мене висн','шум висн','сенсорні потр']) {
  assert(ctx.score(sensory,q,ctx.meta[sensory.id])>0,q);
}
assert.equal(ctx.matching(ctx.meta[sensory.id],'мене висн'),'Мене виснажує шум');
assert.equal(ctx.matching(ctx.meta[sensory.id],'сенсорні потр'),'Я хочу зрозуміти свої сенсорні потреби');
assert.equal(ctx.matching(ctx.meta[sensory.id],'космічна піца'),undefined);

assert.match(html,/matchingRequestPhrase\(m,query\)/);
assert.match(html,/grid\.append\(noteCard\(d,q\)\)/);
