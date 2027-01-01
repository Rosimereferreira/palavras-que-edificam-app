(function(){
"use strict";
const plans={
intimidade:{name:"Intimidade com Deus",days:[
["O encontro antes da pressa","Marcos 1:35","Jesus buscava momentos de oração mesmo nos dias de muitas demandas.","Separe um lugar tranquilo para seu momento com Deus."],
["Escutar a Palavra","Lucas 10:38–42","Maria escolheu ouvir Jesus. A escuta também é uma maneira de estar perto.","Leia a passagem lentamente e anote uma palavra que chamou sua atenção."],
["Oração sincera","Salmos 62:8","Diante de Deus podemos expressar o que realmente temos no coração.","Fale com Deus sobre uma preocupação específica."],
["Silêncio e atenção","Salmos 46:10","O salmo convida a reconhecer a grandeza de Deus em meio à agitação.","Faça uma pausa sem celular e encerre com uma oração simples."],
["Reconhecer a graça","Efésios 2:8–10","A graça recebida em Cristo nos convida a viver boas obras.","Escolha uma atitude de amor em resposta à graça recebida."],
["Permanecer em Cristo","João 15:4–5","Jesus apresenta a união com Ele como fonte de uma vida que dá fruto.","Escolha um horário realista para voltar à Palavra amanhã."],
["Uma fé que dá fruto","Gálatas 5:22–23","O fruto do Espírito se reflete no caráter e no cuidado com as pessoas.","Pratique intencionalmente a bondade em uma conversa."]]},
recomeco:{name:"Novos começos",days:[
["Entregar o ontem","Isaías 43:18–19","O texto convida a perceber o novo de Deus sem viver preso apenas ao passado.","Escreva algo que deseja entregar a Deus."],
["Prioridades com sentido","Mateus 6:33","Jesus ensina a orientar nossas prioridades pelos valores do Reino.","Escolha uma prioridade e um hábito simples para cultivá-la."],
["Sabedoria para decidir","Tiago 1:5","Podemos pedir sabedoria e avaliar nossos caminhos com discernimento.","Liste duas opções de uma decisão e ore antes de escolher."],
["O valor do pequeno","Zacarias 4:10","A passagem nos lembra de não desprezar os pequenos começos.","Dê um passo de cinco minutos em direção a um projeto importante."],
["Coragem para mudar","Josué 1:9","Deus encoraja Josué a caminhar com coragem e confiança.","Nomeie uma mudança realista que pode começar hoje."],
["Fazer as pazes com o tempo","Eclesiastes 3:1","A vida tem diferentes tempos e processos; nem tudo amadurece agora.","Reorganize uma meta sem se cobrar perfeição."],
["Continuar o caminho","Filipenses 1:6","A confiança de Paulo está na continuidade da obra de Deus no povo.","Anote o aprendizado que quer levar à próxima semana."]]},
paz:{name:"Paz e esperança",days:[
["Um lugar de refúgio","Salmos 46:1","A fé encontra refúgio em Deus mesmo quando o cenário é difícil.","Anote uma pessoa confiável ou recurso de apoio a que pode recorrer."],
["Entregar as preocupações","1 Pedro 5:7","A passagem nos convida a apresentar as preocupações a Deus, que cuida de nós.","Separe o que está ao seu alcance hoje e ore pelo restante."],
["Acolher o cansaço","Marcos 6:31","Jesus reconhece a necessidade de descanso dos discípulos.","Reserve um breve momento de descanso sem culpa."],
["Esperança em meio às lágrimas","Salmos 34:18","O salmo expressa a proximidade de Deus com quem sofre.","Reconheça um sentimento sem se julgar e, se precisar, procure companhia."],
["Paz possível","Filipenses 4:6–7","Paulo apresenta a oração e a gratidão como caminhos de proximidade com Deus.","Ore por uma dificuldade concreta e escolha uma atitude possível."],
["Pedir e receber cuidado","Gálatas 6:2","A comunidade de fé é chamada a repartir as cargas.","Se sentir necessidade, peça uma conversa a alguém confiável."],
["Esperança que permanece","Romanos 15:13","Paulo ora por uma vida sustentada pela esperança do Senhor.","Registre uma pequena razão de esperança e uma necessidade de cuidado."]]},
familia:{name:"Família e relacionamentos",days:[
["Amor no cotidiano","Colossenses 3:12–14","O amor cristão se revela em paciência, respeito e compaixão.","Faça um gesto de cuidado por alguém da sua casa."],
["Escuta que acolhe","Tiago 1:19","A passagem valoriza ouvir antes de reagir.","Escute alguém por alguns minutos sem interromper."],
["Palavras que constroem","Efésios 4:29","Nossas palavras podem contribuir para o bem de quem escuta.","Encoraje alguém com uma palavra sincera."],
["Perdão com verdade","Efésios 4:32","A bondade e o perdão não excluem verdade nem limites seguros.","Ore por uma situação difícil, sem se pressionar a retomar contato."],
["Servir juntos","Gálatas 5:13","Somos convidados a servir uns aos outros em amor.","Divida uma tarefa ou ofereça ajuda de maneira respeitosa."],
["Buscar a paz","Romanos 12:18","A paz deve ser buscada naquilo que depende de nós, com discernimento.","Escolha uma postura de respeito para uma conversa segura."],
["Celebrar as pessoas","Filipenses 1:3","A gratidão nos ajuda a lembrar do valor das pessoas.","Agradeça a alguém por algo concreto que ela fez."]]},
constancia:{name:"Constância na fé",days:[
["Começar onde estou","Salmos 119:105","A Palavra ilumina nossa caminhada e nossas escolhas.","Defina um lugar e horário possível para seu encontro diário."],
["Fidelidade no pequeno","Lucas 16:10","A fidelidade se revela nas responsabilidades comuns.","Cumpra uma tarefa pequena com atenção e integridade."],
["Praticar o que aprendo","Tiago 1:22","Ouvir a Palavra envolve colocá-la em prática.","Escolha uma atitude que demonstre o que leu."],
["Voltar sem culpa","Lamentações 3:22–23","A misericórdia e a fidelidade de Deus sustentam novos dias.","Retome um hábito importante de forma simples."],
["Cuidar das prioridades","Efésios 5:15–16","A passagem encoraja viver com sabedoria e atenção ao tempo.","Reduza uma distração no horário do seu momento com Deus."],
["Crescer em comunidade","Hebreus 10:24–25","O encorajamento mútuo fortalece a caminhada cristã.","Compartilhe um aprendizado com alguém de confiança."],
["Perseverar com graça","Gálatas 6:9","A Palavra encoraja a continuar fazendo o bem sem desanimar.","Revise a semana e escolha o próximo pequeno passo."]]}
};
const SETTINGS="diario-fe-rotina-2027-settings-v1", DAYS="diario-fe-rotina-2027-days-v1";
const steps=["prayer","reading","action","gratitude"], zone="America/Campo_Grande";
const $=id=>document.getElementById(id), put=(id,text)=>{$(id).textContent=text};
const isObject=v=>v&&typeof v==="object"&&!Array.isArray(v);
function load(key,fallback){try{let v=JSON.parse(localStorage.getItem(key)||"null");return isObject(v)?v:fallback}catch(e){return fallback}}
function persist(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){put("routine-status","Não foi possível salvar neste aparelho. Verifique o espaço e as permissões.");return false}}
function today(){const parts=new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());let p={};parts.forEach(x=>p[x.type]=x.value);return [p.year,p.month,p.day].join("-")}
function utc(key){return new Date(key+"T12:00:00Z")}
function offset(key,n){let d=utc(key);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
function validDate(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(utc(s).getTime())}
function normalizeSettings(s){return s&&Object.hasOwn(plans,s.goal)&&[5,10,15].includes(s.duration)&&validDate(s.start)?s:null}
let profile=normalizeSettings(load(SETTINGS,null));
let days=load(DAYS,{}), shown=null;
function record(key){return isObject(days[key])?days[key]:{checks:{},note:""}}
function checkedCount(r){return steps.filter(s=>r.checks&&r.checks[s]===true).length}
function pretty(key){return new Intl.DateTimeFormat("pt-BR",{dateStyle:"long",timeZone:"UTC"}).format(utc(key))}
function renderProgress(){
let r=record(shown),count=checkedCount(r);
$("daily-progress").value=count;put("progress-count",count+" de 4 passos");
put("progress-message",count===4?"Você concluiu sua rotina de hoje. Volte amanhã, no seu ritmo.":count===0?"Comece com um passo. Não existe competição na caminhada com Deus.":"Cada pequeno passo importa.");
let grid=$("week-grid");grid.replaceChildren();let completed=0;
for(let i=-6;i<=0;i++){let key=offset(shown,i),n=checkedCount(record(key));if(n===4)completed++;
let el=document.createElement("div");el.className="week-day"+(n===4?" complete":n?" partial":"")+(i===0?" today":"");el.setAttribute("aria-label",pretty(key)+": "+n+" de 4 passos");
let day=document.createElement("span");day.textContent=new Intl.DateTimeFormat("pt-BR",{weekday:"short",timeZone:"UTC"}).format(utc(key)).replace(".","");
let bubble=document.createElement("b");bubble.textContent=n===4?"✓":key.slice(8);el.append(day,bubble);grid.append(el)}
put("week-count",completed+" de 7 dias");
}
function renderHistory(){
const list=$("past-notes");list.replaceChildren();
let keys=Object.keys(days).filter(k=>validDate(k)&&k!==shown&&typeof record(k).note==="string"&&record(k).note.trim()).sort().reverse();
if(!keys.length){const p=document.createElement("p");p.className="muted";p.textContent="Suas anotações de outros dias aparecerão aqui.";list.append(p);return}
keys.forEach(k=>{let article=document.createElement("article");article.className="past-entry";let time=document.createElement("time");time.dateTime=k;time.textContent=pretty(k);let p=document.createElement("p");p.textContent=record(k).note;article.append(time,p);list.append(article)})
}
function render(){
if(!profile)return;
$("setup").hidden=true;$("routine-dashboard").hidden=false;shown=today();let plan=plans[profile.goal];let idx=Math.max(0,Math.round((utc(shown)-utc(profile.start))/86400000))%7;let d=plan.days[idx],duration=profile.duration, r=record(shown);
put("today-date",pretty(shown));put("plan-name",plan.name);put("daily-time",duration+" min");put("cycle-label","Seu ciclo de 7 dias · Dia "+(idx+1));put("reading-title",d[0]);put("reading-ref","Leia "+d[1]+" ›");let bibleUrl="./biblia.html?ref="+encodeURIComponent(d[1])+"&origem=rotina";$("reading-ref").href=bibleUrl;$("reading-bible-link").href=bibleUrl;put("reading-reflection",d[2]);
put("prayer-instruction",Math.floor(duration/3)+" min · Converse com Deus sobre o foco de hoje.");
put("reading-instruction",Math.floor(duration/2)+" min · Leia "+d[1]+" e reflita sobre o que aprendeu.");
put("action-instruction",d[3]);
put("gratitude-instruction",Math.max(1,duration-Math.floor(duration/3)-Math.floor(duration/2))+" min · Recorde uma coisa pela qual você agradece hoje.");
if(window.DiarioHighlighter)window.DiarioHighlighter.setContext("rotina:"+profile.goal+":"+idx,"#reading-title,#reading-ref,#reading-reflection,#prayer-instruction,#reading-instruction,#action-instruction,#gratitude-instruction","#reading-title");
document.querySelectorAll("[data-step]").forEach(input=>{input.checked=!!(r.checks&&r.checks[input.dataset.step]===true)});
$("journal-text").value=typeof r.note==="string"?r.note:"";renderProgress();renderHistory();
}
function showSetup(){ if(window.DiarioHighlighter)window.DiarioHighlighter.setContext(null,"#reading-title","#reading-title"); $("setup").hidden=false;$("routine-dashboard").hidden=true;$("cancel-edit").hidden=!profile; if(profile){$("routine-form").elements.goal.value=profile.goal;$("routine-form").elements.duration.value=String(profile.duration)}}
function saveDay(r){let next=Object.assign({},days,{[shown]:r});if(!persist(DAYS,next))return false;days=next;return true}
function hasUnsavedNote(){return shown!==null&&$("journal-text").value!==(record(shown).note||"")}
function currentDay(){if(shown===today())return true;if(hasUnsavedNote()){put("routine-status","Um novo dia começou. Salve sua anotação anterior antes de seguir.");return false}render();put("routine-status","Um novo dia começou. Sua rotina foi atualizada.");return false}
$("routine-form").addEventListener("submit",e=>{e.preventDefault();let f=new FormData(e.currentTarget),goal=f.get("goal"),duration=Number(f.get("duration"));if(!Object.hasOwn(plans,goal)||![5,10,15].includes(duration))return;let next={goal,duration,start:profile&&profile.goal===goal?profile.start:today()};if(persist(SETTINGS,next)){profile=next;put("routine-status","Sua rotina foi salva.");render()}});
$("edit-plan").addEventListener("click",()=>{if(hasUnsavedNote()){put("routine-status","Salve sua anotação antes de ajustar a rotina.");return}showSetup();$("setup").scrollIntoView({behavior:"smooth",block:"start"})});
$("cancel-edit").addEventListener("click",render);
document.querySelectorAll("[data-step]").forEach(input=>input.addEventListener("change",()=>{if(!currentDay()){if(shown!==today())input.checked=!!record(shown).checks?.[input.dataset.step];return}let r=record(shown),checks=Object.assign({},r.checks||{},{[input.dataset.step]:input.checked}); if(saveDay(Object.assign({},r,{checks}))){renderProgress();put("routine-status","Passo salvo.")}else input.checked=!!r.checks?.[input.dataset.step]}));
$("save-journal").addEventListener("click",()=>{if(!shown)return;let r=record(shown),note=$("journal-text").value;if(saveDay(Object.assign({},r,{note}))){put("routine-status","Anotação salva neste aparelho.");if(shown!==today())render();else renderHistory()}});
window.addEventListener("storage",e=>{if(e.key===DAYS&&!hasUnsavedNote()){days=load(DAYS,{});if(profile&&!$("routine-dashboard").hidden)render()}});
setInterval(()=>{if(profile&&!$("routine-dashboard").hidden&&shown!==today()&&!hasUnsavedNote())render()},60000);
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
if(profile)render();else showSetup();
})();
