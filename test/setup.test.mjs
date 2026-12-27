import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,execSync} from 'node:child_process';
import {cpSync,existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';

function checkout(t) {
  const folder=mkdtempSync(join(tmpdir(),'resume setup '));
  t.after(()=>rmSync(folder,{recursive:true,force:true}));
  const root=join(folder,'ResumeTemplate');
  for (const name of ['.codex/hooks.json','.gitignore','agent/setup.mjs','resume.cls','latexmkrc']) {
    cpSync(resolve(name),join(root,name));
  }
  for (const name of ['main.tex','photo.png']) writeFileSync(join(root,name),'original example');
  const run=(program,args,cwd=root)=>execFileSync(program,args,{cwd,encoding:'utf8',stdio:'pipe'}).trim();
  const git=(...args)=>run('git',args);
  git('init','-q');
  git('add','--','.');
  const setup=(...args)=>run(process.execPath,['agent/setup.mjs',...args]);
  const status=()=>JSON.parse(setup('--status'));
  return {root,folder,setup,status,run,git};
}

test('one local hint does not import or configure an identity, and the personal workspace is separate',t=>{
  const {root,setup,status,git}=checkout(t);
  const tree=git('write-tree');
  const event=JSON.parse(readFileSync(join(root,'.codex','hooks.json'))).hooks.SessionStart[0];
  const notify=()=>execSync(event.hooks[0].command,{cwd:join(root,'agent'),encoding:'utf8',input:'{"prompt":"ignored"}'}).trim();
  assert.deepEqual(status(),{configured:false});
  assert.equal(existsSync(join(root,'.local')),false);
  assert.match(notify(),/\$resume-setup/);
  assert.equal(notify(),'');
  assert.equal(status().configured,false);
  setup('--login','Student');
  const {directory,ready,repo}=status();
  assert.equal(ready,true);
  assert.equal(repo,null);
  assert.deepEqual(readdirSync(directory).sort(),['latexmkrc','main.tex','resume.cls']);
  const main=join(directory,'main.tex');
  assert.doesNotMatch(readFileSync(main,'utf8'),/original example/);
  assert.match(readFileSync(main,'utf8'),/github.com\/Student/);
  writeFileSync(main,'personal edits');
  setup('--login','Student','--repo','Student/my-resume');
  assert.equal(status().repo,'Student/my-resume');
  assert.equal(readFileSync(main,'utf8'),'personal edits');
  assert.throws(()=>setup('--login','Other'));
  setup('--login','Other','--switch');
  assert.equal(status().repo,null);
  assert.notEqual(status().directory,directory);
  assert.equal(readFileSync(main,'utf8'),'personal edits');
  assert.equal(notify(),'');
  assert.equal(git('diff','--name-only'),'');
  assert.equal(git('ls-files','--others','--exclude-standard'),'');
  assert.equal(git('write-tree'),tree);
});

test('an explicit team checkout transfers only a confirmed identity and personal repository',t=>{
  const {folder,root,setup,status,run}=checkout(t);
  const team=join(folder,'SuperStudents');
  mkdirSync(join(team,'scripts'),{recursive:true});
  mkdirSync(join(team,'data','Student'),{recursive:true});
  writeFileSync(join(team,'scripts','report.mjs'),'throw Error("must not run")');
  writeFileSync(join(team,'data','Student','profile.json'),'do not read');
  const git=(...args)=>run('git',args,team);
  git('init','-q');
  git('config','--local','superstudents.login','Student');
  git('config','--local','superstudents.resumeRepo','Student/local-cv');
  assert.throws(()=>setup('--login','Other','--team',team));
  for (const login of ['../path','intellistream','no space','a--b']) assert.throws(()=>setup('--login',login));
  assert.throws(()=>setup('--login','Student','--repo','Other/other'));
  assert.equal(status().configured,false);
  setup('--login','Student','--team',team);
  assert.deepEqual(JSON.parse(readFileSync(join(root,'.local','setup.json'))),{login:'Student',repo:'Student/local-cv'});
  assert.equal(status().ready,true);
  assert.equal(git('status','--porcelain').includes('.local'),false);
});
