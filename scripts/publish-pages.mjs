import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
try{
 if(git('status','--porcelain'))throw new Error('Сначала сохрани изменения в коммит.');
 const tree=git('rev-parse','HEAD:dist');
 const remote=git('ls-remote','--heads','origin','refs/heads/gh-pages');
 let parent='';
 if(remote){
  git('fetch','--no-tags','origin','gh-pages');parent=git('rev-parse','FETCH_HEAD');
  if(git('rev-parse',parent+'^{tree}')===tree){console.log('На GitHub Pages уже эта версия.');process.exit(0);}
 }
 // Publish the contents of dist as the root of gh-pages.
 const args=['commit-tree',tree,...(parent?['-p',parent]:[]),'-m','Update site'];
 const commit=git(...args);
 // Keep a normal push so concurrent updates are rejected.
 execFileSync('git',['push','origin',`${commit}:refs/heads/gh-pages`],{cwd:root,stdio:'inherit'});
 console.log('Файлы отправлены. GitHub Pages опубликует сайт после сборки.');
}catch(error){console.error(error.stderr?.toString().trim()||error.message);process.exitCode=1;}
