/* site.js
 *
 * De weergave van de galerij, gedeeld door index.html en admin/index.html, zodat het
 * voorbeeld in de admin en de echte pagina niet uit elkaar lopen. De inhoud komt uit
 * content/site.json. Alle tekst gaat via textContent en setAttribute, nooit via
 * HTML-parsing van tekst: site.json wordt door de admin geschreven en is dus invoer.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PrulwerkSite = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Geen paden en geen schema's: alleen een bestandsnaam in de root.
  var IMAGE_RE = /^[a-z0-9][a-z0-9._-]*\.(webp|png|jpg|jpeg)$/;

  function safeUrl(u) {
    if (typeof u !== 'string') return null;
    u = u.trim();
    if (!/^https:\/\//i.test(u) || /[\s\u0000-\u001f]/.test(u)) return null;
    try {
      return new URL(u).protocol === 'https:' ? u : null;
    } catch (e) {
      return null;
    }
  }

  function safeImageName(n) {
    return typeof n === 'string' && IMAGE_RE.test(n) ? n : null;
  }

  // De indeling van de rijen. Altijd eerst twee naast elkaar (7 : 5), dan drie staand,
  // en zo verder. Blijft er van een rij minder over dan hij nodig heeft, dan beslist
  // wat er nog is: één wordt een brede band, twee een paar, drie (na de eerste rij) een
  // rij van drie. Zes projecten geven dus 2, 3, 1 en zeven geven 2, 3, 2.
  function planRows(n) {
    var rows = [];
    var left = Math.max(0, n | 0);
    var cycle = ['pair', 'triple'];
    var i = 0;
    while (left > 0) {
      var type = cycle[i % 2];
      if (left === 1) type = 'band';
      else if (left === 2) type = 'pair';
      else if (left === 3 && i > 0) type = 'triple';
      var count = type === 'band' ? 1 : type === 'pair' ? 2 : 3;
      rows.push({ type: type, count: count });
      left -= count;
      i++;
    }
    return rows;
  }

  // Beeldverhouding per plek in de rij.
  var RATIO = {
    pair: ['r43', 'r11'],
    triple: ['r34', 'r34', 'r34'],
    band: ['r43']
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function str(v) {
    return typeof v === 'string' ? v : '';
  }

  function posInt(v) {
    return typeof v === 'number' && isFinite(v) && v > 0 && Math.floor(v) === v ? v : 0;
  }

  // opts.imageSrc(naam): waar het beeld staat (de admin zit in een submap).
  // opts.preview: links openen in een nieuw tabblad.
  // opts.animate: false = geen entree (voorbeeld, dat bij elke toets opnieuw bouwt).
  function tile(p, index, ratioClass, big, opts) {
    var art = el('article', 'tile' + (opts.animate === false ? '' : ' up'));
    art.setAttribute('data-id', str(p.id));
    if (opts.animate !== false) art.style.setProperty('animation-delay', (0.14 + Math.min(index, 8) * 0.07).toFixed(2) + 's');

    var ph = el('div', 'ph ' + ratioClass);
    var name = safeImageName(p.beeld);
    if (name) {
      var img = document.createElement('img');
      img.setAttribute('src', opts.imageSrc ? opts.imageSrc(name) : name);
      img.setAttribute('alt', str(p.alt));
      var b = posInt(p.b), h = posInt(p.h);
      if (b && h) {
        img.setAttribute('width', String(b));
        img.setAttribute('height', String(h));
      }
      img.setAttribute('decoding', 'async');
      if (index >= 2) img.setAttribute('loading', 'lazy');
      ph.appendChild(img);
    }
    art.appendChild(ph);

    var txt = el('div', 'txt');
    var head = el('div', 'kopregel');
    head.appendChild(el('h2', big ? 'naam groot' : 'naam', str(p.naam)));
    if (str(p.status).trim()) head.appendChild(el('span', 'pil', str(p.status).trim()));
    txt.appendChild(head);
    if (str(p.regel).trim()) txt.appendChild(el('p', 'regel', str(p.regel).trim()));
    var href = safeUrl(p.url);
    if (href && str(p.knop).trim()) {
      var a = el('a', 'btn primair', str(p.knop).trim());
      a.setAttribute('href', href);
      if (opts.preview) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } else {
        a.setAttribute('rel', 'noopener');
      }
      txt.appendChild(a);
    }
    art.appendChild(txt);
    return art;
  }

  function renderGalerij(container, data, opts) {
    opts = opts || {};
    while (container.firstChild) container.removeChild(container.firstChild);
    var list = data && Array.isArray(data.projecten) ? data.projecten : [];
    var pos = 0;
    planRows(list.length).forEach(function (r) {
      var row = el('div', 'row ' + r.type);
      for (var k = 0; k < r.count; k++) {
        row.appendChild(tile(list[pos] || {}, pos, RATIO[r.type][k], r.type === 'band', opts));
        pos++;
      }
      container.appendChild(row);
    });
  }

  // De kop, met het accentwoord in de accentkleur. Staat het woord er niet in, dan
  // blijft het gewone tekst.
  function renderKop(h1, data) {
    var kop = data && typeof data.kop === 'string' ? data.kop : '';
    var accent = data && typeof data.kopAccent === 'string' ? data.kopAccent : '';
    while (h1.firstChild) h1.removeChild(h1.firstChild);
    var at = accent ? kop.indexOf(accent) : -1;
    if (at < 0) {
      h1.appendChild(document.createTextNode(kop));
      return;
    }
    h1.appendChild(document.createTextNode(kop.slice(0, at)));
    h1.appendChild(el('span', 'acc', accent));
    h1.appendChild(document.createTextNode(kop.slice(at + accent.length)));
  }

  return {
    IMAGE_RE: IMAGE_RE,
    safeUrl: safeUrl,
    safeImageName: safeImageName,
    planRows: planRows,
    renderGalerij: renderGalerij,
    renderKop: renderKop
  };
});
