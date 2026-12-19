/* Converts projects of the Wikibox Political & Leadership Emulator (app "wbx-political")
   into WikiBox Studio "political" data. Pure function: also used offline to build the examples. */
(function (g) {
  'use strict';
  const W = (g.WBS = g.WBS || {});
  const P = () => g.WBS_POL;
  const str = (v) => (v == null ? '' : String(v)).trim();
  const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);

  /** label lookup in the emulator dictionaries (lang → en fallback) */
  function L(lang, key) {
    const d = P().L; const a = d[lang] || d.en;
    return a[key] != null ? a[key] : d.en[key] != null ? d.en[key] : '';
  }
  W.polLang = (lang) => {
    lang = String(lang || 'en').toLowerCase();
    if (lang.startsWith('pt')) return 'pt';
    return ['en', 'es', 'fr', 'ru', 'ar'].includes(lang.slice(0, 2)) ? lang.slice(0, 2) : 'en';
  };

  W.polImport = function (p, uiLang) {
    const lang = W.polLang(uiLang || p.contentLang);
    const images = isObj(p.images) ? p.images : {};
    const img = (o) => {
      if (!isObj(o) || !str(o.src)) return '';
      const s = str(o.src);
      if (s.startsWith('img:')) { const x = images[s.slice(4)]; return x && x.src ? x.src : ''; }
      return /^(data:image\/|https?:)/i.test(s) ? s : '';
    };
    const imgObj = (o, cap) => ({ src: img(o), w: str(o && o.w).replace(/px$/, ''), cap: cap || str(o && o.cap), file: '', alt: str(o && o.alt) });
    const label = (f) => str(f.label) || (f.key ? L(lang, 'f.' + f.key) : '');
    const opt = (v) => L(lang, 'opt.' + v) || v;
    const empty = (f) => {
      const v = f.value;
      switch (f.type) {
        case 'separator': case 'spacer': return true;
        case 'image': case 'flag': case 'crest': return !img(v);
        case 'link': return !isObj(v) || !str(v.url) && !str(v.label);
        case 'daterange': case 'duration': return !isObj(v) || !str(v.a) && !str(v.b);
        case 'table': case 'subtable': return !isObj(v) || !(v.rows || []).some((r) => r.some((c) => str(c)));
        case 'bool': return v !== true && v !== false;
        case 'multiselect': return !Array.isArray(v) || !v.length;
        case 'composite': return !(f.children || []).some((c) => !empty(c));
        case 'repeat': return !(f.items || []).some((it) => (it.fields || []).some((c) => !empty(c)));
        default: return !str(v);
      }
    };
    /** value → wiki-like text understood by WikiBox Studio's markup */
    function val(f) {
      const v = f.value;
      switch (f.type) {
        case 'text': case 'textarea': case 'rich': return str(v) + (f.unit ? ' ' + f.unit : '');
        case 'number': return str(v) + (f.unit ? '\u00a0' + f.unit : '');
        case 'percent': return str(v).replace(/%?$/, '%');
        case 'email': return str(v);
        case 'date': return str(v);
        case 'daterange': return str(v.a) + ' – ' + (str(v.b) || L(lang, 'o.present'));
        case 'duration': return str(v.a) + ' – ' + str(v.b);
        case 'link': return str(v.url) ? '[' + str(v.url) + (str(v.label) ? ' ' + str(v.label) : '') + ']' : str(v.label);
        case 'list': case 'olist': return String(v).split('\n').map(str).filter(Boolean).map((x) => (f.type === 'list' ? '* ' : '# ') + x).join('\n');
        case 'table': case 'subtable': return (v.rows || []).filter((r) => r.some((c) => str(c))).map((r) => r.map(str).filter(Boolean).join(' — ')).join('\n');
        case 'bool': return L(lang, v ? 'u.yes' : 'u.no');
        case 'select': return opt(v);
        case 'multiselect': return v.map(opt).join(', ');
        case 'icon': return str(v);
        case 'reference': return '<ref>' + str(v) + '</ref>';
        case 'footnote': return '<ref group="note">' + str(v) + '</ref>';
        case 'composite': return (f.children || []).filter((c) => !empty(c) && !/^(separator|spacer|image|flag|crest)$/.test(c.type))
          .map((c) => (c.noLabel || !label(c) ? '' : "'''" + label(c) + ":''' ") + val(c)).join('\n');
        case 'repeat': return (f.items || []).map((it) => {
          const kids = (it.fields || []).filter((c) => !empty(c) && !/^(image|flag|crest|separator|spacer)$/.test(c.type));
          if (!kids.length) return '';
          const refs = kids.filter((c) => c.type === 'reference' || c.type === 'footnote').map(val).join('');
          const rest = kids.filter((c) => c.type !== 'reference' && c.type !== 'footnote');
          if (!rest.length) return '';
          if (f.display === 'lines') {
            const more = rest.slice(1).map((c) => (c.key === 'attributed_by' ? L(lang, 'u.attrby') + ' ' : '') + val(c));
            return val(rest[0]) + (more.length ? ' (' + more.join(', ') + ')' : '') + refs;
          }
          return rest.map((c) => (label(c) ? "'''" + label(c) + ":''' " : '') + val(c)).join('; ') + refs;
        }).filter(Boolean).join('\n');
        default: return str(v);
      }
    }
    /** fields → rows; also returns the first picture (signature, seal…) */
    function rows(fields, skip) {
      const out = []; let pic = null;
      (fields || []).forEach((f) => {
        if (!f || f.hidden || (skip && skip.includes(f.key)) || empty(f)) return;
        if (/^(image|flag|crest)$/.test(f.type)) { if (!pic) pic = imgObj(f.value, f.noLabel ? '' : label(f)); return; }
        if (f.type === 'reference' || f.type === 'footnote') { if (out.length) out[out.length - 1].value += val(f); return; }
        const auto = f.type === 'date' ? (f.key === 'birth_date' ? 'birth' : f.key === 'death_date' ? 'death' : 'date') : f.type === 'daterange' || f.type === 'duration' ? 'date' : '';
        out.push({ label: f.noLabel ? '' : label(f), value: val(f), auto, full: !!f.full || f.type === 'composite' });
      });
      return { rows: out, pic };
    }
    const POS = new Set(P().pos.map((x) => x[0]));
    const h = isObj(p.head) ? p.head : {};
    const d = {
      honorific_prefix: str(h.prefix), name: h.showName === false ? '' : str(h.name || p.name), honorific_suffix: str(h.suffix), native_name: str(h.native),
      image: imgObj(h.image, str(h.caption)), offices: [], blocks: [], elections: [], elections_title: '', order: 'offices'
    };
    let seenSection = false;
    (Array.isArray(p.sections) ? p.sections : []).forEach((s) => {
      if (!isObj(s) || s.visible === false) return;
      if (s.kind === 'office') {
        const o = isObj(s.office) ? s.office : {};
        const pick = (k) => { const f = (s.fields || []).find((x) => x.key === k && !empty(x)); return f ? val(f) : ''; };
        const r = rows(s.fields, ['predecessor', 'successor']);
        const custom = str(o.title) || (!POS.has(o.titleId) && o.titleId ? L(lang, 'p.' + o.titleId) : '') || (!o.titleId ? str(s.title) : '');
        d.offices.push({
          pos: POS.has(o.titleId) ? o.titleId : '', office: custom, ordinal: str(o.ordinal), native_title: str(o.native), translation: str(o.translation),
          flag: img(o.flag) || img(s.flag), crest: imgObj(o.crest && str(o.crest.src) ? o.crest : s.crest), term_start: str(o.start), term_end: str(o.end),
          status: str(o.status), term_label: str(o.termLabel) || 'inoffice', rows: r.rows, predecessor: pick('predecessor'), successor: pick('successor')
        });
        if (seenSection) d.order = 'mixed';
      } else if (s.kind === 'elections') {
        d.elections_title = str(s.title) || (s.titleKey && s.titleKey !== 'sec.elections' ? L(lang, s.titleKey) : '');
        (s.elections || []).forEach((e) => {
          if (!str(e.year) && !str(e.name) && !str(e.office)) return;
          d.elections.push({ year: str(e.year), office: str(e.office) || str(e.name), result: str(e.result), result_text: str(e.resultCustom), pct: str(e.pct) });
        });
      } else {
        const r = rows(s.fields);
        const title = s.showHeader === false ? '' : str(s.title) || (s.titleKey ? L(lang, s.titleKey) : '');
        const pic = img(s.image) ? imgObj(s.image, str(s.caption)) : r.pic;
        if (!r.rows.length && !pic) return;
        d.blocks.push({ title, image: pic || { src: '', w: '', cap: '', file: '', alt: '' }, rows: r.rows });
        seenSection = true;
      }
    });
    /* article */
    const a = isObj(p.article) ? p.article : null;
    if (a) {
      const art = { title: str(a.title), lead: str(a.intro), sections: [], blocks: [], categories: (Array.isArray(a.categories) ? a.categories : []).map(str).filter(Boolean).join('\n') };
      (a.sections || []).forEach((x) => {
        const body = str(x.body);
        if (!body || /^\{\{(references|notes)\}\}$/i.test(body)) return;
        art.sections.push({ level: 'h' + Math.min(4, Math.max(2, +x.level || 2)), title: str(x.title) || (x.key ? L(lang, 'art.' + x.key) : ''), text: body });
      });
      const hat = [];
      (a.notices || []).forEach((n) => {
        if (!str(n.text)) return;
        if (n.type === 'hatnote') hat.push(str(n.text));
        else art.blocks.push({ kind: 'ambox', bstyle: n.type === 'info' ? 'notice' : 'content', place: 'top', text: str(n.text) });
      });
      if (hat.length) art.hatnote = hat.join('\n');
      d.article = art;
    }
    const th = isObj(p.theme) ? p.theme : {};
    const st = {};
    if (+th.width && +th.width !== 350) st.width = Math.round(+th.width / 13 * 10) / 10;
    if (th.headerBg && /^#[0-9a-f]{6}$/i.test(th.headerBg) && th.headerBg.toLowerCase() !== '#cedff2') st.headerBg = th.headerBg;
    if (Object.keys(st).length) d.style = st;
    return d;
  };
})(typeof window !== 'undefined' ? window : globalThis);
