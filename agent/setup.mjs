import {execFileSync} from 'node:child_process';
import {existsSync, lstatSync, mkdirSync, readFileSync, renameSync, writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createInterface} from 'node:readline/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const root=fileURLToPath(new URL('../',import.meta.url));
const local=join(root,'.local');
const config=join(local,'setup.json');
const loginRE=/^(?!.*--)[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;
const checkedLogin=name=>{
  if (typeof name!=='string' || !loginRE.test(name) || name.toLowerCase()==='intellistream') {
    throw new Error('请填写本人的 GitHub 登录名，不能使用课题组账号。');
  }
  return name;
};
function ownerRepo(login,repo) {
  if (!repo) return null;
  if (typeof repo!=='string' || repo.split('/')[0].toLowerCase()!==login.toLowerCase() ||
      !/^[a-z\d-]+\/(?!\.{1,2}$)[a-z\d_.-]{1,100}$/i.test(repo)) {
    throw new Error('请填写本人名下的 owner/repo，没有个人仓库可以跳过。');
  }
  return repo;
}

function checkPath(path,directory=false) {
  const stat=lstatSync(path,{throwIfNoEntry:false});
  if (stat && !(directory?stat.isDirectory():stat.isFile())) throw new Error('请使用普通本地目录和文件。');
  return Boolean(stat);
}
function workspace(login) {
  return join(local,'personal',login.toLowerCase());
}
function status() {
  checkPath(local,true);
  if (!checkPath(config)) return {configured:false};
  const data=JSON.parse(readFileSync(config,'utf8'));
  const login=checkedLogin(data.login),repo=ownerRepo(login,data.repo);
  const directory=workspace(login);
  checkPath(join(local,'personal'),true);
  checkPath(directory,true);
  return {configured:true,login,repo,directory,ready:['main.tex','resume.cls','latexmkrc'].every(name=>checkPath(join(directory,name)))};
}

// The student must explicitly select a local SuperStudents checkout. Read
// only its identity and optional repository setting, never reports or notes.
function fromTeam(folder) {
  const cwd=resolve(folder);
  if (!existsSync(join(cwd,'.git')) || !existsSync(join(cwd,'scripts','report.mjs'))) {
    throw new Error('请指定本人的 SuperStudents 仓库根目录。');
  }
  const get=key=>{
    try {
      return execFileSync('git',['config','--local','--get','superstudents.'+key],
        {cwd,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
    } catch { return ''; }
  };
  const login=get('login');
  if (!login || !loginRE.test(login) || !existsSync(join(cwd,'data',login,'profile.json'))) {
    throw new Error('请先在 SuperStudents 确认本人身份，也可跳过导入手动配置。');
  }
  return {login,repo:ownerRepo(login,get('resumeRepo'))};
}

function blank(login) {
  return [
    '\\documentclass{resume}', '', '\\begin{document}', '',
    '\\ResumeTitle{'+login+'}{\\href{https://github.com/'+login+'}{github.com/'+login+'}}', '',
    '% 由本人选择要填写的姓名、教育背景和项目经历。',
    '% 在这个目录中编译。需要照片时再放入本人的 photo.png。', '',
    '\\end{document}', ''
  ].join('\n');
}

function configure(options,current) {
  const team=options.team?fromTeam(options.team):null;
  const login=checkedLogin(options.login || team?.login || current.login);
  if (team && login.toLowerCase()!==team.login.toLowerCase()) throw new Error('两个仓库的账号不一致，未保存。');
  const switching=current.login && current.login.toLowerCase()!==login.toLowerCase();
  if (switching && !options.switch) throw new Error('切换使用者前请核对原账号，确认后加 --switch。');
  const repo=ownerRepo(login,options.repo==='none'?null:
    options.repo || (!switching && current.repo) || team?.repo);
  const directory=workspace(login);
  for (const part of [local,join(local,'personal'),directory]) {
    if (!checkPath(part,true)) mkdirSync(part,{mode:0o700});
  }
  // Start from the class only. Never copy a previous person's main.tex,
  // photo or compiled document. Re-running setup preserves personal edits.
  for (const name of ['resume.cls','latexmkrc','main.tex']) {
    const path=join(directory,name);
    if (!checkPath(path)) writeFileSync(path,name==='main.tex'?blank(login):readFileSync(join(root,name)),
      {flag:'wx',mode:0o600});
  }
  if (current.login!==login || current.repo!==repo) {
    const tmp=config+'.'+process.pid+'.tmp';
    writeFileSync(tmp,JSON.stringify({login,repo},null,2)+'\n',{flag:'wx',mode:0o600});
    renameSync(tmp,config);
  }
  console.log('本地设置已就绪。请在这里编辑和编译自己的文件',join(directory,'main.tex'));
  console.log('不会读取周报、改动公共示例、创建远端仓库或发布主页。');
}

async function prompt(current) {
  const rl=createInterface({input:process.stdin,output:process.stdout});
  try {
    console.log('为自己配置一个独立的本地目录。已有文件会保留，暂时不需要照片或联系方式。');
    const login=(await rl.question('本人 GitHub 登录名，直接回车退出：')).trim();
    if (!login) return;
    checkedLogin(login);
    const repo=(await rl.question('已有的个人简历仓库 owner/repo，可跳过，填 none 清除关联：')).trim();
    if (repo && repo!=='none') ownerRepo(login,repo);
    if (current.login && current.login!==login) console.log('即将从 '+current.login+' 切换到 '+login+'。两人的文件分开保留。');
    if (/^(?:y|yes|是)$/i.test((await rl.question('确认只在本机配置 '+login+'？[y/N] ')).trim())) {
      return {login,repo,switch:true};
    }
  } finally { rl.close(); }
}

export function notify() {
  if (!process.stdin.isTTY) process.stdin.resume();
  try {
    if (!checkPath(local,true)) mkdirSync(local,{mode:0o700});
    if (existsSync(config)) return;
    writeFileSync(join(local,'setup-shown'),'1\n',{flag:'wx',mode:0o600});
    console.log(JSON.stringify({systemMessage:'第一次使用这份简历模板？说「用 $resume-setup 帮我完成首次配置」，或运行 node agent/setup.mjs。只准备本地空白副本，不代写或发布。'}));
  } catch { /* Already shown or read-only. The guide remains available. */ }
}

async function main() {
  const {values}=parseArgs({options:{status:{type:'boolean'},login:{type:'string'},repo:{type:'string'},
    team:{type:'string'},switch:{type:'boolean'}}});
  const current=status(),hasArgs=Object.keys(values).length>0;
  if (values.status || (!hasArgs && !process.stdin.isTTY)) return console.log(JSON.stringify(current,null,2));
  const options=hasArgs?values:await prompt(current);
  if (options) configure(options,current);
  else console.log('已退出，设置保持不变。');
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  main().catch(error=>{console.error(error.message);process.exitCode=1;});
}
