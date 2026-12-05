/* WikiBox Studio — listas de itens com bandeira própria (estilo wikiboxmileditor), usadas em Conflito, Aliança e Militar */
(function () {
  'use strict';
  const W = window.WBS; const { t, blank, esc, markup } = W;
  const STATUS = ['', 'kia', 'dow', 'died', 'sui', 'exe', 'pow', 'mia', 'sur'];
  const SKULL = W.svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 13" width="14" height="13"><ellipse cx="7" cy="4.9" rx="4.3" ry="4.1" fill="#000"/><rect x="4.6" y="6.6" width="4.8" height="2.9" rx=".8" fill="#000"/><circle cx="5.3" cy="4.7" r="1.15" fill="#fff"/><circle cx="8.7" cy="4.7" r="1.15" fill="#fff"/><path d="M1.6,9.6L12.4,12.4M12.4,9.6L1.6,12.4" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>');
  const WMARK = { kia: ' {{KIA}}', dow: ' {{DOW}}', died: ' †', sui: ' ‡‡', exe: ' {{Executed}}', pow: ' {{POW}}', mia: ' {{MIA}}', sur: ' (surrendered)' };

  const ent = (o) => Object.assign({ _id: W.uid(), t: '', st: 'n', sub: false, aux: false, flag: '', status: '', hr: false }, o);
  const normEnt = (x) => {
    x = x && typeof x === 'object' ? x : {};
    return { _id: String(x._id || x.id || W.uid()), t: String(x.t == null ? '' : x.t), st: ['n', 'b', 'i', 'bi'].includes(x.st) ? x.st : 'n', sub: !!x.sub && !x.aux, aux: !!x.aux, flag: typeof x.flag === 'string' ? x.flag : '', status: STATUS.includes(x.status) ? x.status : '', hr: !!x.hr };
  };
  const normList = (v) => (Array.isArray(v) ? v : []).filter((x) => x && typeof x === 'object').map(normEnt);
  const filled = (x) => x.hr || !blank(x.t) || !!x.flag;

  function mark(st) {
    if (!st) return '';
    if (st === 'kia' || st === 'died') return '&nbsp;<span class="wbx-dag">†</span>';
    if (st === 'sui') return '&nbsp;<span class="wbx-dag">‡‡</span>';
    if (st === 'exe') return `&nbsp;<img class="wbx-sk" src="${SKULL}" width="14" height="13" alt="">`;
    return `&nbsp;(<span class="wbx-ab">${esc(t('cst.' + st))}</span>)`;
  }
  function entryHTML(x) {
    if (x.hr) return '<div class="wbx-hr"></div>';
    const fl = W.flagIcon(x.flag);
    if (blank(x.t) && !fl) return '';
    let inner = fl + markup(x.t) + mark(x.status);
    if (x.st === 'b' || x.st === 'bi') inner = '<b>' + inner + '</b>';
    if (x.st === 'i' || x.st === 'bi') inner = '<i>' + inner + '</i>';
    return `<div class="wbx-e${x.aux ? ' aux' : x.sub ? ' sub' : ''}">${x.aux ? '<span class="wbx-bul">◦</span>' : x.sub ? '<span class="wbx-bul">•</span>' : ''}${inner}</div>`;
  }
  const entryMD = (x) => (x.hr ? '—' : blank(x.t) && !x.flag ? null : (x.aux ? '◦ ' : x.sub ? '• ' : '') + (W.flagName(x.flag) && blank(x.t) ? W.flagName(x.flag) : W.markupMD(x.t)) + (x.status ? (x.status === 'exe' ? ' ☠' : x.status === 'kia' || x.status === 'died' ? ' †' : x.status === 'sui' ? ' ‡‡' : ` (${t('cst.' + x.status)})`) : ''));
  function entryWiki(x) {
    if (x.hr) return '<hr />';
    if (blank(x.t) && !x.flag) return null;
    let s = W.flagWiki(x.flag) + x.t + (x.status ? WMARK[x.status] || '' : '');
    if (x.st === 'b') s = `'''${s}'''`; else if (x.st === 'i') s = `''${s}''`; else if (x.st === 'bi') s = `'''''${s}'''''`;
    if (x.aux) s = '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;◦ ' + s; else if (x.sub) s = '&nbsp;&nbsp;• ' + s;
    return s;
  }

  /** texto antigo → itens: "{{flag|br|Nome}}", "{{flagicon|br}} Nome", "br | Nome", "* subitem" */
  function fromText(txt, opt) {
    opt = opt || {};
    return W.lines(txt).map((ln) => {
      const o = {}; let s = ln.trim();
      const bul = /^(\*+)\s*/.exec(s); if (bul) { s = s.slice(bul[0].length); if (bul[1].length > 1) o.aux = true; else o.sub = true; }
      let m = /^\{\{\s*flag(?:country|u)?\s*\|\s*([^|{}]+?)\s*(?:\|([^}]*))?\}\}\s*(.*)$/i.exec(s);
      if (m && W.isAnyFlag(m[1])) { o.flag = W.flagKey(m[1]); s = ((m[2] || (W.isFlag(m[1]) ? W.countryName(m[1]) : W.flagName(m[1]))) + ' ' + m[3]).trim(); }
      else if ((m = /^\{\{\s*flagicon\s*\|\s*([^|{}]+?)\s*\}\}\s*(.*)$/i.exec(s)) && W.isAnyFlag(m[1])) { o.flag = W.flagKey(m[1]); s = m[2]; }
      else if (opt.codes) {
        // listas de membros: "br", "br | Rótulo", "Rótulo | br"
        const parts = s.split('|').map((x) => x.trim()).filter(Boolean);
        let code = '', label = '';
        parts.forEach((p) => { if (!code && (W.isAnyFlag(p) || (W.mapHas && /^[a-z]{2}$/i.test(p) && W.mapHas(p)))) code = p; else if (!label) label = p; });
        if (code) { o.flag = W.isAnyFlag(code) ? W.flagKey(code) : ''; o.code = /^[a-z]{2}(-[a-z]{2,3})?$/i.test(code) ? code.toLowerCase() : ''; s = label || (W.isFlag(code) || o.code ? `[[${W.countryName(code)}]]` : `[[${W.flagName(code) || code}]]`); }
      }
      o.t = s;
      const e = ent(o); if (o.code) e.code = o.code;
      return e;
    });
  }
  /** valor em marcação (para Markdown e {{Infobox}} universal) */
  const toMarkup = (list) => normList(list).filter((x) => !x.hr && filled(x)).map((x) => (x.sub ? '* ' : x.aux ? '** ' : '') + (x.flag && !/^data:/.test(x.flag) ? `{{flagicon|${x.flag}}} ` : '') + x.t).join('\n');

  /* ---------- editor ---------- */
  function listHTML(lp, list, o) {
    o = o || {};
    const row = (x, i) => {
      const mv = `<div class="bel-mv"><button type="button" class="ic" data-act="bel-up" data-i="${i}"${i === 0 ? ' disabled' : ''} aria-label="${esc(t('ui.up'))}">▲</button><button type="button" class="ic" data-act="bel-down" data-i="${i}"${i === list.length - 1 ? ' disabled' : ''} aria-label="${esc(t('ui.down'))}">▼</button></div>`;
      const del = `<button type="button" class="ic del" data-act="bel-del" data-i="${i}" title="${esc(t('ui.remove'))}" aria-label="${esc(t('ui.remove'))}">✕</button>`;
      if (x.hr) return `<li class="bel-e hr">${mv}<div class="bel-hrl">${esc(t('bel.divider_line'))}</div>${del}</li>`;
      const r = W.flagRes(x.flag);
      const seg = [['n', esc(t('bel.plain'))], ['b', '<b>B</b>'], ['i', '<i>I</i>'], ['bi', '<b><i>BI</i></b>']].map(([v, l]) => `<button type="button" data-act="bel-st" data-i="${i}" data-v="${v}" class="${x.st === v ? 'on' : ''}" title="${esc(t('bel.st_' + v))}">${l}</button>`).join('');
      const status = o.status ? `<select class="inp bel-status" data-p="${lp}.${i}.status" aria-label="${esc(t('bel.status'))}">${STATUS.map((s) => `<option value="${s}"${x.status === s ? ' selected' : ''}>${esc(t('cs.' + (s || 'none')))}</option>`).join('')}</select>` : '';
      return `<li class="bel-e${x.aux ? ' aux' : x.sub ? ' sub' : ''}">${mv}<div class="bel-main"><div class="bel-l1"><button type="button" class="bel-fb" data-act="bel-flag" data-i="${i}" title="${esc(r && r.name ? r.name : t('bel.flag'))}" aria-label="${esc(t('bel.flag'))}">${r ? `<img src="${esc(r.src)}" alt="">` : x.flag ? '…' : '+'}</button><input class="inp" data-p="${lp}.${i}.t" value="${esc(x.t)}" placeholder="${esc(t(x.aux ? 'bel.ph_aux' : x.sub ? 'bel.ph_sub' : 'bel.ph_text'))}"></div>
        <div class="bel-l2"><div class="seg">${seg}</div><button type="button" class="tg${x.sub ? ' on' : ''}" data-act="bel-sub" data-i="${i}" aria-pressed="${x.sub}">• ${esc(t('bel.sub'))}</button><button type="button" class="tg${x.aux ? ' on' : ''}" data-act="bel-aux" data-i="${i}" aria-pressed="${x.aux}" title="${esc(t('bel.aux_h'))}">◦ ${esc(t('bel.aux'))}</button>${status}</div></div>${del}</li>`;
    };
    return `<div class="bel-box" data-list="${lp}" data-name="${esc(o.name || '')}">
      ${list.length ? `<ul class="bel-list">${list.map(row).join('')}</ul>` : `<p class="hint">${esc(t(o.empty || 'bel.empty'))}</p>`}
      <div class="bel-btns"><button type="button" class="btn sm" data-act="bel-add">+ ${esc(t('bel.item'))}</button><button type="button" class="btn sm" data-act="bel-add" data-sub="1">+ ${esc(t('bel.sub'))}</button><button type="button" class="btn sm" data-act="bel-add" data-aux="1">+ ${esc(t('bel.aux'))}</button><button type="button" class="btn sm" data-act="bel-hr">+ ${esc(t('bel.divider'))}</button>${list.length ? `<button type="button" class="btn sm" data-act="bel-clear">${esc(t(o.clear || 'bel.clear_list'))}</button>` : ''}</div></div>`;
  }
  async function click(ed, b, act) {
    const box = b.closest('[data-list]'); if (!box) return;
    const lp = box.dataset.list, app = ed.app, d = app.doc.data;
    let list = W.get(d, lp); if (!Array.isArray(list)) { list = []; W.set(d, lp, list); }
    const i = +b.dataset.i; const x = list[i];
    switch (act) {
      case 'bel-add': {
        list.push(ent({ sub: !!b.dataset.sub, aux: !!b.dataset.aux }));
        app.structural();
        const inputs = W.$$(`[data-list="${CSS.escape(lp)}"] .bel-l1 input`, ed.root); if (inputs.length) inputs[inputs.length - 1].focus();
        return;
      }
      case 'bel-hr': list.push(ent({ hr: true })); break;
      case 'bel-clear':
        if (!(await W.confirm(t('bel.clear_q', { s: box.dataset.name || '' }), t('ui.remove'), true))) return;
        list.splice(0, list.length); break;
      case 'bel-up': if (i > 0) [list[i - 1], list[i]] = [list[i], list[i - 1]]; break;
      case 'bel-down': if (i < list.length - 1) [list[i + 1], list[i]] = [list[i], list[i + 1]]; break;
      case 'bel-del': list.splice(i, 1); break;
      case 'bel-st': x.st = b.dataset.v; break;
      case 'bel-sub': x.sub = !x.sub; if (x.sub) x.aux = false; break;
      case 'bel-aux': x.aux = !x.aux; if (x.aux) x.sub = false; break;
      case 'bel-flag': {
        const k = await W.pickFlag(x.flag);
        if (k == null) return;
        x.flag = k;
        if (blank(x.t) && k) { let n = W.isFlag(k.replace(/^fi:/, '')) ? W.countryName(k.replace(/^fi:/, '')) : W.flagName(k); n = String(n || '').split(' / ')[0].split(' — ')[0].replace(/\s*\([^)]*\)\s*$/, '').trim(); if (n) x.t = `[[${n}]]`; }
        break;
      }
      default: return;
    }
    app.structural();
  }

  W.Items = { STATUS, ent, normEnt, normList, filled, entryHTML, entryMD, entryWiki, fromText, toMarkup, listHTML, click,
    /** HTML de uma lista na caixa */
    html: (list) => normList(list).map(entryHTML).join(''),
    /** wikitexto: um item por linha */
    wiki: (list) => normList(list).map(entryWiki).filter((v) => v != null).join('\n'),
    has: (list) => normList(list).some((x) => !x.hr && filled(x))
  };

  /* campo "items" no editor (sem abas) */
  W.itemsField = {
    render(ed, f, path, root, label) {
      const list = W.get(root, path) || [];
      return `<div class="fld bel bel-items" data-path="${path}"><span class="lbl">${esc(label)}</span>${listHTML(path, list, { status: f.status, name: label })}</div>`;
    }
  };

  /* linha da caixa com itens (HTML próprio; Markdown/wikitexto usam a marcação equivalente) */
  W.Builder.prototype.itemsRow = function (label, list, f) {
    if (!W.Items.has(list)) return this;
    return this.add({ k: 'row', label, value: toMarkup(list), html: `<div class="wbx-bel">${W.Items.html(list)}</div>`, f });
  };
})();
