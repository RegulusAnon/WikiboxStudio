/* WikiBox Studio — núcleo: namespace, i18n, formatação e marcação wiki */
(function () {
  'use strict';
  const W = (window.WBS = window.WBS || {});
  const I = window.WBS_I18N || {};
  const html = document.documentElement;

  W.version = '1.4.0';
  W.types = {};
  W.order = ['person', 'nation', 'election', 'party', 'alliance', 'organization', 'company', 'military', 'conflict'];
  W.lang = html.lang || 'en';
  W.rtl = html.dir === 'rtl';
  W.LANGS = [
    ['pt-BR', 'Português'], ['en', 'English'], ['es', 'Español'],
    ['fr', 'Français'], ['ru', 'Русский'], ['ar', 'العربية']
  ];
  W.locale = W.lang === 'ar' ? 'ar-u-nu-latn' : W.lang;
  const LI = { 'pt-BR': 0, en: 1, es: 2, fr: 3, ru: 4, ar: 5 }[W.lang] ?? 1;

  /* ---------- i18n ---------- */
  W.t = function (key, vars) {
    let s = I[key];
    if (s == null) {
      if (key.startsWith('f.') || key.startsWith('o.') || key.startsWith('s.')) s = key.slice(2).replace(/_/g, ' ');
      else s = key;
    }
    if (typeof s === 'function') return s(vars);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return s;
  };
  W.has = (key) => key in I;
  /** Texto de exemplo em 6 idiomas: T(pt, en, es, fr, ru, ar) */
  W.T = function () { const a = arguments; return a[LI] != null ? a[LI] : a[1]; };

  /* ---------- utilidades ---------- */
  W.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let _uid = Date.now() % 1e6;
  W.uid = () => 'x' + (_uid++).toString(36) + Math.random().toString(36).slice(2, 6);
  W.clone = (o) => JSON.parse(JSON.stringify(o));
  W.debounce = (fn, ms) => { let h; return function () { clearTimeout(h); const a = arguments; h = setTimeout(() => fn.apply(this, a), ms); }; };
  W.blank = (v) => v == null || (typeof v === 'string' && v.trim() === '') || (Array.isArray(v) && v.length === 0);
  W.get = function (obj, path) {
    return String(path).split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  };
  W.set = function (obj, path, val) {
    const ks = String(path).split('.');
    let o = obj;
    for (let i = 0; i < ks.length - 1; i++) {
      if (o[ks[i]] == null) o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {};
      o = o[ks[i]];
    }
    o[ks[ks.length - 1]] = val;
  };
  W.lines = (s) => String(s || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);

  /* ---------- números e datas ---------- */
  W.num = function (v) {
    if (typeof v === 'number') return v;
    let s = String(v == null ? '' : v).trim().replace(/[\s  ']/g, '');
    if (!s) return NaN;
    if (!/^-?[\d.,]+$/.test(s)) return NaN;
    const c = s.lastIndexOf(','), d = s.lastIndexOf('.');
    if (c > -1 && d > -1) s = c > d ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    else if (c > -1) s = /,\d{3}$/.test(s) && (s.match(/,/g).length > 1 || s.length > 5) ? s.replace(/,/g, '') : s.replace(',', '.');
    else if (d > -1 && (s.match(/\./g).length > 1 || /^[1-9]\d{0,2}\.\d{3}$/.test(s))) s = s.replace(/\./g, '');
    return parseFloat(s);
  };
  W.fmt = function (n, dec) {
    if (!isFinite(n)) return '';
    const o = dec == null ? { maximumFractionDigits: 2 } : { minimumFractionDigits: dec, maximumFractionDigits: dec };
    return new Intl.NumberFormat(W.locale, o).format(n);
  };
  W.pct = (n, dec) => (isFinite(n) ? W.fmt(n, dec == null ? 2 : dec) + '%' : '');
  W.fmtDate = function (y, m, d) {
    y = parseInt(y, 10); m = parseInt(m, 10); d = parseInt(d, 10);
    if (!y) return '';
    const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
    dt.setUTCFullYear(y);
    const o = { timeZone: 'UTC', year: 'numeric' };
    if (m) o.month = 'long';
    if (m && d) o.day = 'numeric';
    return new Intl.DateTimeFormat(W.locale, o).format(dt);
  };
  /** Idade entre duas datas parciais; devolve [min, max] */
  W.ageRange = function (b, e) {
    const by = +b.y, ey = +e.y;
    if (!by || !ey) return null;
    if (b.m && b.d && e.m && e.d) {
      let a = ey - by;
      if (+e.m < +b.m || (+e.m === +b.m && +e.d < +b.d)) a--;
      return [a, a];
    }
    if (b.m && e.m && +b.m !== +e.m) { const a = ey - by - (+e.m < +b.m ? 1 : 0); return [a, a]; }
    return [ey - by - 1, ey - by];
  };
  W.today = () => { const n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }; };

  /* ---------- cores ---------- */
  W.contrast = function (hex) {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return '#202122';
    let h = m[1]; if (h.length === 3) h = h.replace(/./g, '$&$&');
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 140 ? '#202122' : '#ffffff';
  };
  W.safeColor = (c) => (/^#[0-9a-f]{3,8}$/i.test(String(c || '').trim()) || /^[a-z]{3,20}$/i.test(String(c || '').trim()) ? String(c).trim() : '');

  /* ---------- bandeiras e países ---------- */
  const FL = window.WBS_FLAGS || {};
  let regionNames = null;
  try { regionNames = new Intl.DisplayNames([W.lang], { type: 'region' }); } catch (e) { /* navegador antigo */ }
  W.isFlag = (c) => !!FL[String(c || '').toLowerCase().trim()];
  W.flagSrc = function (c) {
    const f = FL[String(c || '').toLowerCase().trim()];
    return f ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(f[1]) : '';
  };
  W.countryName = function (c) {
    c = String(c || '').toLowerCase().trim();
    if (I['flag.' + c]) return I['flag.' + c];
    if (/^[a-z]{2}$/.test(c) && regionNames) {
      try { const n = regionNames.of(c.toUpperCase()); if (n && n.toUpperCase() !== c.toUpperCase()) return n; } catch (e) { /* ignora */ }
    }
    return FL[c] ? FL[c][0] : c.toUpperCase();
  };
  W.flagList = () => Object.keys(FL).map((k) => [k, W.countryName(k)]).sort((a, b) => a[1].localeCompare(b[1], W.lang));
  W.flagEmoji = function (c) {
    c = String(c || '').toUpperCase();
    if (!/^[A-Z]{2}$/.test(c)) return '';
    return String.fromCodePoint(...[...c].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
  };
  W.flagImg = (c, h) => {
    const s = W.flagSrc(c);
    return s ? `<img class="wb-flagicon" src="${s}" alt="" style="height:${h || 12}px">` : '';
  };
  W.svgURI = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  W.commons = (file, w) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(String(file).replace(/^(File|Arquivo|Archivo|Fichier|Файл|ملف):/i, '').trim().replace(/ /g, '_')) + (w ? '?width=' + w : '');

  /* ---------- marcação wiki → HTML ---------- */
  const UNIT = { km2: ['km²', 0.386102, 'sq mi'], km: ['km', 0.621371, 'mi'], m: ['m', 3.28084, 'ft'], kg: ['kg', 2.20462, 'lb'], ha: ['ha', 2.47105, 'acres'], mi2: ['sq mi', 2.58999, 'km²'] };

  function tplHTML(name, args) {
    const n = name.trim().toLowerCase();
    const a = args.map((x) => x.trim());
    switch (n) {
      case 'flag': case 'flagcountry': case 'flagu': case 'flagdeco': {
        const code = a[0] || '';
        if (!W.isFlag(code) && W.flagRes && W.isAnyFlag(code)) {
          const label = a[1] || W.esc(W.flagName(code));
          return W.flagMini(code, 12) + '&nbsp;' + (n === 'flagdeco' || !label ? '' : `<a class="wl">${label}</a>`);
        }
        const label = a[1] || (W.isFlag(code) ? W.countryName(code) : code);
        return (W.isFlag(code) ? W.flagImg(code, 12) + '&nbsp;' : '') + (n === 'flagdeco' ? '' : `<a class="wl">${label}</a>`);
      }
      case 'flagicon': return W.flagImg(a[0], 12) || (W.flagRes && W.isAnyFlag(a[0]) ? W.flagMini(a[0], 12) : '');
      case 'small': return `<small>${a.join('|')}</small>`;
      case 'big': return `<span style="font-size:120%">${a.join('|')}</span>`;
      case 'nowrap': return `<span style="white-space:nowrap">${a.join('|')}</span>`;
      case 'color box': case 'colorbox': case 'colour box': {
        const c = W.safeColor(a[0].replace(/&#39;|&quot;/g, ''));
        return `<span class="wb-cbox" style="background:${c || '#ccc'}"></span>${a[1] ? '&nbsp;' + a[1] : ''}`;
      }
      case 'ubl': case 'unbulleted list': case 'plainlist': return `<ul class="wb-plain">${a.filter(Boolean).map((x) => `<li>${x}</li>`).join('')}</ul>`;
      case 'hlist': return `<span class="wb-hlist">${a.filter(Boolean).map((x) => `<span>${x}</span>`).join('')}</span>`;
      case 'bulleted list': case 'bl': return `<ul>${a.filter(Boolean).map((x) => `<li>${x}</li>`).join('')}</ul>`;
      case 'ref': case 'efn': case 'r': return `<sup class="wb-ref">[${a[0] || '*'}]</sup>`;
      case 'start date': case 'birth date': case 'death date': case 'date':
        return W.fmtDate(a[0], a[1], a[2]) || a.join('-');
      case 'increase': return '<span class="wb-up">▲</span>';
      case 'decrease': return '<span class="wb-down">▼</span>';
      case 'steady': return '<span class="wb-steady">▬</span>';
      case 'tick': case 'yes': case 'y': return '<span class="wb-up">✔</span>';
      case 'cross': case 'no': case 'n': case 'x mark': return '<span class="wb-down">✘</span>';
      case 'lang': return `<span lang="${W.esc(a[0])}"><i>${a[1] || ''}</i></span>`;
      case 'native name': return `<span lang="${W.esc(a[0])}"><i>${a[1] || ''}</i></span>`;
      case 'abbr': return `<abbr title="${a[1] || ''}">${a[0]}</abbr>`;
      case 'sup': return `<sup>${a[0]}</sup>`;
      case 'sub': return `<sub>${a[0]}</sub>`;
      case 'convert': case 'cvt': {
        const v = W.num(a[0]); const u = UNIT[(a[1] || '').toLowerCase()];
        if (!isFinite(v) || !u) return a.join(' ');
        return `${W.fmt(v)}&nbsp;${u[0]} (${W.fmt(Math.round(v * u[1] * 10) / 10)}&nbsp;${u[2]})`;
      }
      case 'center': return `<div style="text-align:center">${a.join('|')}</div>`;
      case 'url': {
        const u = /^https?:\/\//i.test(a[0]) ? a[0] : 'https://' + a[0];
        return `<a class="ext" href="${u}" target="_blank" rel="noopener">${a[1] || a[0].replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')}</a>`;
      }
      case '!': return '|';
      case '-': case 'clear': return '';
      default: return null;
    }
  }

  function inlineHTML(s) {
    // [[File:...]] → imagem do Commons
    s = s.replace(/\[\[(?:File|Image|Arquivo|Imagem|Archivo|Fichier|Файл|ملف):([^|\]]+)((?:\|[^\]]*)?)\]\]/gi, (m, f, rest) => {
      const w = (/(\d+)px/.exec(rest) || [])[1] || 23;
      return `<img src="${W.esc(W.commons(f.replace(/&#39;/g, "'"), w * 2))}" alt="" style="width:${w}px;height:auto;vertical-align:middle">`;
    });
    s = s.replace(/\[\[([^\]|]+)\|([^\]]*)\]\]([a-zà-ÿ]*)/gi, (m, a, b, tail) => `<a class="wl" title="${a.replace(/\|/g, '&#124;')}">${b}${tail}</a>`);
    s = s.replace(/\[\[([^\]]+)\]\]([a-zà-ÿ]*)/gi, (m, a, tail) => `<a class="wl" title="${a.replace(/\|/g, '&#124;')}">${a}${tail}</a>`);
    s = s.replace(/\[(https?:\/\/[^\s\]]+)\s+([^\]]+)\]/g, (m, u, t) => `<a class="ext" href="${u}" target="_blank" rel="noopener">${t}</a>`);
    s = s.replace(/\[(https?:\/\/[^\s\]]+)\]/g, (m, u) => `<a class="ext" href="${u}" target="_blank" rel="noopener">[↗]</a>`);
    for (let i = 0; i < 12 && /\{\{[^{}]*\}\}/.test(s); i++) {
      s = s.replace(/\{\{([^{}]*)\}\}/g, (m, body) => {
        const parts = body.split('|');
        const r = tplHTML(parts[0], parts.slice(1));
        return r == null ? `<span class="wb-tpl">${body.replace(/\|/g, '&#124;')}</span>` : r;
      });
    }
    s = s.replace(/\[\^([\w-]+)\]/g, '<sup class="wb-ref">[$1]</sup>');
    s = s.replace(/'''''(.+?)'''''/g, '<b><i>$1</i></b>').replace(/'''(.+?)'''/g, '<b>$1</b>').replace(/''(.+?)''/g, '<i>$1</i>');
    return s;
  }

  /* ---------- citações: {{ref|chave}}, [^chave], <ref>…</ref>, <ref name="x"/>, {{efn|…}} ---------- */
  const REF_RE = /<ref(?:\s+name\s*=\s*"?([^"\/>]+?)"?)?\s*\/>|<ref(?:\s+name\s*=\s*"?([^">]+?)"?)?\s*>([\s\S]*?)<\/ref>|\{\{\s*(efn|ref|r)\s*\|([^{}]*)\}\}|\[\^([\w-]+)\]/gi;
  W.REF_RE = REF_RE;
  W.letter = (n) => { let s = ''; while (n > 0) { n--; s = String.fromCharCode(97 + (n % 26)) + s; n = Math.floor(n / 26); } return s; };
  class Cites {
    constructor(notes) { this.explicit = (notes || []).filter((r) => r && !W.blank(r.text)); this.lists = { ref: [], note: [] }; this.map = {}; }
    find(k) {
      k = String(k || '').trim();
      const e = this.explicit.find((r) => String(r.key || '').trim() === k);
      if (e) return e;
      return /^\d+$/.test(k) && this.explicit[+k - 1] ? this.explicit[+k - 1] : null;
    }
    cite(group, key, text) {
      group = group === 'note' ? 'note' : 'ref';
      const mk = key ? group + '::' + key : null; let e;
      if (mk && this.map[mk]) { e = this.map[mk]; if (W.blank(e.text) && !W.blank(text)) e.text = text; }
      else { e = { key, text: text || '', n: this.lists[group].length + 1, group, uses: 0 }; this.lists[group].push(e); if (mk) this.map[mk] = e; }
      e.uses++;
      return `<sup class="wb-ref">[${group === 'note' ? W.letter(e.n) : e.n}]</sup>`;
    }
    citeKey(k) {
      const ex = this.find(k);
      if (!ex) return `<sup class="wb-ref" title="${W.esc(k)}">[?]</sup>`;
      return this.cite(ex.kind === 'note' ? 'note' : 'ref', 'x:' + (String(ex.key || '').trim() || this.explicit.indexOf(ex)), ex.text);
    }
    handle(selfName, name, body, tpl, arg, caret) {
      if (caret) return this.citeKey(caret);
      if (tpl) return tpl.toLowerCase() === 'efn' ? this.cite('note', null, arg) : this.citeKey(arg);
      if (selfName != null) {
        const nm = selfName.trim();
        if (this.map['ref::' + nm] || this.map['note::' + nm]) return this.cite(this.map['ref::' + nm] ? 'ref' : 'note', nm, '');
        if (this.find(nm)) return this.citeKey(nm);
        return this.cite('ref', nm, '');
      }
      const nm = (name || '').trim();
      return this.cite('ref', nm || null, body || '');
    }
    /** listas finais (citadas + não citadas, se pedido) */
    finish(includeUncited) {
      const out = { ref: this.lists.ref.slice(), note: this.lists.note.slice() };
      if (includeUncited) this.explicit.forEach((ex, i) => {
        const g = ex.kind === 'note' ? 'note' : 'ref';
        const k = 'x:' + (String(ex.key || '').trim() || i);
        if (!this.map[g + '::' + k]) out[g].push({ key: k, text: ex.text, n: out[g].length + 1, group: g, uses: 0 });
      });
      return out;
    }
  }
  W.Cites = Cites;
  W._cites = null;
  /** executa fn com um contexto de citações compartilhado (caixa + página) */
  W.withCites = function (doc, fn) {
    if (W._cites) return fn(W._cites);
    W._cites = new Cites(doc && doc.data && doc.data.notes);
    const pd = W._renderDoc; W._renderDoc = doc;
    try { return fn(W._cites); } finally { W._cites = null; W._renderDoc = pd; }
  };

  /** Converte marcação wiki em HTML seguro */
  W.markup = function (src, opt) {
    if (W.blank(src)) return '';
    const ph = [];
    src = String(src).replace(REF_RE, (m, a, b, c, d, e, f) => {
      if (!W._cites) return d || f ? `\u0001R${ph.push(`<sup class="wb-ref">[${W.esc(e || f || '*')}]</sup>`) - 1}\u0002` : `\u0001R${ph.push('<sup class="wb-ref">[*]</sup>') - 1}\u0002`;
      return `\u0001R${ph.push(W._cites.handle(a, b, c, d, e, f)) - 1}\u0002`;
    });
    let s = W.esc(src).replace(/&#39;/g, "'");
    // Restore only a paired span with a literal hex color; all other attributes remain escaped.
    s = s.replace(/&lt;span style=&quot;color:(#[0-9a-f]{6})&quot;&gt;([^&<>]*?)&lt;\/span&gt;/gi, '<span style="color:$1">$2</span>');
    s = s.replace(/&lt;(\/?)(br|small|sup|sub|s|u|b|i|big|code)\s*\/?&gt;/gi, '<$1$2>');
    s = s.replace(/&lt;ref[^&]*?&gt;(.*?)&lt;\/ref&gt;/gi, '<sup class="wb-ref">[*]</sup>');
    const out = []; let list = null;
    String(s).split(/\r?\n/).forEach((ln) => {
      const m = /^([*#])\s*(.*)$/.exec(ln);
      if (m) {
        const tag = m[1] === '*' ? 'ul' : 'ol';
        if (!list || list.tag !== tag) { if (list) out.push(`</${list.tag}>`); list = { tag }; out.push(`<${tag}>`); }
        out.push(`<li>${inlineHTML(m[2])}</li>`);
      } else {
        if (list) { out.push(`</${list.tag}>`); list = null; }
        out.push(inlineHTML(ln) + '\n');
      }
    });
    if (list) out.push(`</${list.tag}>`);
    let r = out.join('').replace(/\n$/, '');
    r = opt && opt.inline ? r.replace(/\n/g, ' · ') : r.replace(/\n/g, '<br>');
    r = r.replace(/<br>(<\/?(ul|ol))/g, '$1');
    return ph.length ? r.replace(/\u0001R(\d+)\u0002/g, (m, i) => ph[+i]) : r;
  };

  /* ---------- marcação wiki → Markdown / texto ---------- */
  function tplMD(name, a) {
    const n = name.trim().toLowerCase();
    a = a.map((x) => x.trim());
    switch (n) {
      case 'flag': case 'flagcountry': case 'flagu': return (W.flagEmoji(a[0]) ? W.flagEmoji(a[0]) + ' ' : '') + (a[1] || (W.isFlag(a[0]) ? W.countryName(a[0]) : (W.flagName && W.flagName(a[0])) || a[0]));
      case 'flagicon': case 'flagdeco': return W.flagEmoji(a[0]) || '';
      case 'small': case 'big': case 'nowrap': case 'center': case 'lang': case 'native name': return a[a.length - 1];
      case 'color box': case 'colorbox': case 'colour box': return '■' + (a[1] ? ' ' + a[1] : '');
      case 'ubl': case 'unbulleted list': case 'plainlist': case 'bulleted list': case 'bl': return a.filter(Boolean).join('<br>');
      case 'hlist': return a.filter(Boolean).join(' · ');
      case 'ref': case 'efn': case 'r': return `[^${a[0] || 1}]`;
      case 'start date': case 'birth date': case 'death date': case 'date': return W.fmtDate(a[0], a[1], a[2]);
      case 'increase': return '▲'; case 'decrease': return '▼'; case 'steady': return '▬';
      case 'tick': case 'yes': case 'y': return '✔'; case 'cross': case 'no': case 'n': case 'x mark': return '✘';
      case 'abbr': return a[0]; case 'sup': case 'sub': return a[0];
      case 'convert': case 'cvt': { const v = W.num(a[0]); const u = UNIT[(a[1] || '').toLowerCase()]; return isFinite(v) && u ? `${W.fmt(v)} ${u[0]} (${W.fmt(Math.round(v * u[1] * 10) / 10)} ${u[2]})` : a.join(' '); }
      case 'url': return `<${/^https?:/.test(a[0]) ? a[0] : 'https://' + a[0]}>`;
      case '!': return '|';
      default: return null;
    }
  }
  W.markupMD = function (src) {
    if (W.blank(src)) return '';
    let s = String(src);
    s = s.replace(/<span style="color:#[0-9a-f]{6}">([^<>]*?)<\/span>/gi, '$1');
    s = s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/?(small|big|s|u|code|sup|sub)>/gi, '');
    s = s.replace(/<ref[^>]*\/>/gi, '').replace(/<ref[^>]*>.*?<\/ref>/gi, '');
    s = s.replace(/\[\[(?:File|Image|Arquivo|Imagem|Archivo|Fichier|Файл|ملف):[^\]]*\]\]/gi, '');
    s = s.replace(/\[\[([^\]|]+)\|([^\]]*)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1');
    s = s.replace(/\[(https?:\/\/[^\s\]]+)\s+([^\]]+)\]/g, '[$2]($1)').replace(/\[(https?:\/\/[^\s\]]+)\]/g, '<$1>');
    for (let i = 0; i < 12 && /\{\{[^{}]*\}\}/.test(s); i++) {
      s = s.replace(/\{\{([^{}]*)\}\}/g, (m, body) => { const p = body.split('|'); const r = tplMD(p[0], p.slice(1)); return r == null ? body.replace(/\|/g, ' ') : r; });
    }
    s = s.replace(/'''''(.+?)'''''/g, '***$1***').replace(/'''(.+?)'''/g, '**$1**').replace(/''(.+?)''/g, '*$1*');
    return s.replace(/^\s*#\s+/gm, '1. ').replace(/^\s*\*\s+/gm, '• ').trim();
  };
  /** Valor para célula de tabela Markdown */
  W.mdCell = (s) => W.markupMD(s).replace(/\|/g, '\\|').replace(/\n+/g, '<br>');
  W.plain = (s) => W.markupMD(s).replace(/\*\*?|\[\^?[^\]]*\]\([^)]*\)/g, '').replace(/<br>/g, ' ');
})();
