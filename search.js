/* Local, deterministic search; no client query leaves the browser. */
function normalizeQuery(value) {
  return value.toLocaleLowerCase('uk').normalize('NFC').replace(/[’ʼ`]/g,"'").replace(/[^\p{L}\p{N}'\s]/gu,' ').replace(/\s+/g,' ').trim();
}
const queryStopWords = new Set('клієнт клієнтка каже говорить відчуває відчуваю може я мені мене мій моя моє мої ми нас нам ви він вона вони це цей ця ці що щоб як чи і й та а але у в з із зі на до по за про для не так вже ще дуже постійно хочу можу коли після перед під час все всі бути бо від'.split(' '));
function queryWords(text) {return normalizeQuery(text).split(' ').filter(w=>w.length>1&&!queryStopWords.has(w));}
function searchStem(word) {
  if(word.length<6)return word;
  return word.replace(/(еннями|аннями|енням|анням|ення|ання|ями|ами|ого|ому|ими|ість|ати|ити|ової|ою|ий|ій|ів|ах|ях|ам|ям|ти|ла|ли|ло|и|а|у|і|е|ї|ю)$/u,'');
}
function requestSearchCoverage(text, words) {
  const tokens=queryWords(text);
  const stems=new Set(tokens.map(searchStem));
  return words.filter((word,i)=>stems.has(searchStem(word))||
    (i===words.length-1&&word.length>=4&&tokens.some(token=>token.startsWith(word)))).length/words.length;
}
function requestPhraseScore(phrase, q, words) {
  const text=normalizeQuery(phrase);
  if(text===q)return 1000;
  if(text.includes(q))return 800;
  if(!words.length)return 0;
  const match=requestSearchCoverage(text,words);
  return match>=(words.length===1?1:0.75)?200+match*100:0;
}
function matchingRequestPhrase(metadata, query) {
  const q=normalizeQuery(query);
  if(!q)return metadata.requests[0];
  const words=queryWords(q);
  let phrase, best=0;
  for(const entry of metadata.requests){
    const score=requestPhraseScore(entry,q,words);
    if(score>best){phrase=entry;best=score;}
  }
  return phrase;
}
function requestSearchScore(doc, query, metadata) {
  const q=normalizeQuery(query); if(!q)return 1;
  const words=queryWords(q),title=normalizeQuery(doc.title),full=normalizeQuery(doc.search);
  const phrase=Math.max(0,...metadata.requests.map(p=>requestPhraseScore(p,q,words)));
  if(phrase>=800)return phrase;
  if(title.includes(q))return 600;
  if(full.includes(q))return 400;
  if(phrase)return phrase;
  if(!words.length)return 0;
  const threshold=words.length===1?1:0.75;
  const titleMatch=requestSearchCoverage(title,words);
  if(titleMatch>=threshold)return 100+titleMatch*80;
  if(words.length>=2&&requestSearchCoverage(full,words)===1)return 50;
  return 0;
}
