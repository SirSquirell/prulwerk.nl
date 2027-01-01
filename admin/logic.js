/* admin/logic.js
 *
 * De pure logica van het adminportaal: validatie, id's, volgorde, het plan voor een
 * commit en het opslaan via de GitHub API. Geen DOM. De browser laadt dit als
 * AdminLogic (na ../site.js), Node laadt het met require (tools/test-admin.mjs).
 * Het token komt alleen als argument binnen en wordt nooit gelogd of in een foutmelding gezet.
 */
(function (root, factory) {
  var site = typeof module === 'object' && module.exports ? require('../site.js') : root.PrulwerkSite;
  if (typeof module === 'object' && module.exports) module.exports = factory(site);
  else root.AdminLogic = factory(site);
})(typeof self !== 'undefined' ? self : this, function (Site) {
  'use strict';

  var REPO = 'SirSquirell/prulwerk.nl';
  var BRANCH = 'main';
  var API = 'https://api.github.com';
  var JSON_PATH = 'content/site.json';
  var SOFT_MAX_REGEL = 60;
  var MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
  var FIELDS = ['id', 'naam', 'regel', 'status', 'knop', 'url', 'beeld', 'b', 'h', 'alt'];
  // Beelden die door de admin zijn geplaatst eindigen op -<cijfers>.webp (of .jpg bij de JPEG-terugval).
  var ADMIN_IMAGE_RE = /-\d+\.(webp|jpg)$/;
  // Wat er al was, en wat de admin dus nooit verwijdert, wat er ook in site.json staat.
  var PROTECTED = ['asteria.webp', 'evenmatch.webp', 'leto.webp', 'prijswacht.webp', 'klantwerk.webp', 'tokenburner.webp', 'penalty.webp', 'grogg.webp', 'og.png'];
  var ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

  // ---- id's -------------------------------------------------------------------

  function deriveId(naam) {
    var s = String(naam == null ? '' : naam)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return s || 'project';
  }

  function uniqueId(base, existing) {
    var taken = {};
    (existing || []).forEach(function (i) { taken[i] = true; });
    if (!taken[base]) return base;
    var n = 2;
    while (taken[base + '-' + n]) n++;
    return base + '-' + n;
  }

  // ---- validatie --------------------------------------------------------------

  function blank(v) { return typeof v !== 'string' || v.trim() === ''; }

  // Geeft { errors: {veld: tekst}, warnings: {veld: tekst} } voor één project.
  function validateProject(p, all, index) {
    var errors = {}, warnings = {};
    if (blank(p.naam)) errors.naam = 'Vul een naam in.';
    if (blank(p.regel)) errors.regel = 'Vul een regel in.';
    else if (p.regel.trim().length > SOFT_MAX_REGEL) warnings.regel = 'Dit is lang (' + p.regel.trim().length + ' tekens). Korter leest beter.';

    if (typeof p.id !== 'string' || !ID_RE.test(p.id)) {
      errors.id = 'Een id bestaat uit kleine letters, cijfers en streepjes.';
    } else if ((all || []).some(function (q, i) { return i !== index && q.id === p.id; })) {
      errors.id = 'Dit id bestaat al.';
    }

    var url = typeof p.url === 'string' ? p.url.trim() : '';
    if (url) {
      if (!/^https:\/\//i.test(url) || !Site.safeUrl(url)) errors.url = 'Een url begint met https://.';
      else if (blank(p.knop)) errors.knop = 'Vul de tekst van de knop in, want er is een url.';
    } else if (!blank(p.knop)) {
      errors.url = 'De knop heeft een url nodig. Vul een url in of maak de knoptekst leeg.';
    }

    if (blank(p.beeld) || !Site.safeImageName(p.beeld)) errors.beeld = 'Kies een beeld.';
    else if (!(Number.isInteger(p.b) && p.b > 0 && Number.isInteger(p.h) && p.h > 0)) errors.beeld = 'De afmetingen van het beeld ontbreken. Kies het beeld opnieuw.';

    if (blank(p.alt)) warnings.alt = 'Zonder alt-tekst is het beeld onzichtbaar voor screenreaders.';
    return { errors: errors, warnings: warnings };
  }

  // Geeft { ok, kop: {errors}, projecten: [ {errors, warnings} ] }.
  function validateSite(data) {
    var kopErrors = {};
    if (blank(data.kop)) kopErrors.kop = 'Vul een kop in.';
    if (typeof data.kopAccent === 'string' && data.kopAccent && (typeof data.kop !== 'string' || data.kop.indexOf(data.kopAccent) < 0)) {
      kopErrors.kopAccent = 'Dit woord staat niet in de kop.';
    }
    var list = Array.isArray(data.projecten) ? data.projecten : [];
    var results = list.map(function (p, i) { return validateProject(p, list, i); });
    var ok = Object.keys(kopErrors).length === 0 && results.every(function (r) { return Object.keys(r.errors).length === 0; });
    return { ok: ok, kop: kopErrors, projecten: results };
  }

  // ---- bewerken ---------------------------------------------------------------

  function moveProject(list, index, dir) {
    var to = index + dir;
    if (index < 0 || index >= list.length || to < 0 || to >= list.length) return list.slice();
    var out = list.slice();
    var item = out.splice(index, 1)[0];
    out.splice(to, 0, item);
    return out;
  }

  // Vaste sleutelvolgorde, en geen onbekende velden mee.
  function normalizeProject(p) {
    var o = {};
    FIELDS.forEach(function (k) {
      var v = p[k];
      if (k === 'b' || k === 'h') o[k] = Number.isInteger(v) ? v : 0;
      else o[k] = typeof v === 'string' ? v.trim() : '';
    });
    return o;
  }

  function normalizeSite(data) {
    return {
      kop: typeof data.kop === 'string' ? data.kop.trim() : '',
      kopAccent: typeof data.kopAccent === 'string' ? data.kopAccent.trim() : '',
      projecten: (Array.isArray(data.projecten) ? data.projecten : []).map(normalizeProject)
    };
  }

  function toJson(data) {
    return JSON.stringify(normalizeSite(data), null, 2) + '\n';
  }

  function isAdminUpload(name) {
    return PROTECTED.indexOf(name) < 0 && !!Site.safeImageName(name) && ADMIN_IMAGE_RE.test(name);
  }

  function usedImages(data) {
    var s = {};
    (data.projecten || []).forEach(function (p) { if (Site.safeImageName(p.beeld)) s[p.beeld] = true; });
    return s;
  }

  // ---- het plan voor één commit ----------------------------------------------

  // oldData: wat op main staat. newData: wat er nu in de admin staat.
  // pending: { bestandsnaam: base64 } van beelden die nog niet gecommit zijn.
  // uploads: de nieuwe beelden die een project gebruikt. deletes: beelden uit oldData die
  // geen project meer gebruikt en die een eerdere admin-upload zijn. Een beeld dat alleen in
  // deze sessie is gekozen en weer is losgelaten, staat nooit op main en gaat dus nergens heen.
  function planSave(oldData, newData, pending) {
    var used = usedImages(newData);
    var oldUsed = usedImages(oldData || {});
    var uploads = Object.keys(pending || {}).filter(function (n) { return used[n] && Site.safeImageName(n); });
    var deletes = Object.keys(oldUsed).filter(function (n) { return !used[n] && isAdminUpload(n); });
    return { json: toJson(newData), uploads: uploads, deletes: deletes };
  }

  // blobShas: { bestandsnaam: sha } van de aangemaakte blobs.
  function treeEntries(plan, blobShas) {
    var e = [{ path: JSON_PATH, mode: '100644', type: 'blob', content: plan.json }];
    plan.uploads.forEach(function (n) { e.push({ path: n, mode: '100644', type: 'blob', sha: blobShas[n] }); });
    plan.deletes.forEach(function (n) { e.push({ path: n, mode: '100644', type: 'blob', sha: null }); });
    return e;
  }

  function joinNl(parts) {
    if (parts.length < 2) return parts.join('');
    return parts.slice(0, -1).join(', ') + ' en ' + parts[parts.length - 1];
  }

  function commitMessage(oldData, newData) {
    var o = normalizeSite(oldData || {}), n = normalizeSite(newData);
    var oi = o.projecten.map(function (p) { return p.id; }), ni = n.projecten.map(function (p) { return p.id; });
    var added = ni.filter(function (i) { return oi.indexOf(i) < 0; });
    var removed = oi.filter(function (i) { return ni.indexOf(i) < 0; });
    var common = ni.filter(function (i) { return oi.indexOf(i) >= 0; });
    var oldCommon = oi.filter(function (i) { return ni.indexOf(i) >= 0; });
    var parts = [];
    if (added.length) parts.push('project toegevoegd');
    if (removed.length) parts.push('project verwijderd');
    if (common.join() !== oldCommon.join()) parts.push('volgorde');
    var textChanged = o.kop !== n.kop || o.kopAccent !== n.kopAccent || common.some(function (id) {
      var a = o.projecten[oi.indexOf(id)], b = n.projecten[ni.indexOf(id)];
      return ['naam', 'regel', 'status', 'knop', 'url', 'alt'].some(function (k) { return a[k] !== b[k]; });
    });
    if (textChanged) parts.push('tekst');
    if (common.some(function (id) { return o.projecten[oi.indexOf(id)].beeld !== n.projecten[ni.indexOf(id)].beeld; })) parts.push('beeld');
    if (!parts.length) return 'Inhoud: opnieuw opgeslagen via admin';
    var verb = parts.every(function (p) { return p === 'volgorde' || p === 'tekst' || p === 'beeld'; }) ? ' bijgewerkt' : '';
    return 'Inhoud: ' + joinNl(parts) + verb + ' via admin';
  }

  // ---- GitHub -----------------------------------------------------------------

  function ApiError(status, message, kind) {
    var e = new Error(message);
    e.name = 'ApiError';
    e.status = status;
    e.kind = kind || 'api';
    return e;
  }

  function describeStatus(status) {
    if (status === 401) return 'GitHub accepteert het token niet. Maak een nieuw token en probeer het opnieuw.';
    if (status === 403) return 'GitHub weigert dit. Het token mist rechten, of er zijn te veel verzoeken geweest. Wacht even of controleer het token.';
    if (status === 404) return 'GitHub kan de repo of het bestand niet vinden met dit token.';
    if (status === 409 || status === 422) return 'GitHub weigerde de wijziging.';
    if (status === 0) return 'Geen verbinding met GitHub. Controleer je internet en probeer het opnieuw.';
    return 'GitHub gaf een fout (' + status + ').';
  }

  function api(fetchFn, token, method, path, body) {
    var init = {
      method: method,
      cache: 'no-store',
      headers: {
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer ' + token,
        'X-GitHub-Api-Version': '2022-11-28'
      }
    };
    if (body !== undefined) {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(body);
    }
    return Promise.resolve().then(function () { return fetchFn(API + path, init); }).then(
      function (res) {
        if (res.ok) return res.json();
        return res.json().catch(function () { return {}; }).then(function (b) {
          var e = ApiError(res.status, describeStatus(res.status));
          e.detail = b && typeof b.message === 'string' ? b.message : '';
          throw e;
        });
      },
      function () { throw ApiError(0, describeStatus(0), 'network'); }
    );
  }

  function verifyToken(fetchFn, token) {
    return api(fetchFn, token, 'GET', '/repos/' + REPO).then(function (repo) {
      if (!repo || !repo.permissions || repo.permissions.push !== true) {
        throw ApiError(403, 'Dit token mag niets schrijven in ' + REPO + '. Maak een token met Contents: Read and write voor alleen deze repo.', 'nopush');
      }
      return repo;
    }, function (e) {
      if (e.status === 404) throw ApiError(404, 'Dit token heeft geen toegang tot ' + REPO + '. Kies bij het maken van het token precies deze repo.', 'norepo');
      throw e;
    });
  }

  function utf8FromBase64(b64) {
    var bin = atob(String(b64).replace(/\s/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  // Haalt site.json van main (niet de gecachete Pages-versie) en onthoudt de kop van main.
  function loadSite(fetchFn, token) {
    return api(fetchFn, token, 'GET', '/repos/' + REPO + '/git/ref/heads/' + BRANCH).then(function (ref) {
      var head = ref.object.sha;
      return api(fetchFn, token, 'GET', '/repos/' + REPO + '/contents/' + JSON_PATH + '?ref=' + head).then(function (file) {
        var data = JSON.parse(utf8FromBase64(file.content));
        return { data: data, fileSha: file.sha, headSha: head };
      });
    });
  }

  function conflict() {
    return ApiError(409, 'Er is intussen iets op de site veranderd. Laad opnieuw en doe je wijziging nog eens.', 'conflict');
  }

  // base: { headSha, fileSha } zoals bij het laden. pending: { naam: base64 }.
  // Eén commit op main; nooit force. Is main sinds het laden veranderd, dan is er een
  // conflict en gebeurt er niets, tenzij site.json zelf ongewijzigd is gebleven.
  function save(opts) {
    var f = opts.fetchFn, t = opts.token, step = opts.onStep || function () {};
    var plan = planSave(opts.oldData, opts.newData, opts.pending);
    var message = commitMessage(opts.oldData, opts.newData);
    var r = '/repos/' + REPO;
    var head, baseTree, blobShas = {};

    step('Laatste stand ophalen');
    return api(f, t, 'GET', r + '/git/ref/heads/' + BRANCH).then(function (ref) {
      head = ref.object.sha;
      if (head === opts.base.headSha) return;
      return api(f, t, 'GET', r + '/contents/' + JSON_PATH + '?ref=' + head).then(function (file) {
        if (file.sha !== opts.base.fileSha) throw conflict();
      });
    }).then(function () {
      return api(f, t, 'GET', r + '/git/commits/' + head);
    }).then(function (commit) {
      baseTree = commit.tree.sha;
      var chain = Promise.resolve();
      plan.uploads.forEach(function (name, i) {
        chain = chain.then(function () {
          step('Beeld uploaden (' + (i + 1) + ' van ' + plan.uploads.length + ')');
          return api(f, t, 'POST', r + '/git/blobs', { content: opts.pending[name], encoding: 'base64' }).then(function (b) { blobShas[name] = b.sha; });
        });
      });
      return chain;
    }).then(function () {
      step('Wijzigingen samenvoegen');
      return api(f, t, 'POST', r + '/git/trees', { base_tree: baseTree, tree: treeEntries(plan, blobShas) });
    }).then(function (tree) {
      var entry = (tree.tree || []).filter(function (e) { return e.path === JSON_PATH; })[0];
      return api(f, t, 'POST', r + '/git/commits', { message: message, tree: tree.sha, parents: [head] }).then(function (commit) {
        step('Opslaan');
        return api(f, t, 'PATCH', r + '/git/refs/heads/' + BRANCH, { sha: commit.sha, force: false }).then(function () {
          return { commitSha: commit.sha, commitUrl: 'https://github.com/' + REPO + '/commit/' + commit.sha, fileSha: entry ? entry.sha : null, message: message, plan: plan };
        }, function (e) {
          if (e.status === 422 || e.status === 409) throw conflict();
          throw e;
        });
      });
    });
  }

  return {
    REPO: REPO, BRANCH: BRANCH, JSON_PATH: JSON_PATH, SOFT_MAX_REGEL: SOFT_MAX_REGEL, MAX_UPLOAD_BYTES: MAX_UPLOAD_BYTES,
    deriveId: deriveId, uniqueId: uniqueId,
    validateProject: validateProject, validateSite: validateSite,
    moveProject: moveProject, normalizeSite: normalizeSite, toJson: toJson,
    isAdminUpload: isAdminUpload, planSave: planSave, treeEntries: treeEntries, commitMessage: commitMessage,
    verifyToken: verifyToken, loadSite: loadSite, save: save, describeStatus: describeStatus
  };
});
