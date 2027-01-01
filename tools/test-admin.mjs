// tools/test-admin.mjs
//
// Test van de pure logica van het adminportaal (admin/logic.js) en van site.js, met een
// nagebootste fetch. Geen dependencies, geen netwerk:
//
//   node tools/test-admin.mjs
//
// Wat dit NIET test: het echte opslaan naar GitHub (er is geen token), de knoppen en
// velden van de admin zelf, en het verkleinen van een beeld in de browser (canvas).

import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const Site = require(join(root, 'site.js'));
const L = require(join(root, 'admin', 'logic.js'));

let failed = 0, passed = 0;
async function test(name, fn) {
  try { await fn(); passed++; console.log('ok   ' + name); }
  catch (e) { failed++; console.log('FOUT ' + name + '\n      ' + (e && e.message)); }
}

const siteJson = JSON.parse(readFileSync(join(root, 'content', 'site.json'), 'utf8'));
const clone = (x) => JSON.parse(JSON.stringify(x));
const good = () => ({ id: 'nieuw', naam: 'Nieuw', regel: 'Een regel.', status: '', knop: 'Open', url: 'https://x.prulwerk.nl', beeld: 'nieuw-1700000000000.webp', b: 600, h: 400, alt: 'Een beeld' });

// ---- site.json zelf -------------------------------------------------------

function webpSize(buf) {
  const t = buf.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (t === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8L') { const b = buf.readUInt32LE(21); return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]; }
  throw new Error('onbekend webp: ' + t);
}

await test('site.json: zeven projecten, geldig volgens de eigen validatie', () => {
  assert.equal(siteJson.projecten.length, 7);
  const v = L.validateSite(siteJson);
  assert.equal(v.ok, true, JSON.stringify(v));
  v.projecten.forEach((r) => assert.deepEqual(r.warnings, {}));
});
await test('site.json: elk beeld bestaat en b en h kloppen met het bestand', () => {
  for (const p of siteJson.projecten) {
    const [w, h] = webpSize(readFileSync(join(root, p.beeld)));
    assert.deepEqual([p.b, p.h], [w, h], p.beeld);
  }
});
await test('site.json: de zeven doel-urls zijn de bestaande', () => {
  assert.deepEqual(siteJson.projecten.map((p) => p.url), [
    'https://asteria.prulwerk.nl', 'https://evenmatch.prulwerk.nl', 'https://leto.prulwerk.nl/demo/',
    'https://prijs.prulwerk.nl', '', 'https://tokenburner.prulwerk.nl', 'https://penalty.prulwerk.nl']);
});
await test('geen innerHTML, insertAdjacentHTML of document.write in site.js, index.html en admin', () => {
  for (const f of ['site.js', 'index.html', 'admin/index.html', 'admin/logic.js']) {
    const s = readFileSync(join(root, f), 'utf8');
    assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(s), f);
  }
});
await test('index.html laadt geen andere host', () => {
  const s = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(!/api\.github\.com/.test(s));
});

// ---- site.js --------------------------------------------------------------

await test('planRows: de indeling van de rijen', () => {
  const t = (n) => Site.planRows(n).map((r) => r.count).join(',');
  assert.equal(t(0), ''); assert.equal(t(1), '1'); assert.equal(t(2), '2'); assert.equal(t(3), '2,1');
  assert.equal(t(4), '2,2'); assert.equal(t(5), '2,3'); assert.equal(t(6), '2,3,1'); assert.equal(t(7), '2,3,2');
  assert.equal(t(8), '2,3,3'); assert.equal(t(9), '2,3,2,2'); assert.equal(t(10), '2,3,2,3'); assert.equal(t(11), '2,3,2,3,1');
  assert.equal(Site.planRows(6)[2].type, 'band');
});
await test('safeUrl: alleen https', () => {
  assert.equal(Site.safeUrl('https://a.nl/x'), 'https://a.nl/x');
  for (const bad of ['http://a.nl', 'javascript:alert(1)', 'data:text/html,x', '//a.nl', 'https://', 'https://a b.nl', '', null, 5]) assert.equal(Site.safeUrl(bad), null, String(bad));
});
await test('safeImageName: geen paden of schema\'s', () => {
  assert.equal(Site.safeImageName('a-1.webp'), 'a-1.webp');
  for (const bad of ['../x.webp', 'a/b.webp', 'https://x/a.webp', 'A.webp', 'a.svg', '.webp', 'a.webp ', 'javascript:a.png', null]) assert.equal(Site.safeImageName(bad), null, String(bad));
});

