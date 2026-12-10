import test from 'node:test';
import assert from 'node:assert/strict';
import {CATEGORIES,DEFAULTS,generate,quote,validHost,validPort,encode} from '../dist/commands.mjs';
import {TOOLS,extraExamples} from '../dist/tools.mjs';

test('У каждой команды есть название, текст и уникальный идентификатор',()=>{
 const all=CATEGORIES.flatMap(c=>generate(c.id));assert.equal(all.length,102);assert.equal(new Set(all.map(c=>c.id)).size,all.length);
 for(const c of all){assert.ok(c.command.trim().length>0);assert.ok(c.title);assert.ok(c.tool);assert.ok(CATEGORIES.some(cat=>cat.id===c.category));}
});
test('Адреса и порты проверяются до подстановки в команду',()=>{
 for(const host of ['192.0.2.1','localhost','example.test','a-b.example'])assert.equal(validHost(host),true);
 for(const host of ['256.1.1.1','01.1.1.1','1.2.3','x;id','$(id)','https://example.test','a..b'])assert.equal(validHost(host),false);
 for(const port of [1,443,4444,65535])assert.equal(validPort(port),true);
 for(const port of [0,65536,'4;id','4.5',''])assert.equal(validPort(port),false);
 assert.throws(()=>generate('shell',{lhost:'x;id'}));assert.throws(()=>generate('shell',{port:'4;id'}));assert.throws(()=>generate('recon',{ports:'90-80'}));assert.throws(()=>generate('recon',{ports:'65536'}));
});
test('Формы подставляют значения с экранированием для выбранного терминала',()=>{
 const options={...DEFAULTS,url:'https://lab.example/item?p=7',param:'p',body:'p=7',request:'my-request.txt',cookie:"session=a'b"};
 const sql=generate('sql',options);assert.match(sql[0].command,/-p 'p'/);assert.match(sql[0].command,/lab.example/);assert.match(sql[1].command,/--data='p=7'/);assert.match(sql[2].command,/-r 'my-request.txt'/);
 const ps=generate('sql',options,'powershell');assert.match(ps[0].command,/py sqlmap\/sqlmap.py/);assert.match(ps[0].command,/session=a''b/);
 assert.equal(quote("a'b"),"'a'\"'\"'b'");assert.equal(quote("a'b",'powershell'),"'a''b'");
 assert.throws(()=>generate('web',{url:'file:///etc/passwd'}));assert.throws(()=>generate('sql',{cookie:'a\r\nInjected: yes'}));assert.throws(()=>generate('web',{rate:'0'}));
});
test('Фильтры платформ и кодирование сохраняют исходную команду',()=>{
 const linux=generate('shell',{platform:'linux'});assert.ok(linux.every(c=>c.platform!=='windows'));
 const win=generate('shell',{platform:'windows'});assert.ok(win.some(c=>c.tool==='PowerShell'));assert.ok(win.every(c=>c.platform!=='linux'));
 const raw=generate('shell').find(c=>c.title==='Bash · TCP');const b64=generate('shell',{encoding:'base64'}).find(c=>c.title==='Bash · TCP');assert.equal(atob(b64.command),raw.command);assert.equal(b64.encoded,true);assert.equal(generate('shell',{encoding:'base64'})[0].encoded,false);
 assert.equal(decodeURIComponent(encode('текст & x','url')),'текст & x');
});
test('У каждого инструмента есть инструкция и пример запуска',()=>{
 assert.equal(TOOLS.length,32);assert.equal(new Set(TOOLS.map(t=>t.name)).size,TOOLS.length);
 const commands=CATEGORIES.flatMap(c=>generate(c.id));
 for(const tool of TOOLS){assert.ok(new URL(tool.url).hostname);assert.ok(tool.description.length>15);const examples=commands.filter(c=>tool.matches.includes(c.tool));assert.ok(examples.length||extraExamples(tool,DEFAULTS,x=>quote(x),'curl').length,tool.name);}
});
