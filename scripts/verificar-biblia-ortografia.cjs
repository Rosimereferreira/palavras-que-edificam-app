const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {modernize,restoreHighlights}=require('../dist/biblia-ortografia.js');
function revised(s){return modernize(s).text}
assert.equal(revised("E seguiram-n'o Simão e os que com elle estavam."),'E seguiram-no Simão e os que com ele estavam.');
assert.equal(revised('Porém Martha andava distrahida em muitos serviços.'),'Porém Marta andava distraída em muitos serviços.');
assert.equal(revised('foi para um logar deserto; tambem orava.'),'foi para um lugar deserto; também orava.');
assert.equal(revised("No principio creou Deus os céus e a terra."),'No princípio criou Deus os céus e a terra.');
assert.equal(revised("Porque Deus amou o mundo de tal maneira, que deu o seu Filho unigenito, para que todo aquelle que n'elle crê não pereça, mas tenha a vida eterna."),'Porque Deus amou o mundo de tal maneira, que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.');
assert.equal(revised('ELLE, Ella, elles, ellas.'),'ELE, Ela, eles, elas.');
assert.equal(revised('O impio gloria-se da gloria do Senhor.'),'O ímpio gloria-se da glória do Senhor.');
assert.equal(revised('que mana leite e mel'), 'que mana leite e mel');
const original="E seguiram-n'o Simão e os que com elle estavam.";
const start=original.indexOf('elle'), context='biblia:40:1',field='versiculo-36';
const old={id:context+'|'+field+'|'+start+'|'+(start+4),context,field,start,end:start+4,quote:'elle',color:'rosa'};
const outside={...old,context:'devocional:outro'};
let storage={value:JSON.stringify([old,outside]),getItem(){return this.value},setItem(k,v){this.value=v}};
const result=modernize(original);
restoreHighlights(40,1,[{verse:36,original,...result}],storage);
let records=JSON.parse(storage.value);
assert.equal(records[0].quote,'ele');assert.equal(result.text.slice(records[0].start,records[0].end),'ele');
assert.deepEqual(records[1],outside);
const once=storage.value;restoreHighlights(40,1,[{verse:36,original,...result}],storage);assert.equal(storage.value,once);
const html=fs.readFileSync(path.resolve(__dirname,'../dist/biblia.html'),'utf8');
assert(!html.includes('verse-actions')&&!html.includes('favorites-list')&&!html.includes("'Copiar'")&&!html.includes("'Compartilhar'")&&!html.includes("'♡ Favorito'"));
assert(html.includes('biblia-ortografia.js')&&html.includes('BibliaOrtografia.modernize')&&html.includes('BibliaOrtografia.restoreHighlights')&&html.includes("data-highlight-field")&&html.includes("DiarioHighlighter.setContext('biblia:"));
assert(html.includes('.df-marker-entry{display:none!important}'));
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const worker=fs.readFileSync(path.resolve(__dirname,'../dist/sw.js'),'utf8');
assert(worker.includes('./biblia-ortografia.js'));new vm.Script(worker);
console.log('Exemplos de ortografia, referência, migração de grifos e integração: OK.');
// Opcional: diretório com os 66 JSONs completos (1.json a 66.json) do módulo almeida, getBible API v2.
if(process.argv[2]){
 let chapters=0,verses=0,changed=0;
 for(let i=1;i<=66;i++){
  let b=JSON.parse(fs.readFileSync(path.join(process.argv[2],i+'.json')));assert.equal(b.nr,i);
  for(let c of b.chapters){chapters++;for(let v of c.verses){
   let r=modernize(v.text);verses++;if(r.text!==v.text)changed++;
   assert(r.text.trim(),v.name);assert.equal(r.offsets.length,v.text.length+1);
   assert.equal(r.offsets[0],0);assert.equal(r.offsets.at(-1),r.text.length);
   for(let j=1;j<r.offsets.length;j++)assert(r.offsets[j]>=r.offsets[j-1],v.name);
   assert(!/\b(?:elle|elles|ella|ellas|distrahida|logar|martha|tambem)\b/i.test(r.text),v.name);
  }}
 }
 assert.equal(chapters,1189);assert.equal(verses,31101);
 console.log('66 livros, '+chapters+' capítulos, '+verses+' versículos processados; '+changed+' com alteração ortográfica.');
}
