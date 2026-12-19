/* WikiBox Studio — representação intermediária (IR) e geração de HTML, Markdown, wikitexto, gráficos e mapas */
(function () {
  'use strict';
  const W = window.WBS;
  const { esc, t, markup, blank } = W;

  /* ---------- CSS da caixa (o mesmo na prévia, no PNG e no HTML exportado) ---------- */
  W.BOX_CSS = `
.wbx{--w:22em;--fs:12.32px;--hbg:#eaecf0;--hfg:#202122;--tbg:transparent;--tfg:#202122;--bg:#f8f9fa;--bd:#a2a9b1;--fg:#202122;--ln:#3366cc;--lw:auto;
 box-sizing:border-box;width:var(--w);max-width:100%;color:var(--fg);font-family:Arial,"Helvetica Neue",Helvetica,"Liberation Sans","Noto Sans","Noto Sans Arabic",sans-serif;font-size:var(--fs);line-height:1.5}
.wbx.dark{--bg:#202122;--bd:#54595d;--fg:#eaecf0;--ln:#88a3e8;--hbg:#36393d;--hfg:#eaecf0;--tbg:transparent;--tfg:#eaecf0}
.wbx *{box-sizing:border-box}
.wbx-t{width:100%;border:1px solid var(--bd);background:var(--bg);border-spacing:3px;padding:.2em;font-size:100%;line-height:1.5em;color:var(--fg);border-collapse:separate;border-radius:var(--rad,0);box-shadow:var(--shadow,none)}
.wbx-t th,.wbx-t td{vertical-align:top;padding:.1em .2em;text-align:start;overflow-wrap:break-word}
.wbx-title{font-size:125%;font-weight:bold;text-align:center!important;padding:.2em .3em .25em!important;background:var(--tbg);color:var(--tfg);line-height:1.25em}
.wbx-above{font-size:88%;text-align:center!important;font-weight:normal}
.wbx-hdr{text-align:center!important;background:var(--hbg);color:var(--hfg);font-weight:bold;padding:.1em .3em!important}
.wbx-lbl{font-weight:bold;width:var(--lw);padding-inline-end:.65em!important}
/* famílias de estilo, como nos emuladores originais */
.wbx-person{--hbg:#e6e6fa}
.wbx-party{--fs:14.08px}
.wbx-party .wbx-t{border-spacing:3px}
.wbx-military{--tbg:#b0c4de;--hbg:#dcdcdc}
.wbx-military .wbx-title{font-size:115%}
.wbx-parliament .wbx-svg{display:block;max-width:100%;height:auto;margin:auto}
/* político (Wikibox Political & Leadership Emulator): 350px, 13px, cabeçalhos #cedff2 */
.wbx-political{--w:350px;--fs:13px;--tbg:#cedff2;--hbg:#cedff2;--hfg:#202122}
.wbx-political .wbx-t{border-spacing:0;padding:0;line-height:1.45}
.wbx-political .wbx-t th,.wbx-political .wbx-t td{padding:3px 8px}
.wbx-political .wbx-title{padding:6px 8px!important;line-height:1.3}
.wbx-political .wbx-title small{display:block;font-size:72%;font-weight:normal}
.wbx-political .wbx-title div{font-size:72%!important}
.wbx-political .wbx-lbl{width:38%;padding-inline-end:.6em!important}
.wbx-political .wbx-img{padding-top:5px!important}
.wbx-political .wbx-cap{font-size:88%;line-height:1.3}
.wbx-political .wbx-full{text-align:start!important}
.wbx-political .wbx-full.wbx-pstack{text-align:center!important;padding-bottom:0!important}
.wbx-political .wbx-raw{text-align:center!important}
.wbx-phrow{display:flex;align-items:center;justify-content:center;gap:.6em}
.wbx-phrow>div{flex:1 1 auto;min-width:0}
.wbx-phrow small{display:block;font-size:85%;font-weight:normal}
.wbx-pflag img{max-height:1.8em;width:auto;border:1px solid rgba(0,0,0,.25);vertical-align:middle}
.wbx-pcrest{max-height:3.4em;max-width:5em;width:auto;flex:0 0 auto}
.wbx-pdur{font-size:88%;opacity:.85}
.wbx-psucc{display:flex;justify-content:space-between;gap:.8em;text-align:center}
.wbx-psucc>div{flex:1 1 0;min-width:0}
.wbx-psucc small{display:block;font-weight:bold;font-size:85%}
.wbx-petable{width:100%;border-collapse:collapse}
.wbx-petable td,.wbx-petable th{border:1px solid var(--bd);font-size:85%;padding:1px 3px;text-align:start;vertical-align:top}
.wbx-petable th{background:#eaecf0;text-align:center}
.wbx-political.dark{--tbg:#2c3a4f;--hbg:#2c3a4f;--hfg:#eaecf0}.wbx-political.dark .wbx-petable th{background:#36393d}
/* conflito (wikiboxmileditor): largura conforme o número de beligerantes */
.wbx-conflict{--fs:14.08px;--tbg:#c3d6ef;--hbg:#c3d6ef;--hfg:#202122;--w:359px}
.wbx-conflict.wbx-s3{--w:405px}.wbx-conflict.wbx-s4{--w:451px}
.wbx-conflict .wbx-t{border-spacing:2px}
.wbx-conflict .wbx-t th,.wbx-conflict .wbx-t td{padding:1px}
.wbx-conflict .wbx-title,.wbx-conflict .wbx-hdr{font-size:110%;line-height:1.5em;vertical-align:middle;padding:1px!important}
.wbx-conflict .wbx-lbl{padding-inline-end:1em!important;width:auto}
.wbx-conflict .wbx-part{background:#dcdcdc;color:#202122;vertical-align:middle}
.wbx-conflict .wbx-img{border-bottom:1px solid #aaa}
.wbx-conflict .wbx-full:not(.wbx-raw):not(.wbx-part){border-top:1px dotted #aaa}
.wbx-conflict .wbx-cols>div{padding:0 1px}
.wbx-conflict .wbx-cols>div+div{border-inline-start:1px dotted #aaa;padding-inline-start:.25em}
.wbx-conflict.dark{--tbg:#2c3a4f;--hbg:#2c3a4f;--hfg:#eaecf0}.wbx-conflict.dark .wbx-part{background:#36393d;color:#eaecf0}
.wbx-sub .wbx-lbl{font-weight:normal;padding-inline-start:.5em!important}
.wbx-sub .wbx-lbl:before{content:"•\\00a0";font-weight:bold}
.wbx-img,.wbx-full{text-align:center!important}
.wbx-img img{max-width:100%;height:auto;vertical-align:middle}
.wbx-imgs{display:flex;justify-content:space-around;align-items:flex-end;gap:6px;flex-wrap:wrap}
.wbx-imgs figure{margin:0;text-align:center;flex:1 1 0;min-width:0}
.wbx-cap{font-size:94%;line-height:1.35em;padding-top:2px}
.wbx-ph{display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:90px;border:1px dashed var(--bd);color:#72777d;font-size:90%}
.wbx a.wl,.wbx a.ext{color:var(--ln);text-decoration:none}
.wbx a.ext:after{content:"";display:inline-block;width:.75em;height:.75em;margin-inline-start:2px;background:linear-gradient(var(--ln),var(--ln)) 70% 30%/45% 1px no-repeat,linear-gradient(var(--ln),var(--ln)) 70% 30%/1px 45% no-repeat;border:1px solid var(--ln);border-radius:1px;vertical-align:baseline;opacity:.75}
.wbx ul,.wbx ol{margin:0;padding-inline-start:1.3em}
.wbx ul.wb-plain{list-style:none;padding:0}
.wbx .wb-hlist span:not(:last-child):after{content:" · ";font-weight:bold}
.wbx .wb-cbox{display:inline-block;width:1.1em;height:1.1em;border:1px solid #000;vertical-align:-.2em}
.wbx .wb-flagicon{border:1px solid #c8ccd1;vertical-align:-.1em;width:auto}
.wbx .wb-ref{font-size:75%;line-height:1;color:var(--ln)}
.wbx .wb-up{color:#14866d}.wbx .wb-down{color:#d33}.wbx .wb-steady{color:#3366cc}
.wbx .wb-tpl{color:#72777d}
.wbx-notes{font-size:85%;text-align:start!important;border-top:1px solid var(--bd)}
.wbx-notes ol{padding-inline-start:1.6em}
.wbx-mini{width:100%;border-collapse:collapse;font-size:95%;line-height:1.35}
.wbx-mini th,.wbx-mini td{border:1px solid var(--bd);padding:2px 4px;text-align:center}
.wbx-mini th{background:var(--hbg);color:var(--hfg)}
.wbx-mini td.l{text-align:start}
.wbx-mini td.n{white-space:nowrap}
.wbx-sw{display:inline-block;width:.8em;height:.8em;border:1px solid rgba(0,0,0,.35);margin-inline-end:4px;vertical-align:-.05em}
.wbx-cols{display:grid;gap:0;width:100%;text-align:start}
.wbx-cols>div{padding:2px 4px;min-width:0}
.wbx-cols>div+div{border-inline-start:1px solid var(--bd)}
.wbx-members-l{display:inline-block;text-align:start;max-width:100%}.wbx-bel .wbx-e{position:relative}.wbx-bel .wbx-e.sub{margin-inline-start:1.6em}.wbx-bel .wbx-e.aux{margin-inline-start:3.2em}
.wbx-bul{position:absolute;inset-inline-start:-.95em;top:0}
.wbx-fi img{border:1px solid #eaecf0;vertical-align:middle;display:inline-block}
.wbx-hr{height:1px;background:var(--bd);margin:.2em 0}
.wbx-dag{font-family:"Times New Roman",serif;font-weight:bold;color:#3366cc}.wbx-ab{color:#3366cc;text-decoration:underline dotted;text-underline-offset:2px}.wbx-sk{vertical-align:middle}
.wbx-cand{width:100%;border-collapse:collapse;table-layout:fixed}
.wbx-cand td,.wbx-cand th{text-align:center;padding:2px 3px;vertical-align:bottom}
.wbx-cand th{font-weight:bold;text-align:start;width:6.2em;font-size:95%}
.wbx-cand .cbar td{height:5px;padding:0}
.wbx-cand img{width:100%;max-width:110px;height:auto;aspect-ratio:3/4;object-fit:cover}
.wbx-cand .win{font-weight:bold}
.wbx-bar{position:relative;display:flex;height:18px;border:1px solid var(--bd);margin:4px 0;overflow:hidden}
.wbx-bar span{display:block;height:100%}
.wbx-bar i{position:absolute;top:-2px;bottom:-2px;width:2px;background:#000}
.wbx-seat{height:10px;background:#eaecf0;border:1px solid var(--bd);margin-top:2px}
.wbx-seat span{display:block;height:100%}
.wbx details summary{cursor:pointer;color:var(--ln);list-style:none}
.wbx details summary::-webkit-details-marker{display:none}
.wbx-collapse-h{display:flex;justify-content:space-between;gap:.5em}
.wbx-members{columns:1}
.wbx-members div{break-inside:avoid}
.wbx-svg{display:block;margin:auto;max-width:100%;height:auto}
.wbx-subhdr{text-align:center!important;font-style:italic;font-size:95%}
.wbx-office{background:var(--hbg);color:var(--hfg);text-align:center!important;font-weight:bold;line-height:1.3}
.wbx-office small{display:block;font-weight:normal;font-style:italic}
.wbx-comp{position:relative;height:1.35em;border:1px solid var(--bd);background:#eaecf0;margin:1px 0 3px;overflow:hidden}
.wbx-comp span{position:absolute;inset-block:0;inset-inline-start:0}
.wbx-comp b{position:relative;display:block;text-align:center;font-size:92%;line-height:1.35em;color:#202122;text-shadow:0 0 2px #fff,0 0 2px #fff}
.wbx-succ{width:100%;border-collapse:collapse;font-size:95%}
.wbx-succ td{vertical-align:middle;padding:2px}
.wbx-succ .arr{width:1.2em;font-weight:bold;color:var(--fg)}
.wbx-camp{margin-top:.5em;width:100%;border:1px solid var(--bd);background:var(--bg);font-size:88%;border-spacing:0;color:var(--fg)}
.wbx-camp th{background:var(--hbg);color:var(--hfg);padding:2px 4px}
.wbx-camp td{padding:3px 6px;text-align:start}
.wbx-camp span:not(:last-child):after{content:" · ";font-weight:bold}
.wbx-aka{font-size:88%;font-style:italic;text-align:center!important}
`;

  /* ---------- construtor de IR ---------- */
  class Builder {
    constructor(doc) { this.doc = doc; this.d = doc.data; this.items = []; }
    add(it) { this.items.push(it); return this; }
    title(text, f, above, below) { if (!blank(text) || !blank(above)) this.add({ k: 'title', text: text || '', above, below, f }); return this; }
    above(text, f) { if (!blank(text)) this.add({ k: 'above', text, f }); return this; }
    img(o, f, cap) {
      if (!o || blank(o.src)) return this;
      return this.add({ k: 'img', src: o.src, file: o.file, w: +o.w || 0, cap: cap != null ? cap : o.cap, alt: o.alt || '', f });
    }
    imgs(list, f) {
      const items = list.filter((o) => o && !blank(o.src));
      if (items.length === 1) return this.img(items[0], items[0].f || f);
      if (items.length) this.add({ k: 'imgs', items, f });
      return this;
    }
    hdr(text, f) { if (!blank(text)) this.add({ k: 'hdr', text, f }); return this; }
    row(label, value, f, opt) {
      if (blank(value)) return this;
      return this.add(Object.assign({ k: 'row', label, value: String(value), f }, opt || {}));
    }
    sub(label, value, f) { return this.row(label, value, f, { sub: true }); }
    full(value, f, cls) { if (!blank(value)) this.add({ k: 'full', value: String(value), f, cls }); return this; }
    office(text, sub, f) { if (!blank(text)) this.add({ k: 'office', text, sub, f }); return this; }
    subhdr(text, f) { if (!blank(text)) this.add({ k: 'subhdr', text, f }); return this; }
    after(html, md, f, wiki) { if (!blank(html)) this.add({ k: 'after', html, md, f, wiki }); return this; }
    raw(html, md, f, wiki) { if (!blank(html)) this.add({ k: 'raw', html, md: md || '', f, wiki }); return this; }
    /** cabeçalho só aparece se o bloco gerar linhas */
    group(text, f, fn) {
      const at = this.items.length; this.hdr(text, f); const h = this.items.length;
      fn();
      if (this.items.length === h) this.items.length = at;
      return this;
    }
    /** linha-cabeçalho com valor (p.ex. "Área  123 km²" seguida de subitens) */
    groupRow(label, value, f, fn) {
      const at = this.items.length;
      this.add({ k: 'row', label, value: value || '', f, grp: true });
      const h = this.items.length; fn();
      if (this.items.length === h && blank(value)) this.items.length = at;
      return this;
    }
  }
  W.Builder = Builder;

  W.imgURL = function (src) {
    src = String(src || '').trim();
    if (!src) return '';
    if (/^(data:|https?:|blob:|\.\.?\/|\/)/i.test(src)) return src;
    if (/^(File|Arquivo|Archivo|Fichier|Файл|ملف):/i.test(src) || /\.(svg|png|jpe?g|gif|webp|tiff?)$/i.test(src)) return W.commons(src, 500);
    return src;
  };

  /* ---------- montagem da IR de um documento ---------- */
  W.buildIR = function (doc) {
    const type = W.types[doc.type];
    const b = new Builder(doc);
    type.build(b, doc.data);
    W.common.build(b, doc.data);
    return b.items;
  };

  W.boxStyle = function (doc) {
    const type = W.types[doc.type];
    const s = Object.assign({}, type.style || {}, W.clean(doc.data.style || {}));
    if (type.styleFn) Object.assign(s, type.styleFn(doc.data, s));
    return s;
  };
  W.clean = (o) => { const r = {}; Object.keys(o).forEach((k) => { if (!blank(o[k])) r[k] = o[k]; }); return r; };

  function cssVars(s) {
    const v = [];
    if (s.width) v.push(`--w:${+s.width || 22}em`);
    if (s.headerBg) { v.push(`--hbg:${W.safeColor(s.headerBg)}`); v.push(`--hfg:${W.safeColor(s.headerFg) || W.contrast(s.headerBg)}`); }
    if (s.titleBg) { v.push(`--tbg:${W.safeColor(s.titleBg)}`); v.push(`--tfg:${W.safeColor(s.titleFg) || W.contrast(s.titleBg)}`); }
    else if (s.titleFg) v.push(`--tfg:${W.safeColor(s.titleFg)}`);
    if (s.bg) v.push(`--bg:${W.safeColor(s.bg)}`);
    if (s.border) v.push(`--bd:${W.safeColor(s.border)}`);
    if (s.text) v.push(`--fg:${W.safeColor(s.text)}`);
    if (s.link) v.push(`--ln:${W.safeColor(s.link)}`);
    if (s.labelW) v.push(`--lw:${+s.labelW}%`);
    if (+s.radius) v.push(`--rad:${+s.radius}px`);
    if (s.shadow) v.push('--shadow:0 2px 8px rgba(0,0,0,.25)');
    if (+s.font > 0) v.push(`font-size:${+s.font}px`);
    return v.join(';');
  }

  function imgHTML(it, defW) {
    const url = W.imgURL(it.src);
    const w = it.w || defW;
    return `<img src="${esc(url)}" alt="${esc(it.alt || '')}" style="width:${w}px" crossorigin="anonymous" onerror="this.removeAttribute('crossorigin')">`;
  }
  const fa = (f) => (f ? ` data-f="${esc(f)}"` : '');

  /** IR → HTML da infobox */
  W.renderBox = function (doc, items, opt) {
    if (!W._cites) return W.withCites(doc, () => W.renderBox(doc, items, opt));
    items = items || W.buildIR(doc);
    opt = opt || {};
    const s = W.boxStyle(doc);
    const rows = []; const after = [];
    items.forEach((it) => {
      switch (it.k) {
        case 'title':
          if (!blank(it.above)) rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-above">${markup(it.above)}</td></tr>`);
          if (!blank(it.text)) rows.push(`<tr${fa(it.f)}><th colspan="2" class="wbx-title">${markup(it.text)}${blank(it.below) ? '' : `<div style="font-size:70%;font-weight:normal">${markup(it.below)}</div>`}</th></tr>`);
          break;
        case 'above': rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-above">${markup(it.text)}</td></tr>`); break;
        case 'img':
          rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-img">${imgHTML(it, 250)}${blank(it.cap) ? '' : `<div class="wbx-cap">${markup(it.cap)}</div>`}</td></tr>`);
          break;
        case 'imgs':
          rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-img"><div class="wbx-imgs">${it.items.map((o) => `<figure${fa(o.f)}>${imgHTML(o, 110)}${blank(o.cap) ? '' : `<div class="wbx-cap">${markup(o.cap)}</div>`}</figure>`).join('')}</div></td></tr>`);
          break;
        case 'hdr': rows.push(`<tr${fa(it.f)}><th colspan="2" class="wbx-hdr">${markup(it.text)}</th></tr>`); break;
        case 'row':
          rows.push(`<tr class="${it.sub ? 'wbx-sub' : ''}"${fa(it.f)}><th scope="row" class="wbx-lbl">${markup(it.label)}</th><td class="wbx-data">${it.html != null ? it.html : markup(it.value, { inline: it.inline })}</td></tr>`);
          break;
        case 'full': rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-full ${it.cls || ''}">${markup(it.value)}</td></tr>`); break;
        case 'raw': rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-full wbx-raw">${it.html}</td></tr>`); break;
        case 'notes': break;
        case 'office': rows.push(`<tr${fa(it.f)}><th colspan="2" class="wbx-office">${it.html != null ? it.html : markup(it.text)}${blank(it.sub) || it.html != null ? '' : `<small>${markup(it.sub)}</small>`}</th></tr>`); break;
        case 'subhdr': rows.push(`<tr${fa(it.f)}><td colspan="2" class="wbx-subhdr">${markup(it.text)}</td></tr>`); break;
        case 'after': after.push(`<div${fa(it.f)}>${it.html}</div>`); break;
      }
    });
    if (!opt.noNotes && items.some((it) => it.k === 'notes')) {
      const L = W._cites.finish(false);
      const li = (e) => `<li>${markup(e.text)}</li>`;
      const html = (L.note.length ? `<ol type="a">${L.note.map(li).join('')}</ol>` : '') + (L.ref.length ? `<ol>${L.ref.map(li).join('')}</ol>` : '');
      if (html) rows.push(`<tr data-f="notes"><td colspan="2" class="wbx-notes">${html}</td></tr>`);
    }
    const dark = s.skin === 'dark' || (!s.skin && opt.dark);
    const ty = W.types[doc.type];
    // classes extras do tipo (p.ex. número de beligerantes) e largura automática quando o usuário não fixou uma
    const extra = ty.boxClass ? ' ' + ty.boxClass(doc.data) : '';
    const autoW = !s.width && ty.autoWidth ? ty.autoWidth(doc.data) : '';
    const cls = 'wbx wbx-' + doc.type + extra + (dark ? ' dark' : '');
    return `<div class="${cls}" dir="${W.rtl ? 'rtl' : 'ltr'}" lang="${W.lang}" style="${autoW ? `--w:${autoW};` : ''}${cssVars(s)}"><table class="wbx-t"><tbody>${rows.join('')}</tbody></table>${after.join('')}</div>`;
  };

  /** IR → Markdown */
  W.renderMD = function (doc, items) {
    items = items || W.buildIR(doc);
    const out = []; let tbl = false;
    const open = () => { if (!tbl) { out.push('| | |', '|---|---|'); tbl = true; } };
    const close = () => { if (tbl) { out.push(''); tbl = false; } };
    const md = W.mdCell;
    const imgMD = (o) => {
      const u = W.imgURL(o.src);
      return /^data:/.test(u) ? `![${W.plain(o.cap || o.alt || 'image')}](${o.file ? W.commons(o.file) : 'image'})` : `![${W.plain(o.cap || o.alt || '')}](${u})`;
    };
    items.forEach((it) => {
      switch (it.k) {
        case 'title':
          close();
          if (!blank(it.above)) out.push(`*${W.markupMD(it.above)}*`, '');
          if (!blank(it.text)) out.push(`## ${W.markupMD(it.text).replace(/\n/g, ' ')}`, '');
          if (!blank(it.below)) out.push(`*${W.markupMD(it.below)}*`, '');
          break;
        case 'above': close(); out.push(`*${W.markupMD(it.text)}*`, ''); break;
        case 'img': open(); out.push(`| ${imgMD(it)}${blank(it.cap) ? '' : '<br>' + md(it.cap)} | |`); break;
        case 'imgs': open(); out.push(`| ${it.items.map((o) => imgMD(o) + (blank(o.cap) ? '' : '<br>' + md(o.cap))).join(' ')} | |`); break;
        case 'hdr': open(); out.push(`| **${md(it.text)}** | |`); break;
        case 'row': open(); out.push(`| ${it.sub ? '• ' : '**'}${md(it.label)}${it.sub ? '' : '**'} | ${md(it.value)} |`); break;
        case 'full': open(); out.push(`| ${md(it.value)} | |`); break;
        case 'raw': if (it.md) { close(); out.push(it.md, ''); } break;
        case 'notes': close(); out.push(it.md || '', ''); break;
        case 'office': open(); out.push(`| **${md(it.text)}**${blank(it.sub) ? '' : ' *' + md(it.sub) + '*'} | |`); break;
        case 'subhdr': open(); out.push(`| *${md(it.text)}* | |`); break;
        case 'after': close(); out.push(it.md || '', ''); break;
      }
    });
    close();
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  };

  /* ---------- wikitexto ---------- */
  W.wikiImg = (o) => (o && (o.file || (o.src && !/^(data:|blob:)/.test(o.src))) ? (o.file || (/^https?:/.test(o.src) ? '' : o.src.replace(/^(File|Arquivo|Archivo|Fichier|Файл|ملف):/i, ''))) : '');
  W.wikiTpl = function (name, pairs, extra) {
    const p = pairs.filter((x) => x && !blank(x[1]));
    const len = Math.min(24, Math.max(0, ...p.map((x) => x[0].length)));
    /* quebras viram <br />, exceto dentro de listas ({{plainlist|\n* …\n}}) */
    const br = (v) => String(v).replace(/\n(?![*#]|\}\})/g, (m, i, str) => (str[i - 1] === '|' ? m : '<br />'));
    const body = p.map(([k, v]) => `| ${k.padEnd(len)} = ${br(v)}`).join('\n');
    return `{{${name}\n${body}\n}}` + (extra ? '\n' + extra : '');
  };
  W.wikiList = (arr, kind) => {
    const a = arr.filter((x) => !blank(x));
    if (!a.length) return '';
    if (a.length === 1) return a[0];
    return `{{${kind || 'plainlist'}|\n${a.map((x) => '* ' + x).join('\n')}\n}}`;
  };
  W.wikiUniversal = function (doc, items) {
    items = items || W.buildIR(doc);
    const s = W.boxStyle(doc);
    const p = [['bodystyle', `width:${+s.width || 22}em`]];
    if (s.headerBg) p.push(['headerstyle', `background:${s.headerBg}`]);
    if (s.titleBg) p.push(['titlestyle', `background:${s.titleBg}; color:${s.titleFg || W.contrast(s.titleBg)}`]);
    let n = 1; const extra = [];
    const imgW = (o) => { const f = W.wikiImg(o); return f ? `[[File:${f}|${o.w || 250}px]]` : `<!-- ${t('w.noimg')} -->`; };
    items.forEach((it) => {
      switch (it.k) {
        case 'title': if (!blank(it.above)) p.push(['above', it.above]); if (!blank(it.text)) p.push(['title', it.text + (blank(it.below) ? '' : '<br /><small>' + it.below + '</small>')]); break;
        case 'above': p.push(['subheader', it.text]); break;
        case 'img': p.push([`data${n++}`, imgW(it) + (blank(it.cap) ? '' : '<br />' + it.cap)]); break;
        case 'imgs': p.push([`data${n++}`, it.items.map(imgW).join(' ')]); break;
        case 'hdr': p.push([`header${n++}`, it.text]); break;
        case 'row': p.push([`label${n}`, (it.sub ? '&nbsp;•&nbsp;' : '') + it.label]); p.push([`data${n++}`, it.value]); break;
        case 'full': p.push([`data${n++}`, it.value]); break;
        case 'raw': if (it.wiki) p.push([`data${n++}`, it.wiki]); else extra.push(`<!-- ${t('w.raw')}: ${W.plain(it.md || '').slice(0, 120).replace(/--/g, '—')} -->`); break;
        case 'notes': p.push(['below', it.wiki || '']); break;
        case 'office': p.push([`header${n++}`, it.text + (blank(it.sub) ? '' : `<br /><small>''${it.sub}''</small>`)]); break;
        case 'subhdr': p.push([`data${n++}`, `''${it.text}''`]); break;
        case 'after': if (it.wiki) extra.push(it.wiki); break;
      }
    });
    return W.wikiTpl('Infobox', p, extra.join('\n'));
  };

  /* ---------- gráficos ---------- */
  const PALETTE = ['#3366cc', '#dc3912', '#ff9900', '#109618', '#990099', '#0099c6', '#dd4477', '#66aa00', '#b82e2e', '#316395', '#994499', '#22aa99'];
  W.PALETTE = PALETTE;
  W.pie = function (items, size) {
    size = size || 160; const r = size / 2 - 2, c = size / 2;
    const tot = items.reduce((a, x) => a + (x.value > 0 ? x.value : 0), 0) || 1;
    let a0 = -Math.PI / 2; const parts = [];
    items.forEach((x, i) => {
      if (!(x.value > 0)) return;
      const a1 = a0 + (x.value / tot) * Math.PI * 2;
      const col = W.safeColor(x.color) || PALETTE[i % PALETTE.length];
      if (x.value / tot > 0.9999) parts.push(`<circle cx="${c}" cy="${c}" r="${r}" fill="${col}" stroke="#fff"/>`);
      else {
        const large = a1 - a0 > Math.PI ? 1 : 0;
        parts.push(`<path d="M${c},${c} L${(c + r * Math.cos(a0)).toFixed(2)},${(c + r * Math.sin(a0)).toFixed(2)} A${r},${r} 0 ${large} 1 ${(c + r * Math.cos(a1)).toFixed(2)},${(c + r * Math.sin(a1)).toFixed(2)} Z" fill="${col}" stroke="#fff" stroke-width="1"/>`);
      }
      a0 = a1;
    });
    return `<svg class="wbx-svg" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${parts.join('')}</svg>`;
  };
  W.legend = (items) => `<div style="text-align:start;font-size:92%">${items.map((x, i) => `<div><span class="wbx-sw" style="background:${W.safeColor(x.color) || PALETTE[i % PALETTE.length]}"></span>${markup(x.label)}${x.extra ? ' – ' + esc(x.extra) : ''}</div>`).join('')}</div>`;
  W.hbars = function (items, unit) {
    const max = Math.max(1, ...items.map((x) => +x.value || 0));
    return `<div style="text-align:start">${items.map((x, i) => `<div style="margin:3px 0"><div style="display:flex;justify-content:space-between;gap:6px;font-size:92%"><span>${markup(x.label)}</span><span>${esc(x.extra != null ? x.extra : W.fmt(+x.value) + (unit || ''))}</span></div><div class="wbx-seat"><span style="width:${(100 * (+x.value || 0)) / max}%;background:${W.safeColor(x.color) || PALETTE[i % PALETTE.length]}"></span></div></div>`).join('')}</div>`;
  };

  /** Diagrama de hemiciclo parlamentar */
  W.compBar = function (n, total, color) {
    const a = W.num(n), b = W.num(total);
    if (!isFinite(a)) return '';
    const pct = isFinite(b) && b > 0 ? Math.min(100, (100 * a) / b) : 0;
    return `<div class="wbx-comp"><span style="width:${pct}%;background:${W.safeColor(color) || '#3366cc'}"></span><b>${W.fmt(a)}${isFinite(b) ? ' / ' + W.fmt(b) : ''}</b></div>`;
  };
  W.parliament = function (parties, width) {
    width = width || 240;
    const N = parties.reduce((a, p) => a + Math.max(0, Math.round(+p.seats || 0)), 0);
    if (!N) return '';
    const rows = Math.max(1, Math.ceil(Math.sqrt(N / 8)));
    const r0 = rows === 1 ? 0.7 : 0.4;
    const radii = Array.from({ length: rows }, (_, i) => (rows === 1 ? 0.7 : r0 + (i * (1 - r0)) / (rows - 1)));
    const sumR = radii.reduce((a, b) => a + b, 0);
    let counts = radii.map((R) => Math.max(1, Math.round((N * R) / sumR)));
    let diff = N - counts.reduce((a, b) => a + b, 0);
    for (let i = rows - 1; diff !== 0; i = (i - 1 + rows) % rows) { if (diff > 0) { counts[i]++; diff--; } else if (counts[i] > 1) { counts[i]--; diff++; } }
    const gap = rows === 1 ? 0.3 : (1 - r0) / (rows - 1);
    const seats = [];
    let dot = gap * 0.42;
    radii.forEach((R, i) => {
      const n = counts[i];
      if (n > 1) dot = Math.min(dot, ((Math.PI * R) / (n - 1)) * 0.42);
      for (let j = 0; j < n; j++) {
        const a = n === 1 ? Math.PI / 2 : Math.PI * (1 - j / (n - 1));
        seats.push({ a, R });
      }
    });
    seats.sort((x, y) => y.a - x.a || x.R - y.R);
    const H = width / 2 + 10, cx = width / 2, sc = (width / 2 - 2) / (1 + dot);
    const cols = []; parties.forEach((p, i) => { for (let k = 0; k < Math.round(+p.seats || 0); k++) cols.push(W.safeColor(p.color) || PALETTE[i % PALETTE.length]); });
    const dots = seats.map((s, i) => `<circle cx="${(cx + sc * s.R * Math.cos(s.a)).toFixed(1)}" cy="${(H - 2 - dot * sc - sc * s.R * Math.sin(s.a)).toFixed(1)}" r="${Math.max(0.8, dot * sc).toFixed(2)}" fill="${cols[i]}"/>`).join('');
    return `<svg class="wbx-svg" xmlns="http://www.w3.org/2000/svg" width="${width}" height="${H}" viewBox="0 0 ${width} ${H}">${dots}<text x="${cx}" y="${H - 4 - dot * sc}" text-anchor="middle" font-size="${Math.round(width / 9)}" font-weight="bold" fill="currentColor">${N}</text></svg>`;
  };

  /* ---------- mapa-múndi ---------- */
  let MAP = null;
  function mapData() {
    if (MAP || !window.WBS_WORLD) return MAP;
    MAP = { vb: window.WBS_WORLD.viewBox.split(' ').map(Number), loc: {} };
    window.WBS_WORLD.locations.forEach(([code, , d]) => {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, big = null, bigA = -1;
      d.split('M').filter(Boolean).forEach((ring) => {
        let rx0 = 1e9, ry0 = 1e9, rx1 = -1e9, ry1 = -1e9;
        ring.replace('Z', '').trim().split(' ').forEach((p) => {
          const [x, y] = p.split(',').map(Number);
          if (x < rx0) rx0 = x; if (x > rx1) rx1 = x; if (y < ry0) ry0 = y; if (y > ry1) ry1 = y;
        });
        const a = (rx1 - rx0) * (ry1 - ry0);
        if (a > bigA) { bigA = a; big = [rx0, ry0, rx1, ry1]; }
        x0 = Math.min(x0, rx0); y0 = Math.min(y0, ry0); x1 = Math.max(x1, rx1); y1 = Math.max(y1, ry1);
      });
      // usa o maior polígono para enquadrar (evita territórios ultramarinos esticarem o mapa)
      MAP.loc[code] = { d, box: [x0, y0, x1, y1], main: big };
    });
    return MAP;
  }
  W.mapHas = (c) => { const m = mapData(); return !!(m && m.loc[String(c).toLowerCase()]); };
  W.REGIONS = {
    world: null,
    europe: ['pt', 'is', 'no', 'fi', 'gr', 'cy', 'ua', 'ie', 'tr'],
    americas: ['ca', 'us', 'mx', 'br', 'ar', 'cl', 'co'],
    africa: ['ma', 'eg', 'za', 'sn', 'so', 'mg'],
    asia: ['tr', 'jp', 'in', 'id', 'sa', 'ru', 'kz'],
    mideast: ['eg', 'tr', 'ir', 'ye', 'om', 'iq'],
    oceania: ['au', 'nz', 'pg', 'fj', 'id'],
    latam: ['mx', 'br', 'ar', 'cl', 'co', 'cu']
  };
  W.worldMap = function (groups, opt) {
    const m = mapData();
    if (!m) return '';
    opt = opt || {};
    const color = {}; const all = [];
    groups.forEach((g) => g.codes.forEach((c) => { c = c.toLowerCase(); if (m.loc[c]) { if (!color[c]) color[c] = W.safeColor(g.color) || '#3366cc'; all.push(c); } }));
    let vb = m.vb.slice();
    const frameCodes = opt.frame === 'auto' ? all : W.REGIONS[opt.frame];
    if (frameCodes && frameCodes.length) {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      frameCodes.forEach((c) => { const L = m.loc[c]; if (!L) return; const b = L.main; x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); });
      if (x1 > x0) {
        let w = x1 - x0, h = y1 - y0;
        const pad = Math.max(w, h) * 0.12 + 8; x0 -= pad; y0 -= pad; w += 2 * pad; h += 2 * pad;
        const ratio = 1.5; // largura/altura
        if (w / h > ratio) { const nh = w / ratio; y0 -= (nh - h) / 2; h = nh; } else { const nw = h * ratio; x0 -= (nw - w) / 2; w = nw; }
        vb = [x0, y0, w, h];
      }
    }
    const scale = vb[2] / 1010;
    const base = W.safeColor(opt.base) || '#d8d8d8', sea = opt.sea ? W.safeColor(opt.sea) : '';
    const paths = []; const dots = [];
    Object.keys(m.loc).forEach((c) => {
      const L = m.loc[c]; const fill = color[c] || base;
      paths.push(`<path d="${L.d}" fill="${fill}"/>`);
      const b = L.main;
      if (color[c] && (b[2] - b[0]) * (b[3] - b[1]) < 6 * scale * scale) dots.push(`<circle cx="${((b[0] + b[2]) / 2).toFixed(1)}" cy="${((b[1] + b[3]) / 2).toFixed(1)}" r="${(3.2 * scale + 0.4).toFixed(2)}" fill="${fill}" stroke="#fff" stroke-width="${(0.6 * scale).toFixed(2)}"/>`);
    });
    const W0 = opt.width || 240;
    return `<svg class="wbx-svg" xmlns="http://www.w3.org/2000/svg" width="${W0}" height="${Math.round((W0 * vb[3]) / vb[2])}" viewBox="${vb.map((x) => x.toFixed(1)).join(' ')}"${sea ? ` style="background:${sea}"` : ''}><g stroke="#fff" stroke-width="${(0.35 * scale).toFixed(2)}" stroke-linejoin="round">${paths.join('')}</g>${dots.join('')}</svg>`;
  };

})();

/* ---------- imagens de exemplo geradas localmente ---------- */
(function () {
  const W = window.WBS;
  W.avatar = (color, initials) => W.svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eaed"/><stop offset="1" stop-color="#c8ccd1"/></linearGradient></defs><rect width="300" height="400" fill="url(#g)"/><circle cx="150" cy="150" r="70" fill="${color}" opacity=".85"/><path d="M40 400c0-85 50-140 110-140s110 55 110 140z" fill="${color}"/><text x="150" y="172" font-family="Georgia,serif" font-size="58" fill="#fff" text-anchor="middle">${initials}</text></svg>`);
  /** bandeira simples por faixas: stripes(['#c00','#fff'], 'h'|'v', emblem) */
  W.stripesFlag = (cols, dir, emblem) => {
    const n = cols.length; const r = cols.map((c, i) => dir === 'v' ? `<rect x="${(600 / n) * i}" width="${600 / n + 1}" height="400" fill="${c}"/>` : `<rect y="${(400 / n) * i}" width="600" height="${400 / n + 1}" fill="${c}"/>`).join('');
    return W.svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">${r}${emblem || ''}</svg>`);
  };
  W.starPath = (cx, cy, R, rot) => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? R * 0.382 : R; const a = (rot || -90) * Math.PI / 180 + (i * Math.PI) / 5; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); } return 'M' + p.join('L') + 'Z'; };
  W.emblemSVG = (txt, color, bg) => W.svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="${bg || '#fff'}" stroke="${color}" stroke-width="14"/><circle cx="150" cy="150" r="112" fill="none" stroke="${color}" stroke-width="3"/><path d="${W.starPath(150, 150, 80)}" fill="${color}"/><text x="150" y="268" font-family="Georgia,serif" font-size="${Math.min(28, Math.round(300 / Math.max(1, txt.length)))}" font-weight="bold" fill="${color}" text-anchor="middle">${txt}</text></svg>`);
})();
