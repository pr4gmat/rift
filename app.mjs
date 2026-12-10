import {CATEGORIES,FIELDS,DEFAULTS,generate,quote} from './commands.mjs';
import {TOOLS,extraExamples} from './tools.mjs';
const $=(s,root=document)=>root.querySelector(s);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normal=value=>String(value).toLocaleLowerCase('ru').replaceAll('ё','е');
const state={page:'all',search:'',terminal:'posix',softwareCategory:'Все',values:{...DEFAULTS}};
let copies=new Map(),visibleCommands=[],toastTimer;
const paths={grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',radar:'M21 12a9 9 0 1 1-9-9m6 9a6 6 0 1 1-6-6m0 6 9-9m-3 0h3v3',network:'M8 3h8v6H8z M3 16h6v5H3z M15 16h6v5h-6z M12 9v4 M6 16v-3h12v3',web:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18 M12 3c-5 5-5 13 0 18 5-5 5-13 0-18',database:'M3 6c0-5 18-5 18 0s-18 5-18 0Zm0 0v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',terminal:'m5 7 5 5-5 5m8 0h6M3 3h18v18H3z',download:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',key:'M14 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM10 13l-7 7m2-2 2 2m0-4 2 2',code:'m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',box:'m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M3 7l9 5v10',tool:'m14 4 1 5 5 1a7 7 0 0 1-8 7l-6 5-4-4 6-6a7 7 0 0 1 6-8Z',search:'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15ZM16 16l5 5',copy:'M9 8h12v13H9z M15 8V3H3v13h6'};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.terminal}"/></svg>`;}
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2300);}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('Скопировано');}catch{const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();toast(ok?'Скопировано':'Выдели текст команды и скопируй вручную.');}}
function download(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function matches(...texts){const words=normal(state.search).trim().split(/\s+/).filter(Boolean);const all=normal(texts.join(' '));return words.every(w=>all.includes(w));}
function navigation(){const count=CATEGORIES.reduce((n,c)=>n+generate(c.id).length,0);$('#navigation').innerHTML=`<a class="nav-link ${state.page==='all'?'active':''}" href="#all">${icon('grid')}<span>Все команды</span><small>${count}</small></a>`+CATEGORIES.map(c=>`<a class="nav-link ${state.page===c.id?'active':''}" href="#${c.id}" ${state.page===c.id?'aria-current="page"':''}>${icon(c.icon)}<span>${esc(c.name)}</span><small>${generate(c.id).length}</small></a>`).join('')+`<div class="nav-separator"></div><p class="nav-label">ИНСТРУМЕНТЫ</p><a class="nav-link ${state.page==='tools'?'active':''}" href="#tools">${icon('tool')}<span>Софт и примеры</span><small>${TOOLS.length}</small></a>`;}
function field(name){const f=FIELDS[name];return `<label class="field ${f.wide?'wide':''}"><span>${esc(f.label)}</span>${f.options?`<div class="select-wrap"><select name="${name}">${f.options.map(([value,title])=>`<option value="${esc(value)}" ${String(state.values[name])===value?'selected':''}>${esc(title)}</option>`).join('')}</select></div>`:`<input name="${name}" type="${f.type||'text'}" value="${esc(state.values[name])}" placeholder="${esc(f.placeholder||'')}" autocomplete="off" spellcheck="false" ${f.type==='number'?'min="1"':''}>`}</label>`;}
function render(){
 navigation();const software=state.page==='tools',category=CATEGORIES.find(c=>c.id===state.page);$('#crumb').textContent=software?'Софт и примеры':category?.name||'Все команды';
 $('#main').innerHTML=`<div class="page-heading"><div class="eyebrow">${software?'ИНСТРУМЕНТЫ':'ПАРАМЕТРЫ · КОМАНДА · КОПИРОВАТЬ'}</div><h1>${software?'Софт и примеры':category?.name||'Генератор команд'}</h1><p>${software?'Для чего нужен инструмент, как установить и с какой команды начать.':'Введи свои адреса и параметры. Команды обновятся сразу.'}</p></div><div class="toolbar"><div class="search-wrap">${icon('search')}<input id="search" type="search" placeholder="${software?'Название или назначение инструмента…':'Поиск по командам и инструментам…'}" value="${esc(state.search)}" aria-label="Поиск"><kbd>/</kbd></div><div class="select-wrap"><select id="terminal" aria-label="Терминал для запуска"><option value="posix">Linux / WSL / macOS</option><option value="powershell">PowerShell</option></select></div>${!software?'<button class="btn" id="export">Скачать .txt</button>':''}</div><div class="results-line"><span id="result-count" aria-live="polite"></span><button class="text-button" id="reset">Сбросить параметры</button></div><div id="content"></div>`;
 $('#terminal').value=state.terminal;
 if(software)renderSoftware();else renderSections();
 $('#sidebar').classList.remove('open');$('#overlay').hidden=true;$('#menu').setAttribute('aria-expanded','false');
}
function selectedCategories(){return state.page==='all'?CATEGORIES:CATEGORIES.filter(c=>c.id===state.page);}
function section(c){return `<section class="command-section" data-section="${c.id}"><div class="section-header"><div class="section-heading"><div class="section-icon">${icon(c.icon)}</div><div><h2>${esc(c.name)}</h2><p>${esc(c.sub)}</p></div></div><button class="btn small" data-copy-section="${c.id}">Копировать раздел</button></div>${c.fields.length?`<form class="section-form" data-form="${c.id}">${c.fields.map(field).join('')}<div class="form-actions"><button class="btn primary" type="submit">Обновить</button></div>${c.extra?.length?`<details><summary>Дополнительные параметры</summary><div class="extra-fields">${c.extra.map(field).join('')}</div></details>`:''}</form>`:''}<div class="form-error" data-error="${c.id}" role="alert" hidden></div>${c.links?.length?`<div class="section-links">${c.links.map(([title,url])=>`<a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(title)}</a>`).join('')}</div>`:''}<div class="command-list" data-list="${c.id}"></div></section>`;}
function renderSections(){$('#content').innerHTML=selectedCategories().map(section).join('');updateLists();}
function commandRow(c){copies.set(c.id,c.command);return `<article class="command-row"><div class="command-top"><div class="command-name"><h3>${esc(c.title)}</h3><span class="tag">${esc(c.tool)}</span>${c.platform!=='all'?`<span class="tag">${c.platform==='windows'?'Windows':'Linux / Unix'}</span>`:''}${c.encoded?'<span class="tag">Кодированный текст</span>':''}</div><button class="btn small" data-copy="${c.id}" aria-label="Копировать: ${esc(c.title)}">${icon('copy')}Копировать</button></div><pre><code>${esc(c.command)}</code></pre>${c.note?`<p>${esc(c.note)}</p>`:''}</article>`;}
function updateLists(){
 copies.clear();visibleCommands=[];let total=0;
 for(const c of selectedCategories()){
  const sectionEl=$(`[data-section="${c.id}"]`),list=$(`[data-list="${c.id}"]`),error=$(`[data-error="${c.id}"]`);if(!sectionEl)continue;
  try{const commands=generate(c.id,state.values,state.terminal);total+=commands.length;const filtered=commands.filter(cmd=>matches(c.name,cmd.tool,cmd.title,cmd.note,cmd.command));error.hidden=true;error.textContent='';sectionEl.hidden=!filtered.length;visibleCommands.push(...filtered);let group='';list.innerHTML=filtered.map(cmd=>{let heading='';if(cmd.group&&cmd.group!==group){group=cmd.group;heading=`<h3 class="group-title">${esc(group)}</h3>`;}return heading+commandRow(cmd);}).join('');}
  catch(e){sectionEl.hidden=false;error.hidden=false;error.textContent=e.message;list.innerHTML='';}
 }
 $('#result-count').textContent=`Команд: ${visibleCommands.length} из ${total}`;
 let empty=$('#empty');if(empty)empty.remove();if(!visibleCommands.length&&!document.querySelector('[data-error]:not([hidden])')){$('#content').insertAdjacentHTML('beforeend','<div class="empty" id="empty">Ничего не найдено. Попробуй другое название или раздел «Все команды».</div>');}
}
function toolExamples(tool){const values={...state.values,platform:'all',encoding:'raw'},examples=[];for(const c of CATEGORIES){try{examples.push(...generate(c.id,values,state.terminal).filter(cmd=>tool.matches.includes(cmd.tool)));}catch{}}
 return [...extraExamples(tool,values,x=>quote(x,state.terminal),state.terminal==='powershell'?'curl.exe':'curl'),...examples].slice(0,4);
}
function softwareCard(tool){
 const examples=toolExamples(tool);let install=tool.install,installNote='Для Debian / Kali / WSL. Go-командам нужен установленный Go и каталог go/bin в PATH.';
 if(state.terminal==='powershell'&&!install.startsWith('go install')){install='';installNote='Для Windows открой официальную инструкцию установки. Команды apt выполняются внутри WSL.';if(tool.name==='sqlmap'){install='git clone --depth 1 https://github.com/sqlmapproject/sqlmap.git\npy sqlmap/sqlmap.py --version';installNote='Нужны Git и Python. Команды рассчитаны на родительскую папку каталога sqlmap.';}if(tool.name==='curl'){install='curl.exe --version';installNote='curl.exe входит в актуальные версии Windows.';}}
 let exampleIndex=0;function snippet(title,text,note){const key=`${tool.id}-${exampleIndex++}`;copies.set(key,text);return `<div class="tool-example"><div><span>${esc(title)}</span><button class="btn small" data-copy="${key}">Копировать</button></div><pre><code>${esc(text)}</code></pre>${note?`<p>${esc(note)}</p>`:''}</div>`;}
 return `<article class="tool-card"><div class="tool-heading"><h2>${esc(tool.name)}</h2><span class="tag">${esc(tool.category)}</span></div><p>${esc(tool.description)}</p><details><summary>Как пользоваться</summary>${install?snippet('Установка',install,installNote):`<p class="install-note">${esc(installNote)}</p>`}${examples.map(c=>snippet(c.title,c.command,c.note)).join('')||'<p class="install-note">Проверь параметры адреса и URL выше.</p>'}<div class="tool-links"><a href="${esc(tool.url)}" target="_blank" rel="noreferrer">Официальная инструкция</a></div></details></article>`;
}
function renderSoftware(){
 const categories=['Все',...new Set(TOOLS.map(t=>t.category))];$('#content').innerHTML=`<div class="catalog-fields">${['rhost','lhost','url','file'].map(field).join('')}</div><div class="filter-chips">${categories.map(c=>`<button class="chip ${state.softwareCategory===c?'active':''}" data-software-category="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="tools-grid" id="tools-grid"></div>`;updateSoftware();
}
function updateSoftware(){copies.clear();const filtered=TOOLS.filter(t=>(state.softwareCategory==='Все'||t.category===state.softwareCategory)&&matches(t.name,t.category,t.description));const open=new Set([...document.querySelectorAll('.tool-card:has(details[open])')].map(e=>e.querySelector('h2').textContent));$('#tools-grid').innerHTML=filtered.map(softwareCard).join('')||'<div class="empty">Ничего не найдено.</div>';document.querySelectorAll('.tool-card').forEach(e=>{if(open.has(e.querySelector('h2').textContent))e.querySelector('details').open=true;});$('#result-count').textContent=`Инструментов: ${filtered.length} из ${TOOLS.length}`;}
function route(){const hash=location.hash.slice(1);const aliases={commands:'all',workflows:'all','flow/sqli':'sql','flow/xss':'web',vulns:'all'};state.page=aliases[hash]||(['all','tools',...CATEGORIES.map(c=>c.id)].includes(hash)?hash:'all');state.search='';render();window.scrollTo(0,0);}
$('#main').addEventListener('input',event=>{
 if(event.target.tagName==='SELECT')return;
 if(event.target.id==='search'){state.search=event.target.value;state.page==='tools'?updateSoftware():updateLists();return;}
 if(event.target.name&&event.target.name in DEFAULTS){state.values[event.target.name]=event.target.value;document.querySelectorAll(`[name="${event.target.name}"]`).forEach(input=>{if(input!==event.target)input.value=event.target.value;});state.page==='tools'?updateSoftware():updateLists();}
});
// Text fields update on input; redrawing on blur can swallow the copy button click.
$('#main').addEventListener('change',event=>{
 if(event.target.tagName!=='SELECT')return;
 if(event.target.id==='terminal'){state.terminal=event.target.value;state.page==='tools'?updateSoftware():updateLists();return;}
 if(event.target.name&&event.target.name in DEFAULTS){state.values[event.target.name]=event.target.value;document.querySelectorAll(`[name="${event.target.name}"]`).forEach(input=>{if(input!==event.target)input.value=event.target.value;});state.page==='tools'?updateSoftware():updateLists();}
});
$('#main').addEventListener('submit',event=>{event.preventDefault();updateLists();const error=$(`[data-error="${event.target.dataset.form}"]`);toast(error&&!error.hidden?error.textContent:'Команды обновлены');});
$('#main').addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return;
 if(button.dataset.copy){const text=copies.get(button.dataset.copy);if(text!==undefined)copy(text);}
 if(button.dataset.copySection){const items=visibleCommands.filter(c=>c.category===button.dataset.copySection);if(items.length)copy(items.map(c=>`# ${c.title}\n${c.command}`).join('\n\n'));else toast('Сначала исправь параметры.');}
 if(button.id==='export'){if(!visibleCommands.length)return toast('Нет команд для скачивания.');download('rift-commands.txt',visibleCommands.map(c=>`# ${c.title}\n${c.command}`).join('\n\n'));}
 if(button.id==='reset'){state.values={...DEFAULTS};state.search='';render();toast('Параметры сброшены');}
 if(button.dataset.softwareCategory){state.softwareCategory=button.dataset.softwareCategory;document.querySelectorAll('[data-software-category]').forEach(b=>b.classList.toggle('active',b.dataset.softwareCategory===state.softwareCategory));updateSoftware();}
});
$('#menu').addEventListener('click',()=>{const open=$('#sidebar').classList.toggle('open');$('#overlay').hidden=!open;$('#menu').setAttribute('aria-expanded',String(open));});
$('#overlay').addEventListener('click',()=>{$('#sidebar').classList.remove('open');$('#overlay').hidden=true;$('#menu').setAttribute('aria-expanded','false');});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){e.preventDefault();$('#search')?.focus();}});
window.addEventListener('hashchange',route);route();