// ---- id's -----------------------------------------------------------------

await test('deriveId en uniqueId', () => {
  assert.equal(L.deriveId('Klantwerk: schoonmaak'), 'klantwerk-schoonmaak');
  assert.equal(L.deriveId('  Café Ünï  '), 'cafe-uni');
  assert.equal(L.deriveId('Tokenburner 4000'), 'tokenburner-4000');
  assert.equal(L.deriveId('!!!'), 'project');
  assert.equal(L.deriveId(''), 'project');
  assert.equal(L.uniqueId('leto', ['leto']), 'leto-2');
  assert.equal(L.uniqueId('leto', ['leto', 'leto-2']), 'leto-3');
  assert.equal(L.uniqueId('nieuw', ['leto']), 'nieuw');
});

// ---- validatie ------------------------------------------------------------

await test('validateProject: een goed project heeft geen fouten', () => {
  const p = good();
  assert.deepEqual(L.validateProject(p, [p], 0).errors, {});
});
await test('validateProject: naam en regel verplicht', () => {
  const p = good(); p.naam = ' '; p.regel = '';
  const e = L.validateProject(p, [p], 0).errors;
  assert.ok(e.naam && e.regel);
});
await test('validateProject: id uniek en van de juiste vorm', () => {
  const a = good(), b = good();
  assert.ok(L.validateProject(b, [a, b], 1).errors.id);
  b.id = 'Hoofdletter'; assert.ok(L.validateProject(b, [b], 0).errors.id);
  b.id = 'a_b'; assert.ok(L.validateProject(b, [b], 0).errors.id);
  b.id = 'a-b-2'; assert.equal(L.validateProject(b, [b], 0).errors.id, undefined);
});
await test('validateProject: url leeg of https, knop verplicht bij url', () => {
  const p = good();
  p.url = 'http://x.nl'; assert.ok(L.validateProject(p, [p], 0).errors.url);
  p.url = 'javascript:alert(1)'; assert.ok(L.validateProject(p, [p], 0).errors.url);
  p.url = 'https://x.nl'; p.knop = ''; assert.ok(L.validateProject(p, [p], 0).errors.knop);
  p.url = ''; p.knop = ''; assert.deepEqual(L.validateProject(p, [p], 0).errors, {});
  p.knop = 'Open'; assert.ok(L.validateProject(p, [p], 0).errors.url);
});
await test('validateProject: zonder beeld niet opslaan, regel boven 60 is alleen een waarschuwing', () => {
  const p = good(); p.beeld = '';
  assert.ok(L.validateProject(p, [p], 0).errors.beeld);
  p.beeld = '../x.webp'; assert.ok(L.validateProject(p, [p], 0).errors.beeld);
  p.beeld = 'x.webp'; p.b = 0; assert.ok(L.validateProject(p, [p], 0).errors.beeld);
  const q = good(); q.regel = 'x'.repeat(61);
  const r = L.validateProject(q, [q], 0);
  assert.deepEqual(r.errors, {}); assert.ok(r.warnings.regel);
  q.regel = 'x'.repeat(60); assert.equal(L.validateProject(q, [q], 0).warnings.regel, undefined);
});
await test('validateSite: kop verplicht, accentwoord moet in de kop staan', () => {
  const d = clone(siteJson);
  d.kopAccent = 'nergens'; assert.ok(L.validateSite(d).kop.kopAccent);
  d.kopAccent = ''; assert.equal(L.validateSite(d).ok, true);
  d.kop = ''; assert.ok(L.validateSite(d).kop.kop);
});

// ---- volgorde -------------------------------------------------------------

await test('moveProject: omhoog, omlaag en de randen', () => {
  const l = ['a', 'b', 'c'];
  assert.deepEqual(L.moveProject(l, 1, -1), ['b', 'a', 'c']);
  assert.deepEqual(L.moveProject(l, 1, 1), ['a', 'c', 'b']);
  assert.deepEqual(L.moveProject(l, 0, -1), l);
  assert.deepEqual(L.moveProject(l, 2, 1), l);
  assert.deepEqual(l, ['a', 'b', 'c']);
});

