import assert from 'node:assert/strict';
import {readFile, readdir, stat} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const checks = [];
const pass = (message) => { checks.push(message); console.log(`PASS ${message}`); };
const read = (name) => readFile(path.join(root, name), 'utf8');
const files = await readdir(publicDir);
const preserved = ['OpenDotViews', 'createInitialOpenDotState', 'OPENDOT_INITIAL_DATA', 'openDotDetail'];
const forbidden = new RegExp(['hel'+'son', 'Pi'+' Native', 'AiNative'+'Crm', 'Fo'+'lio', 'Open'+'Dot'].join('|'), 'i');
let restrictedSyntaxChecks = 0;
for (const name of files) {
  const file = path.join(publicDir, name);
  assert.ok((await stat(file)).size > 0, `Empty file: ${name}`);
  const text = await readFile(file, 'utf8');
  assert.doesNotMatch(text, /<title>\s*(?:404|not found)|404 Not Found/i);
  if (/\.(js|css)$/.test(name)) assert.doesNotMatch(text, /<!doctype html|<html[\s>]/i);
  const cleaned = preserved.reduce((s, symbol) => s.replaceAll(symbol, ''), text);
  assert.doesNotMatch(cleaned, forbidden, `Old brand in ${name}`);
  if (name.endsWith('.js')) {
    const result = spawnSync(process.execPath, ['--check', file], {encoding: 'utf8'});
    if (result.error?.code === 'EPERM') {
      new vm.Script(text, {filename: name});
      restrictedSyntaxChecks++;
    } else assert.equal(result.status, 0, result.stderr || String(result.error));
    assert.doesNotMatch(text, /\bfetch\s*\(/, `Static demo must not call a missing API: ${name}`);
  }
  if (name.endsWith('.html')) {
    assert.match(text, /<title>NexusFlow.*Seele<\/title>/);
    assert.match(text, /rel="icon"[^>]+data:image\/svg\+xml/);
    assert.doesNotMatch(text, /<(?:script|link)[^>]+(?:src|href)="https?:/);
    for (const m of text.matchAll(/(?:src|href)="([^"#]+)(?:#[^"]*)?"/g)) {
      if (/^(?:data:|https?:|mailto:)/.test(m[1])) continue;
      const target = path.resolve(publicDir, m[1].split('?')[0]);
      assert.ok((await stat(target)).size > 0, `Missing asset ${m[1]}`);
    }
  }
}
pass('All assets nonempty, valid, local and free of visible legacy branding');
pass(`${files.filter(x=>x.endsWith('.js')).length} public JavaScript syntax checks${restrictedSyntaxChecks ? ' (VM parser fallback: host blocks child processes; run node --check directly in PowerShell)' : ' via node --check'}`);

const c = {window: {}};
vm.createContext(c);
vm.runInContext(await read('public/data.js'), c);
vm.runInContext(await read('public/views.js'), c);
const d = c.window.createInitialOpenDotState();
const V = c.window.OpenDotViews;
assert.equal(d.ownerProfile.preferredAddress, 'Seele');
assert.equal(d.theme, 'dark');
const dotIds = new Set(d.dots.map(x => x.id));
const approvalIds = new Set(d.approvals.map(x => x.id));
assert.equal(dotIds.size, d.dots.length);
assert.equal(approvalIds.size, d.approvals.length);
for (const dot of d.dots) {
  assert.ok(d.memories[dot.workspaceJid]);
  assert.ok(Array.isArray(d.conversations[dot.id]));
}
for (const group of d.groups) {
  group.memberIds.forEach(id => assert.ok(dotIds.has(id)));
  group.messages.forEach(m => {
    if (m.dotId) assert.ok(dotIds.has(m.dotId));
    if (m.approvalId) assert.ok(approvalIds.has(m.approvalId));
  });
}
for (const a of d.approvals) {
  assert.ok(dotIds.has(a.dotId));
  if (a.linkedGoalId) assert.equal(d.goals.find(g=>g.id===a.linkedGoalId)?.approvalId, a.id);
  if (a.groupId) assert.ok(d.groups.find(g=>g.id===a.groupId)?.messages.some(m=>m.approvalId===a.id));
  if (a.smartHomeDeviceId) assert.ok(d.smartHome.devices.some(x=>x.id===a.smartHomeDeviceId));
}
pass('Agent, group, memory, approval and goal references are consistent');

let renders = 0;
const render = (html) => { assert.ok(typeof html === 'string' && html.length > 0); assert.doesNotMatch(html, forbidden); renders++; };
for (const dot of d.dots) render(V.renderDotChat(d, dot.id));
for (const group of d.groups) render(V.renderGroupChat(d, group.id));
for (const tab of ['bots','groups']) render(V.renderBotsTeam(d, tab));
for (const tab of ['all','running','attention','completed','routines']) {d.workTab=tab; render(V.renderWork(d));}
render(V.renderAttentionPage(d));
for (const workspace of Object.keys(d.memories)) {d.memoryWorkspaceJid=workspace;render(V.renderMemory(d));}
for (const section of ['smart-home','skills','mcps','plugins']) render(V.renderCapabilities(d,section));
render(V.renderUsage(d));
for (const section of ['general','appearance','channels','devices','owner','models','about']) {d.settingsSection=section;render(V.renderSettings(d));}
for (const a of d.approvals) {d.sheet={open:true,mode:'approval',targetId:a.id};render(V.renderContextSheet(d));}
for (const dot of d.dots) {d.sheet={open:true,mode:'dot-detail',targetId:dot.id,subTab:'capabilities'};render(V.renderContextSheet(d));}
pass(`${renders} desktop view/data combinations rendered without exceptions`);

for (const name of ['app.js','mobile.js']) assert.match(await read('public/'+name), /const STORAGE_KEY = 'nexus-flow_demo_state_v1'/);
assert.match(await read('public/arch-modal.js'), /sessionStorage/);
pass('Desktop/mobile state uses the requested isolated key; introduction uses session storage');

function luminance(hex) {
  const rgb = hex.replace('#','').match(/../g).map(h => parseInt(h,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
}
const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
for (const name of ['styles.css','mobile.css']) {
  const css=await read('public/'+name);
  for(const selector of [':root','[data-theme="dark"]']) {
    const start=css.indexOf(selector+' {'); const block=css.slice(start,css.indexOf('}',start));
    const token=k=>block.match(new RegExp('--'+k+':\\s*(#[0-9a-fA-F]{6})'))?.[1];
    assert.ok(contrast(token('button-bg'),'#FFFFFF')>=4.5);
    assert.ok(contrast(token('muted'),token('bg'))>=4.5);
  }
}
pass('Light/dark filled buttons and secondary text meet 4.5:1 contrast');

const vercel=JSON.parse(await read('vercel.json'));
const wrangler=JSON.parse(await read('wrangler.jsonc'));
assert.equal(vercel.outputDirectory,'public');
assert.equal(vercel.cleanUrls,true);
assert.ok(vercel.rewrites.some(x=>x.source==='/mobile'&&x.destination==='/mobile.html'));
assert.equal(wrangler.name,'nexus-flow-demo');
assert.equal(wrangler.assets.binding,'ASSETS');
assert.equal(wrangler.assets.directory,'./public');
assert.equal(wrangler.assets.html_handling,'none');
const {default: worker}=await import('../src/worker.js');
for(const pathname of ['/mobile','/mobile/','/','/styles.css','/missing']) {
  let requestSeen;
  const response=await worker.fetch(new Request('https://demo.example'+pathname+'?qa=1'),{ASSETS:{fetch:async request=>{requestSeen=request;return new Response('asset');}}});
  assert.equal(response.status,200);
  assert.equal(new URL(requestSeen.url).pathname,/^\/mobile\/?$/.test(pathname)?'/mobile.html':pathname);
  assert.equal(new URL(requestSeen.url).search,'?qa=1');
}
pass('Vercel configuration and Worker rewrite/passthrough/query behavior');
console.log(`\n${checks.length} acceptance groups passed.`);
