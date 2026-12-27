(function(){
"use strict";
var KEY="diario-fe-highlights-v1", COLORS={amarelo:"Amarelo",rosa:"Rosa",verde:"Verde",azul:"Azul",lilas:"Lilás"};
var context=null, fields=[], pending=[], panel, entry, toggle, caption, status, remove, colorButtons=[], active=false, reading=false;
function load(){
  try{var list=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(list)?list.filter(function(x){return x&&typeof x.context==="string"&&typeof x.field==="string"&&Number.isInteger(x.start)&&Number.isInteger(x.end)&&x.start>=0&&x.end>x.start&&typeof x.quote==="string"&&Object.prototype.hasOwnProperty.call(COLORS,x.color)}):[]}
  catch(e){return []}
}
function save(list){
  try{localStorage.setItem(KEY,JSON.stringify(list));return true}
  catch(e){return false}
}
function locate(record,text){
  if(text.slice(record.start,record.end)===record.quote)return {start:record.start,end:record.end};
  // Se a leitura for revisada, só recuperar a mesma frase quando ela for inequívoca.
  var i=text.indexOf(record.quote);
  if(i!==-1&&text.indexOf(record.quote,i+1)===-1)return {start:i,end:i+record.quote.length};
  return null;
}
function makeRecord(field,start,end,color,text){
  return {id:context+"|"+field+"|"+start+"|"+end,context:context,field:field,start:start,end:end,quote:text.slice(start,end),color:color}
}
function visibleIntervals(list,field,text){
  return list.filter(function(x){return x.context===context&&x.field===field}).map(function(x){var pos=locate(x,text);return pos&&{start:pos.start,end:pos.end,color:x.color,record:x}}).filter(Boolean).sort(function(a,b){return a.start-b.start||a.end-b.end})
}
function paint(field,list){
  var el=field.el,text=el.textContent||"",items=visibleIntervals(list,field.key,text),fragment=document.createDocumentFragment(),cursor=0;
  items.forEach(function(item){
    var start=Math.max(cursor,item.start),end=Math.min(text.length,item.end);
    if(end<=start)return;
    if(start>cursor)fragment.append(document.createTextNode(text.slice(cursor,start)));
    var mark=document.createElement("mark");mark.setAttribute("data-df-marker","");mark.dataset.color=item.color;mark.dataset.start=String(start);mark.dataset.end=String(end);mark.textContent=text.slice(start,end);mark.tabIndex=0;mark.title="Toque para editar o grifo";fragment.append(mark);cursor=end;
  });
  if(!items.length&&!el.querySelector("mark[data-df-marker]"))return;
  if(cursor<text.length)fragment.append(document.createTextNode(text.slice(cursor)));
  el.replaceChildren(fragment);
}
function refresh(){var list=load();fields.forEach(function(f){paint(f,list)})}
function button(text,fn,cls){
  var el=document.createElement("button");el.type="button";el.textContent=text;if(cls)el.className=cls;
  // A seleção capturada não se perde quando o usuário toca na paleta.
  el.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse")e.preventDefault()});
  el.addEventListener("click",fn);return el;
}
function init(){
  if(panel)return;
  entry=document.createElement("div");entry.className="df-marker-entry";entry.hidden=true;
  toggle=button("✎ Marca-texto",function(){
    if(active){closePanel();return}
    active=true;updatePanel();
  },"df-marker-toggle");toggle.setAttribute("aria-pressed","false");entry.append(toggle);
  panel=document.createElement("section");panel.className="df-marker-panel";panel.setAttribute("aria-label","Paleta de marca-texto");panel.hidden=true;
  var heading=document.createElement("div");heading.className="df-marker-heading";
  var title=document.createElement("strong");title.textContent="Marca-texto";var close=button("×",closePanel);close.setAttribute("aria-label","Fechar marca-texto");heading.append(title,close);
  caption=document.createElement("p");caption.className="df-marker-caption";
  var palette=document.createElement("div");palette.className="df-marker-colors";
  Object.keys(COLORS).forEach(function(color){var b=button(COLORS[color],function(){apply(color)});var dot=document.createElement("span");dot.className="df-marker-dot";dot.dataset.color=color;dot.setAttribute("aria-hidden","true");b.prepend(dot);b.setAttribute("aria-label","Grifar em "+COLORS[color]);palette.append(b);colorButtons.push(b)});
  remove=button("Apagar grifo selecionado",function(){apply(null)},"df-marker-remove");status=document.createElement("p");status.className="df-marker-status";status.setAttribute("role","status");
  panel.append(heading,caption,palette,remove,status);document.body.append(panel);
  document.addEventListener("selectionchange",capture);
  document.addEventListener("pointerup",capture);
  document.addEventListener("keyup",capture);
  function editMark(e){
    var mark=e.target.closest&&e.target.closest("mark[data-df-marker]");if(!mark)return;
    if(e.type==="keydown"){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault()}
    var selection=window.getSelection();if(e.type!=="keydown"&&selection&&!selection.isCollapsed)return;
    var field=fields.find(function(f){return f.el.contains(mark)});if(!field)return;
    var start=+mark.dataset.start,end=+mark.dataset.end;
    if(end>start){pending=[{field:field.key,start:start,end:end,quote:field.el.textContent.slice(start,end)}];active=true;status.textContent="";updatePanel()}
  }
  document.addEventListener("click",editMark);
  document.addEventListener("keydown",editMark);
  window.addEventListener("storage",function(e){if(e.key===KEY){pending=[];refresh();updatePanel()}});
}
function updatePanel(){
  if(!panel)return;
  panel.hidden=!active||!context;
  toggle.setAttribute("aria-pressed",String(active&&!!context));
  caption.textContent=pending.length?"“"+pending.map(function(p){return p.quote}).join(" … ")+"”":"Selecione qualquer trecho do texto com o dedo ou mouse. Depois escolha uma cor.";
  colorButtons.forEach(function(b){b.disabled=!pending.length});remove.disabled=!pending.length;
}
function closePanel(){
  active=false;pending=[];if(status)status.textContent="";updatePanel();
  var selection=window.getSelection();if(selection&&!selection.isCollapsed)selection.removeAllRanges();
}
function offset(el,node,offset){
  var before=document.createRange();before.selectNodeContents(el);before.setEnd(node,offset);return before.toString().length;
}
function capture(e){
  if(reading||!context||!panel)return;
  if(e&&e.target&&e.target.nodeType===1&&panel.contains(e.target))return;
  var sel=window.getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return;
  var range=sel.getRangeAt(0),next=[];
  fields.forEach(function(f){
    var el=f.el;if(!el.isConnected||!range.intersectsNode(el))return;
    var str=el.textContent||"";
    var start=el.contains(range.startContainer)?offset(el,range.startContainer,range.startOffset):0;
    var end=el.contains(range.endContainer)?offset(el,range.endContainer,range.endOffset):str.length;
    start=Math.max(0,Math.min(start,str.length));end=Math.max(0,Math.min(end,str.length));
    while(start<end&&/\s/.test(str[start]))start++;
    while(end>start&&/\s/.test(str[end-1]))end--;
    if(end>start)next.push({field:f.key,start:start,end:end,quote:str.slice(start,end)});
  });
  if(next.length){pending=next;active=true;status.textContent="";updatePanel()}
}
function apply(color){
  if(!context||!pending.length)return;
  // Releitura do armazenamento para não sobrescrever marcações de outros dias ou abas.
  var list=load(),changed=false;
  pending.forEach(function(p){
    var field=fields.find(function(f){return f.key===p.field&&f.el.isConnected});if(!field)return;
    var text=field.el.textContent||"",pos=locate(p,text);if(!pos)return;
    var start=pos.start,end=pos.end,remaining=[];
    list.forEach(function(record){
      if(record.context!==context||record.field!==field.key){remaining.push(record);return}
      var old=locate(record,text);
      if(!old||old.end<=start||old.start>=end){remaining.push(record);return}
      if(old.start<start)remaining.push(makeRecord(field.key,old.start,start,record.color,text));
      if(old.end>end)remaining.push(makeRecord(field.key,end,old.end,record.color,text));
      changed=true;
    });
    if(color){remaining.push(makeRecord(field.key,start,end,color,text));changed=true}
    list=remaining;
  });
  if(!changed){status.textContent="Nenhum grifo encontrado neste trecho.";return}
  if(!save(list)){status.textContent="Não foi possível salvar. Verifique o espaço neste aparelho.";return}
  reading=true;var sel=window.getSelection();if(sel)sel.removeAllRanges();pending=[];refresh();reading=false;status.textContent=color?"Grifo salvo neste aparelho.":"Grifo removido.";updatePanel();
}
function setContext(key,selector,anchor){
  init();var nextFields=key?Array.prototype.slice.call(document.querySelectorAll(selector)).map(function(el){return {el:el,key:el.getAttribute("data-highlight-field")||el.id}}).filter(function(f){return f.key&&!f.el.querySelector("button,a,input,textarea,select")}):[];
  if(context!==key){pending=[];active=false;status.textContent="";var selection=window.getSelection();if(selection&&!selection.isCollapsed)selection.removeAllRanges()}
  context=key||null;fields=nextFields;
  var host=anchor&&document.querySelector(anchor);if(host&&entry.parentNode!==host.parentNode)host.before(entry);
  else if(host&&entry.nextElementSibling!==host)host.before(entry);
  entry.hidden=!context||!fields.length;fields.forEach(function(f){f.el.classList.add("df-marker-field")});refresh();updatePanel()
}
window.DiarioHighlighter={setContext:setContext,refresh:refresh};
})();