// ---- het plan en de tree --------------------------------------------------

await test('tree: een oorspronkelijk beeld wordt nooit verwijderd', () => {
  const old = clone(siteJson), nw = clone(siteJson);
  nw.projecten[0].beeld = 'asteria-1700000000000.webp';
  const plan = L.planSave(old, nw, { 'asteria-1700000000000.webp': 'QUJD' });
  assert.deepEqual(plan.uploads, ['asteria-1700000000000.webp']);
  assert.deepEqual(plan.deletes, []);
  // en ook niet als een project weg is
  const nw2 = clone(siteJson); nw2.projecten.splice(0, 7);
  assert.deepEqual(L.planSave(old, nw2, {}).deletes, []);
  // en ook niet als een naam zich als admin-upload voordoet maar beschermd is
  assert.equal(L.isAdminUpload('grogg.webp'), false);
  assert.equal(L.isAdminUpload('og.png'), false);
});
await test('tree: een ongebruikte eerdere admin-upload wordt verwijderd', () => {
  const old = clone(siteJson); old.projecten[0].beeld = 'asteria-1700000000000.webp';
  const nw = clone(siteJson);
  const plan = L.planSave(old, nw, {});
  assert.deepEqual(plan.deletes, ['asteria-1700000000000.webp']);
  const e = L.treeEntries(plan, {});
  const del = e.find((x) => x.path === 'asteria-1700000000000.webp');
  assert.equal(del.sha, null);
  assert.equal(e[0].path, 'content/site.json');
});
await test('tree: een admin-upload die nog gebruikt wordt, blijft', () => {
  const old = clone(siteJson); old.projecten[0].beeld = 'asteria-1700000000000.webp';
  const plan = L.planSave(old, clone(old), {});
  assert.deepEqual(plan.deletes, []);
});
await test('tree: een beeld dat alleen in deze sessie is gekozen en losgelaten gaat nergens heen', () => {
  const old = clone(siteJson), nw = clone(siteJson);
  const plan = L.planSave(old, nw, { 'x-1700000000001.webp': 'QUJD' });
  assert.deepEqual(plan.uploads, []);
  assert.deepEqual(plan.deletes, []);
});
await test('tree: niet-bestandsnamen komen er nooit in', () => {
  const old = clone(siteJson); old.projecten[0].beeld = '../evil-1.webp';
  assert.deepEqual(L.planSave(old, clone(siteJson), {}).deletes, []);
});
await test('commitMessage', () => {
  const o = clone(siteJson);
  const a = clone(o); a.projecten.reverse();
  assert.equal(L.commitMessage(o, a), 'Inhoud: volgorde bijgewerkt via admin');
  const b = clone(a); b.projecten[0].regel = 'Anders.';
  assert.equal(L.commitMessage(o, b), 'Inhoud: volgorde en tekst bijgewerkt via admin');
  const c = clone(o); c.projecten.push(good());
  assert.equal(L.commitMessage(o, c), 'Inhoud: project toegevoegd via admin');
  const d = clone(o); d.projecten.pop(); d.projecten[0].naam = 'X';
  assert.equal(L.commitMessage(o, d), 'Inhoud: project verwijderd en tekst via admin');
});
await test('toJson: vaste sleutelvolgorde, ingesprongen, eindigt op een newline', () => {
  const s = L.toJson(siteJson);
  // Een checkout op Windows (core.autocrlf) geeft CRLF; in de repo en via de GitHub API is het LF.
  assert.equal(s, readFileSync(join(root, 'content', 'site.json'), 'utf8').replace(/\r\n/g, '\n'));
});

// ---- GitHub, nagebootst ---------------------------------------------------

const TOKEN = 'github_pat_GEHEIM_123';
const res = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body });

