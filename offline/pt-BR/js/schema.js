/* WikiBox Studio — definição de campos, dados em branco e seções comuns a todos os tipos */
(function () {
  'use strict';
  const W = window.WBS;
  const { t, blank } = W;

  /* Fábricas de campos. Rótulo do editor = t('f.<chave>') */
  const F = (W.F = {
    text: (k, o) => Object.assign({ k, t: 'text' }, o),
    area: (k, o) => Object.assign({ k, t: 'area' }, o),
    num: (k, o) => Object.assign({ k, t: 'num', w: 'half' }, o),
    color: (k, o) => Object.assign({ k, t: 'color', w: 'half' }, o),
    sel: (k, opts, o) => Object.assign({ k, t: 'sel', o: opts, w: 'half' }, o),
    chk: (k, o) => Object.assign({ k, t: 'chk', w: 'half' }, o),
    img: (k, o) => Object.assign({ k, t: 'img' }, o),
    list: (k, fields, o) => Object.assign({ k, t: 'list', f: fields }, o),
    range: (k, min, max, o) => Object.assign({ k, t: 'range', min, max, step: 1, def: 0 }, o),
    ymd: (k, o) => Object.assign({ k, t: 'ymd' }, o),
    note: (k) => ({ k, t: 'note' }),
    action: (k, o) => Object.assign({ k, t: 'action' }, o),
    belsec: (k, o) => Object.assign({ k, t: 'belsec' }, o),
    flag: (k, o) => Object.assign({ k, t: 'flag' }, o),
    items: (k, o) => Object.assign({ k, t: 'items' }, o)
  });
  W.half = (f) => Object.assign(f, { w: 'half' });

  /** rótulo exibido na caixa: b.<k> se existir, senão f.<k> */
  W.lbl = (k) => (W.has('b.' + k) ? t('b.' + k) : t('f.' + k));

  W.blankImg = () => ({ src: '', w: '', cap: '', file: '', alt: '' });
  function blankField(f) {
    switch (f.t) {
      case 'chk': return f.def != null ? f.def : false;
      case 'sel': return f.def != null ? f.def : (typeof f.o === 'function' ? '' : (Array.isArray(f.o[0]) ? f.o[0][0] : f.o[0]));
      case 'img': return W.blankImg();
      case 'list': return f.def ? W.clone(f.def) : [];
      case 'ymd': return { y: '', m: '', d: '' };
      case 'range': return f.def != null ? f.def : 0;
      case 'note': case 'action': return undefined;
      case 'belsec': return W.belsec.blank();
      case 'items': return [];
      default: return f.def != null ? f.def : '';
    }
  }
  W.blankItem = function (fields) {
    const o = { _id: W.uid() };
    fields.forEach((f) => { const v = blankField(f); if (v !== undefined) o[f.k] = v; });
    return o;
  };
  W.allSections = (type) => type.sections.concat(W.common.sections);
  W.blankData = function (typeId) {
    const type = W.types[typeId];
    const d = {};
    W.allSections(type).forEach((s) => s.fields.forEach((f) => { const v = blankField(f); if (v !== undefined) W.set(d, f.k, v); }));
    if (type.defaults) Object.assign(d, W.clone(type.defaults));
    return d;
  };
  /** completa dados (de exemplo ou importados) com os valores padrão do esquema */
  W.normalize = function (typeId, data) {
    const type = W.types[typeId];
    if (type.upgrade && data) data = type.upgrade(W.clone(data));
    const out = W.blankData(typeId);
    const fill = (fields, src, dst) => {
      fields.forEach((f) => {
        const v = src == null ? undefined : W.get(src, f.k);
        if (v === undefined || f.t === 'note' || f.t === 'action') return;
        let r = v;
        if (f.t === 'list') r = (Array.isArray(v) ? v : []).map((it) => { const o = W.blankItem(f.f); if (it && it._id) o._id = it._id; fill(f.f, it || {}, o); return o; });
        else if (f.t === 'img') r = Object.assign(W.blankImg(), typeof v === 'string' ? { src: v } : v);
        else if (f.t === 'ymd') r = Object.assign({ y: '', m: '', d: '' }, v);
        else if (f.t === 'belsec') r = W.belsec.norm(v);
        else if (f.t === 'items') r = W.Items.normList(v);
        W.set(dst, f.k, r);
      });
    };
    W.allSections(type).forEach((s) => fill(s.fields, data, out));
    if (data && data.flagstore && typeof data.flagstore === 'object') out.flagstore = Object.assign({}, data.flagstore);
    return out;
  };

  /* ---------- seções comuns ---------- */
  const customFields = [
    F.sel('kind', ['row', 'header', 'sub', 'text', 'image']),
    F.sel('pos', ['bottom', 'top']),
    F.text('label', { w: 'half', show: (d, it) => it.kind === 'row' || it.kind === 'sub' || it.kind === 'header' }),
    F.area('value', { show: (d, it) => it.kind !== 'header' && it.kind !== 'image' }),
    F.img('image', { show: (d, it) => it.kind === 'image' })
  ];
  W.common = {
    sections: [
      { id: 'custom', fields: [F.list('custom', customFields, { sum: (it) => it.label || it.value })] },
      {
        id: 'labels', fields: [F.note('labels_hint'), F.list('overrides', [
          F.sel('field', () => (W.app && W.app.doc ? W.types[W.app.doc.type].sections.flatMap((sec) => sec.fields.filter((f) => f.t !== 'note').map((f) => [f.k, 'f.' + (f.lk || f.k)])) : []), { w: '' }),
          F.text('label', { w: 'half', ph: 'ph.label_keep' }), F.chk('hide')
        ], { sum: (it) => (it.hide ? '⊘ ' : '') + (it.field ? t('f.' + it.field) : '') + (it.label ? ' → ' + it.label : '') })]
      },
      { id: 'notes', fields: [F.note('notes_hint'), F.chk('notes_in_box', { def: true }), F.list('notes', [F.text('key', { w: 'half', ph: 'ph.ref_key' }), F.sel('kind', ['ref', 'note']), F.area('text')], { sum: (it) => (it.key ? '[' + it.key + '] ' : '') + it.text })] },
      {
        id: 'article', fields: [
          F.note('art_hint'),
          F.text('art_title', { k: 'article.title', w: 'half' }), F.text('short_desc', { k: 'article.short_desc', w: 'half' }),
          F.sel('page_skin', ['vector2022', 'vector2010', 'monobook'], { k: 'article.skin' }), F.sel('page_theme', ['light', 'dark'], { k: 'article.page_theme' }),
          F.text('site', { k: 'article.site', w: 'half', ph: 'ph.site' }), F.text('site_motto', { k: 'article.site_motto', w: 'half' }),
          F.area('hatnote', { k: 'article.hatnote', ph: 'ph.hatnote' }), F.text('title_coords', { k: 'article.title_coords', w: 'half', ph: 'ph.coords' }), F.num('langs', { k: 'article.langs' }),
          F.area('lead', { k: 'article.lead', ph: 'ph.lead', rows: 5 }),
          F.list('sections', [F.sel('level', ['h2', 'h3', 'h4']), F.text('title', { w: 'half' }), F.area('text', { rows: 4 })], { k: 'article.sections', sum: (it) => it.title }),
          F.area('see_also', { k: 'article.see_also', ph: 'ph.lines' }), F.area('ext_links', { k: 'article.ext_links', ph: 'ph.ext' }),
          F.list('navboxes', [F.text('title', { w: 'half' }), F.color('color'), F.area('groups', { ph: 'ph.navbox', rows: 4 })], { k: 'article.navboxes', sum: (it) => it.title, color: 'color' }),
          F.text('refs_title', { k: 'article.refs_title', w: 'half', ph: 'ph.auto' }), F.text('notes_title', { k: 'article.notes_title', w: 'half', ph: 'ph.auto' }),
          F.num('ref_cols', { k: 'article.ref_cols', ph: 'auto' }), F.chk('show_uncited', { k: 'article.show_uncited', def: true }),
          F.area('categories', { k: 'article.categories', ph: 'ph.lines' }), F.text('last_edited', { k: 'article.last_edited', w: 'half', ph: 'ph.auto' }), F.chk('show_toc', { k: 'article.show_toc', def: true })
        ]
      },
      {
        id: 'blocks', fields: [
          F.note('blocks_hint'),
          F.list('blocks', [
            F.sel('kind', ['ambox', 'quote', 'thumb', 'sidebox', 'table']),
            F.sel('bstyle', ['notice', 'content', 'style', 'delete', 'protection', 'move'], { show: (d, it) => it.kind === 'ambox' }),
            F.sel('place', ['top', 'lead', 'section', 'end'], { lk: 'bplace' }),
            F.num('section', { show: (d, it) => it.place === 'section', ph: '1' }),
            F.sel('align', ['right', 'left', 'center'], { show: (d, it) => it.kind !== 'ambox' && it.kind !== 'table' }),
            F.text('title', { w: 'half', show: (d, it) => it.kind !== 'thumb' }),
            F.img('image', { show: (d, it) => it.kind === 'thumb' || it.kind === 'sidebox' }),
            F.area('text', { rows: 4, ph: 'ph.block_text' }),
            F.text('source', { w: 'half', show: (d, it) => it.kind === 'quote' })
          ], { k: 'article.blocks', sum: (it) => t('o.' + (it.kind || 'ambox')) + (it.title ? ' — ' + it.title : it.text ? ' — ' + String(it.text).slice(0, 40) : '') })
        ]
      },
      {
        id: 'gen', fields: [F.note('gen_hint'), F.action('gen_article')
        ]
      },
      {
        id: 'style', fields: [
          F.num('width', { k: 'style.width', ph: '22' }),
          F.num('fontpx', { k: 'style.font', ph: '14' }),
          F.sel('skin', [['', 'o.skin_auto'], ['light', 'o.light'], ['dark', 'o.dark']], { k: 'style.skin' }),
          F.num('labelW', { k: 'style.labelW', ph: 'auto' }),
          F.color('titleBg', { k: 'style.titleBg' }), F.color('titleFg', { k: 'style.titleFg' }),
          F.color('headerBg', { k: 'style.headerBg' }), F.color('headerFg', { k: 'style.headerFg' }),
          F.color('bg', { k: 'style.bg' }), F.color('border', { k: 'style.border' }),
          F.color('textc', { k: 'style.text' }), F.color('link', { k: 'style.link' }),
          F.num('radius', { k: 'style.radius', ph: '0' }), F.chk('shadow', { k: 'style.shadow' })
        ]
      }
    ],
    build(b, d) {
      const ov = {};
      (d.overrides || []).forEach((o) => { if (o.field) ov[o.field] = o; });
      if (Object.keys(ov).length) {
        b.items = b.items.filter((it) => {
          const key = String(it.f || '').split('.')[0]; const o = ov[key];
          if (!o) return true;
          if (o.hide) return false;
          if (!blank(o.label)) { if (it.k === 'row') it.label = o.label; else if (it.k === 'hdr' || it.k === 'office' || it.k === 'title') it.text = o.label; }
          return true;
        });
      }
      const top = [], bottom = [];
      (d.custom || []).forEach((c, i) => {
        const f = `custom.${i}`; const arr = c.pos === 'top' ? top : bottom;
        if (c.kind === 'header') { if (!blank(c.label)) arr.push({ k: 'hdr', text: c.label, f }); }
        else if (c.kind === 'text') { if (!blank(c.value)) arr.push({ k: 'full', value: c.value, f }); }
        else if (c.kind === 'image') { if (c.image && !blank(c.image.src)) arr.push({ k: 'img', src: c.image.src, file: c.image.file, w: +c.image.w || 0, cap: c.image.cap, f }); }
        else if (!blank(c.value) || !blank(c.label)) arr.push({ k: 'row', label: c.label || '', value: c.value || ' ', sub: c.kind === 'sub', f });
      });
      if (top.length) {
        let i = 0; while (i < b.items.length && /^(title|above|img|imgs)$/.test(b.items[i].k)) i++;
        b.items.splice(i, 0, ...top);
      }
      b.items.push(...bottom);
      const notes = (d.notes || []).filter((n) => !blank(n.text));
      if (notes.length && d.notes_in_box !== false) {
        b.items.push({
          k: 'notes', f: 'notes', html: '',
          md: notes.map((n, i) => `[^${i + 1}]: ${W.markupMD(n.text)}`).join('\n'),
          wiki: notes.map((n, i) => `${i + 1}. ${n.text}`).join('<br />')
        });
      }
    }
  };
  /* campos com caminho ('article.title') usam k com ponto: ajusta o rótulo pela chave original */
  W.common.sections.forEach((s) => s.fields.forEach((f) => { if (f.k.includes('.')) { f.lk = { 'article.title': 'art_title', 'style.font': 'fontpx', 'style.text': 'textc', 'article.skin': 'page_skin', 'article.blocks': 'blocks' }[f.k] || f.k.split('.')[1]; } }));
})();
