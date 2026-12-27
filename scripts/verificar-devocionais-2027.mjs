import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const load=async file=>JSON.parse(await readFile(new URL('../dist/'+file,import.meta.url),'utf8'));
const calendar=await load('calendario-2027.json');
const bible=await readFile(new URL('../dist/biblia.html',import.meta.url),'utf8');
const chapters=[...bible.match(/var books=\[(.*?)\];/s)[1].matchAll(/\['([^']+)',(\d+)\]/g)].map(m=>Number(m[2]));
assert.equal(chapters.length,66);
const fields=['id','tema','frase','reflexao','aprendo','oracao','tarefa','perola'];
const seen=Object.fromEntries(fields.map(k=>[k,new Set()]));
const paragraphSeen=new Set();
let total=0;
for(const [key,file] of Object.entries(calendar)){
 const m=Number(key);
 assert(Number.isInteger(m)&&m>=1&&m<=12&&String(m)===key,'Mês inválido: '+key);
 assert(/^[a-z]+-2027\.json$/.test(file),'Nome de arquivo inválido: '+file);
 const days=await load(file),expected=new Date(Date.UTC(2027,m,0)).getUTCDate();
 assert(Array.isArray(days)&&days.length===expected,file+' deve ter '+expected+' registros.');
 days.forEach((d,i)=>{
  const label=file+' dia '+(i+1);
  for(const field of [...fields,'serie','referencia','versiculo']) assert(typeof d[field]==='string'&&d[field].trim().length>4,label+' campo '+field);
  for(const field of fields){let normalized=d[field].trim().replace(/\s+/g,' ').toLowerCase();assert(!seen[field].has(normalized),label+' repetição de '+field);seen[field].add(normalized)}
  const paragraphs=d.reflexao.trim().split(/\n\s*\n/);
  assert(paragraphs.length>=3&&d.reflexao.trim().split(/\s+/).length>=130,label+' reflexão muito curta');
  paragraphs.forEach(p=>{const key=p.replace(/\s+/g,' ').trim().toLowerCase();assert(!paragraphSeen.has(key),label+' parágrafo repetido');paragraphSeen.add(key)});
  const loc=d.leituraBiblica;assert(d.versiculoTipo==='sintese'&&loc&&Number.isInteger(loc.livro)&&loc.livro>=0&&loc.livro<66&&Number.isInteger(loc.capitulo)&&loc.capitulo>=1&&loc.capitulo<=chapters[loc.livro]&&Number.isInteger(loc.versiculo)&&loc.versiculo>=1,label+' referência bíblica');
  assert(d.id.endsWith(String(i+1).padStart(2,'0')),label+' id não corresponde à data');
 });
 total+=days.length;
 console.log(file+': '+days.length+' devocionais originais completos');
}
if(process.argv.includes('--completo'))assert(Object.keys(calendar).length===12&&total===365,'Ainda faltam meses de 2027.');
console.log('Revisados: '+total+' / 365 • '+(365-total)+' restantes');