function fakeGitHub(over = {}) {
  const calls = [];
  const state = { head: 'h1', fileSha: 'f1', ...over };
  const fn = async (url, init) => {
    const path = url.replace('https://api.github.com', '');
    const method = init.method;
    calls.push({ method, path, body: init.body ? JSON.parse(init.body) : undefined, headers: init.headers });
    if (over.handler) { const r = over.handler(method, path, calls); if (r) return r; }
    if (method === 'GET' && path.endsWith('/git/ref/heads/main')) return res(200, { object: { sha: state.head } });
    if (method === 'GET' && path.includes('/contents/content/site.json')) return res(200, { sha: state.fileSha, content: Buffer.from(JSON.stringify(siteJson)).toString('base64') });
    if (method === 'GET' && path.includes('/git/commits/')) return res(200, { tree: { sha: 't1' } });
    if (method === 'POST' && path.endsWith('/git/blobs')) return res(201, { sha: 'blob-' + calls.length });
    if (method === 'POST' && path.endsWith('/git/trees')) return res(201, { sha: 't2', tree: [{ path: 'content/site.json', sha: 'f2' }] });
    if (method === 'POST' && path.endsWith('/git/commits')) return res(201, { sha: 'c2' });
    if (method === 'PATCH' && path.endsWith('/git/refs/heads/main')) return res(200, {});
    return res(404, { message: 'Not Found' });
  };
  return { fn, calls };
}

const base = { headSha: 'h1', fileSha: 'f1' };
function changed() {
  const nw = clone(siteJson);
  nw.projecten[0].beeld = 'asteria-1700000000000.webp'; nw.projecten[0].b = 600; nw.projecten[0].h = 400;
  nw.projecten.reverse();
  return nw;
}

await test('opslaan: één commit via de Git Data API, zonder force, met de juiste inhoud', async () => {
  const gh = fakeGitHub();
  const steps = [];
  const r = await L.save({ fetchFn: gh.fn, token: TOKEN, oldData: siteJson, newData: changed(), pending: { 'asteria-1700000000000.webp': 'QUJD' }, base, onStep: (s) => steps.push(s) });
  const seq = gh.calls.map((c) => c.method + ' ' + c.path.replace('/repos/SirSquirell/prulwerk.nl', ''));
  assert.deepEqual(seq, [
    'GET /git/ref/heads/main', 'GET /git/commits/h1', 'POST /git/blobs', 'POST /git/trees', 'POST /git/commits', 'PATCH /git/refs/heads/main']);
  const blob = gh.calls[2].body; assert.deepEqual(blob, { content: 'QUJD', encoding: 'base64' });
  const tree = gh.calls[3].body; assert.equal(tree.base_tree, 't1');
  const paths = tree.tree.map((x) => x.path);
  assert.deepEqual(paths, ['content/site.json', 'asteria-1700000000000.webp']);
  assert.equal(tree.tree[0].content, L.toJson(changed()));
  const commit = gh.calls[4].body; assert.deepEqual(commit.parents, ['h1']); assert.equal(commit.tree, 't2');
  assert.ok(commit.message.startsWith('Inhoud: '));
  assert.deepEqual(gh.calls[5].body, { sha: 'c2', force: false });
  assert.equal(r.commitUrl, 'https://github.com/SirSquirell/prulwerk.nl/commit/c2');
  assert.equal(r.fileSha, 'f2');
  assert.ok(steps.length >= 4);
  gh.calls.forEach((c) => assert.equal(c.headers.Authorization, 'Bearer ' + TOKEN));
});
await test('opslaan: een ongebruikte admin-upload gaat mee met sha null', async () => {
  const old = clone(siteJson); old.projecten[0].beeld = 'asteria-1700000000000.webp';
  const gh = fakeGitHub();
  await L.save({ fetchFn: gh.fn, token: TOKEN, oldData: old, newData: clone(siteJson), pending: {}, base });
  const tree = gh.calls.find((c) => c.path.endsWith('/git/trees')).body.tree;
  assert.deepEqual(tree.find((x) => x.path === 'asteria-1700000000000.webp'), { path: 'asteria-1700000000000.webp', mode: '100644', type: 'blob', sha: null });
  assert.ok(!tree.some((x) => x.path === 'asteria.webp'));
});
await test('opslaan: een geweigerde PATCH is een conflict en wordt niet herhaald of geforceerd', async () => {
  const gh = fakeGitHub({ handler: (m, p) => (m === 'PATCH' ? res(422, { message: 'Update is not a fast forward' }) : null) });
  await assert.rejects(L.save({ fetchFn: gh.fn, token: TOKEN, oldData: siteJson, newData: changed(), pending: { 'asteria-1700000000000.webp': 'QUJD' }, base }),
    (e) => e.kind === 'conflict' && /opnieuw/i.test(e.message));
  assert.equal(gh.calls.filter((c) => c.method === 'PATCH').length, 1);
  assert.equal(gh.calls.find((c) => c.method === 'PATCH').body.force, false);
});
await test('opslaan: main verplaatst en site.json veranderd is een conflict, voor er iets geschreven wordt', async () => {
  const gh = fakeGitHub({ head: 'h9', fileSha: 'f9' });
  await assert.rejects(L.save({ fetchFn: gh.fn, token: TOKEN, oldData: siteJson, newData: changed(), pending: {}, base }), (e) => e.kind === 'conflict');
  assert.ok(!gh.calls.some((c) => c.method !== 'GET'));
});
await test('opslaan: main verplaatst maar site.json ongewijzigd gaat door op de nieuwe kop', async () => {
  const gh = fakeGitHub({ head: 'h9', fileSha: 'f1' });
  await L.save({ fetchFn: gh.fn, token: TOKEN, oldData: siteJson, newData: changed(), pending: { 'asteria-1700000000000.webp': 'QUJD' }, base });
  assert.deepEqual(gh.calls.find((c) => c.path.endsWith('/git/commits') && c.method === 'POST').body.parents, ['h9']);
});
await test('opslaan: andere fouten blijven een gewone fout, zonder token in de tekst', async () => {
  const gh = fakeGitHub({ handler: (m, p) => (m === 'POST' && p.endsWith('/git/trees') ? res(403, { message: 'Resource not accessible by personal access token ' + TOKEN }) : null) });
  await assert.rejects(L.save({ fetchFn: gh.fn, token: TOKEN, oldData: siteJson, newData: changed(), pending: { 'asteria-1700000000000.webp': 'QUJD' }, base }),
    (e) => e.status === 403 && e.kind === 'api' && !e.message.includes(TOKEN));
});
await test('opslaan: een netwerkfout geeft een begrijpelijke melding', async () => {
  await assert.rejects(L.save({ fetchFn: async () => { throw new TypeError('Failed to fetch'); }, token: TOKEN, oldData: siteJson, newData: changed(), pending: {}, base }),
    (e) => e.kind === 'network' && /verbinding/i.test(e.message));
});
await test('inloggen: token zonder push-recht, ongeldig token, geen toegang', async () => {
  const ok = fakeGitHub({ handler: (m, p) => (p === '/repos/SirSquirell/prulwerk.nl' ? res(200, { permissions: { push: true } }) : null) });
  assert.ok(await L.verifyToken(ok.fn, TOKEN));
  const nopush = fakeGitHub({ handler: () => res(200, { permissions: { push: false, pull: true } }) });
  await assert.rejects(L.verifyToken(nopush.fn, TOKEN), (e) => e.kind === 'nopush' && /Contents/.test(e.message));
  const nopermissions = fakeGitHub({ handler: () => res(200, {}) });
  await assert.rejects(L.verifyToken(nopermissions.fn, TOKEN), (e) => e.kind === 'nopush');
  const bad = fakeGitHub({ handler: () => res(401, { message: 'Bad credentials' }) });
  await assert.rejects(L.verifyToken(bad.fn, TOKEN), (e) => e.status === 401 && !e.message.includes(TOKEN));
  const none = fakeGitHub({ handler: () => res(404, { message: 'Not Found' }) });
  await assert.rejects(L.verifyToken(none.fn, TOKEN), (e) => e.kind === 'norepo');
});
await test('laden: leest site.json van main met de sha van het bestand en de kop', async () => {
  const gh = fakeGitHub();
  const r = await L.loadSite(gh.fn, TOKEN);
  assert.equal(r.fileSha, 'f1'); assert.equal(r.headSha, 'h1');
  assert.equal(r.data.projecten.length, 7);
  assert.ok(gh.calls[1].path.includes('ref=h1'));
});

console.log(`\n${passed} geslaagd, ${failed} mislukt.`);
process.exit(failed ? 1 : 0);
