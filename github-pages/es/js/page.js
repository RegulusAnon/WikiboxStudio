/* WikiBox Studio — simulador de página wiki (skins Vector 2022, Vector clássico, MonoBook e Minerva/celular) */
(function () {
  'use strict';
  const W = window.WBS;
  const { t, esc, markup, blank } = W;

  W.PAGE_CSS = `
.wp{--wp-bg:#fff;--wp-fg:#202122;--wp-muted:#54595d;--wp-ln:#3366cc;--wp-new:#d73333;--wp-bd:#a2a9b1;--wp-bd2:#c8ccd1;--wp-soft:#f8f9fa;--wp-soft2:#eaecf0;--wp-nav1:#ccccff;--wp-nav2:#ddddff;--wp-nav3:#eeeeff;
 container-type:inline-size;background:var(--wp-bg);color:var(--wp-fg);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Lato,"Helvetica Neue",Helvetica,Arial,"Noto Sans Arabic","Noto Naskh Arabic",sans-serif;font-size:16px;line-height:1.6;text-align:start;min-width:0}
.wp.wp-dark{--wp-bg:#101418;--wp-fg:#eaecf0;--wp-muted:#a2a9b1;--wp-ln:#88a3e8;--wp-new:#fd7865;--wp-bd:#54595d;--wp-bd2:#3a3f44;--wp-soft:#1b1f24;--wp-soft2:#27292d;--wp-nav1:#2d3355;--wp-nav2:#23283f;--wp-nav3:#1c2035}
.wp *{box-sizing:border-box}
.wp a{color:var(--wp-ln);text-decoration:none;cursor:pointer}
.wp a.wl{color:var(--wp-ln)}
.wp .wb-ref{font-size:75%;line-height:1;color:var(--wp-ln)}
.wp-serif{font-family:"Linux Libertine","Georgia","Times","Source Serif 4","Noto Serif",serif}
.wp-header{display:flex;align-items:center;gap:14px;padding:10px 16px;min-height:56px}
.wp-burger{font-size:20px;color:var(--wp-fg);opacity:.8}
.wp-logo{display:flex;align-items:center;gap:8px;color:var(--wp-fg)}
.wp-logo svg{flex:none}
.wp-word{display:flex;flex-direction:column;line-height:1.05}
.wp-word b{font-family:"Linux Libertine","Georgia","Times",serif;font-weight:normal;font-size:20px;letter-spacing:.02em}
.wp-word small{font-family:"Linux Libertine","Georgia","Times",serif;font-size:11.5px;color:var(--wp-muted)}
.wp-search{display:flex;flex:0 1 460px;margin-inline-start:12px}
.wp-search-in{flex:1;border:1px solid var(--wp-bd);border-radius:2px;padding:5px 10px;color:var(--wp-muted);font-size:14px;background:var(--wp-bg);white-space:nowrap;overflow:hidden}
.wp-search-btn{border:1px solid var(--wp-bd);border-inline-start:0;padding:5px 12px;font-size:14px;font-weight:bold;background:var(--wp-soft);border-radius:0 2px 2px 0}
.wp-user{margin-inline-start:auto;display:flex;gap:14px;font-size:14px;white-space:nowrap}
.wp-cols{display:grid;grid-template-columns:200px minmax(0,1fr);gap:24px;padding:0 16px}
.wp-toc{position:relative;font-size:14px;padding-top:10px}
.wp-toc-h{display:flex;justify-content:space-between;font-weight:bold;border-bottom:1px solid var(--wp-bd2);padding-bottom:4px;margin-bottom:6px}
.wp-toc-h small{font-weight:normal;color:var(--wp-ln)}
.wp-toc ul{list-style:none;margin:0;padding:0}
.wp-toc li{padding:3px 0;line-height:1.3}
.wp-toc li.l3{padding-inline-start:12px}
.wp-toc li.l4{padding-inline-start:24px}
.wp-toc li.top{font-weight:bold;color:var(--wp-fg)}
.wp-toc .n{color:var(--wp-muted);margin-inline-end:4px}
.wp-titlebar{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;border-bottom:1px solid var(--wp-bd);padding-top:10px}
.wp-h1{font-family:"Linux Libertine","Georgia","Times",serif;font-weight:normal;font-size:1.8em;line-height:1.3;margin:0 0 2px;overflow-wrap:break-word}
.wp-langs{font-size:14px;color:var(--wp-ln);white-space:nowrap;padding:4px 8px;margin-bottom:4px;border:1px solid transparent;border-radius:2px}
.wp-tabs{display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px}
.wp-tabs span{display:flex;gap:16px}
.wp-tabs a{padding:6px 0 5px;color:var(--wp-ln)}
.wp-tabs a.sel{color:var(--wp-fg);border-bottom:2px solid var(--wp-fg)}
.wp-body{font-size:15.5px;overflow-wrap:break-word;position:relative}
.wp-coords{float:inline-end;font-size:85%;margin-top:-4px;margin-inline-start:12px}
.wp-tag{font-size:13px;color:var(--wp-muted);margin:4px 0 10px}
.wp-hat{font-style:italic;padding-inline-start:1.6em;margin-bottom:.5em}
.wp-box{float:inline-end;clear:inline-end;margin:.44em 0;margin-inline-start:.88em;max-width:100%}
.wp-v10 .wp-box .wbx,.wp-mono .wp-box .wbx{font-size:12.32px}
.wp-body p{margin:.5em 0}
.wp-body h2{font-family:"Linux Libertine","Georgia","Times",serif;font-weight:normal;font-size:1.5em;line-height:1.375;border-bottom:1px solid var(--wp-bd);margin:1em 0 .25em;padding:0;display:flex;align-items:baseline;gap:10px}
.wp-body h3{font-size:1.2em;font-weight:bold;margin:.3em 0 0;padding-top:.5em;display:flex;align-items:baseline;gap:10px}
.wp-body h4{font-size:1em;font-weight:bold;margin:.3em 0 0;padding-top:.5em;display:flex;align-items:baseline;gap:10px}
.wp-edit{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;font-size:13px;font-weight:normal;color:var(--wp-muted)}
.wp-body ul,.wp-body ol{margin:.3em 0 .5em;padding-inline-start:1.6em}
.wp-ph{color:var(--wp-muted);font-style:italic}
.wp-table{border-collapse:collapse;margin:.5em 0 1em;font-size:14px;background:var(--wp-soft);color:var(--wp-fg)}
.wp-table th,.wp-table td{border:1px solid var(--wp-bd);padding:3px 8px;text-align:start;vertical-align:top}
.wp-table th{background:var(--wp-soft2)}
.wp-table td.n{text-align:end;white-space:nowrap}
.wp-table tr.tot td{font-weight:bold;background:var(--wp-soft2)}
.wp-refs{font-size:90%;column-width:30em}
.wp-refs li{margin-bottom:.1em}
.wp-refs.cols2{column-count:2;column-width:auto}.wp-refs.cols3{column-count:3;column-width:auto}.wp-refs.cols1{column-width:auto}
.wp-refs .bk{font-size:85%;margin-inline-end:4px}.wp-refs .bk a{color:var(--wp-ln);font-style:italic;font-weight:bold;margin-inline-end:3px}
.wp-ambox{display:flex;align-items:center;gap:10px;border:1px solid var(--wp-bd);border-inline-start:10px solid #36c;background:var(--wp-soft);margin:0 5% 6px;padding:4px 10px;font-size:14px}
.wp-ambox .ic{font-size:26px;line-height:1;min-width:34px;text-align:center}
.wp-ambox.content{border-inline-start-color:#f28500}.wp-ambox.style{border-inline-start-color:#fc3}.wp-ambox.delete{border-inline-start-color:#b32424;background:#fee7e6}
.wp-ambox.protection{border-inline-start-color:#a2a9b1}.wp-ambox.move{border-inline-start-color:#9932cc}
.wp-dark .wp-ambox.delete{background:#3b1b1b}
.wp-qbox{border:1px solid var(--wp-bd);background:var(--wp-soft);padding:8px 12px;margin:.4em 0 .8em;width:30%;min-width:180px;font-size:88%;box-sizing:border-box}
.wp-qbox blockquote{margin:0;font-family:"Linux Libertine","Georgia","Times",serif;font-size:110%}
.wp-qbox .src{text-align:end;margin-top:6px;font-size:95%}
.al-right{float:right;clear:right;margin-inline-start:1.2em}.al-left{float:left;clear:left;margin-inline-end:1.2em}.al-center{margin-inline:auto;float:none}
[dir=rtl] .al-right{float:left;clear:left}[dir=rtl] .al-left{float:right;clear:right}
.wp .wp-qbox.al-right,.wp .wp-qbox.al-left{clear:none}
.wp-thumb{border:1px solid var(--wp-bd);background:var(--wp-soft);padding:3px;margin-top:.3em;margin-bottom:.6em;width:max-content;max-width:100%;font-size:88%}
.wp-thumb img{display:block;max-width:100%;height:auto}
.wp-thumb figcaption{padding:4px 2px;line-height:1.4}
.wp-mini{border:1px solid var(--wp-bd);background:var(--wp-soft);border-spacing:3px;font-size:88%;width:20em;margin-bottom:.6em}
.wp-mini th.t{background:#dde3f0;color:#202122;font-size:115%;padding:4px;text-align:center}
.wp-mini th{text-align:start;vertical-align:top;padding:2px 4px}.wp-mini td{padding:2px 4px;vertical-align:top}
.wp-mini td.img{text-align:center}.wp-mini img{max-width:100%;height:auto}
.wp-table caption{font-weight:bold;padding:4px}
.wp-m .al-right,.wp-m .al-left{float:none;margin-inline:auto}.wp-m .wp-qbox,.wp-m .wp-mini{width:100%}
.wp-refs .up{color:var(--wp-ln);font-weight:bold;margin-inline-end:4px}
.wp-navbox{clear:both;border:1px solid var(--wp-bd);padding:2px;margin:1em 0 0;font-size:88%;background:var(--wp-bg);text-align:center;width:100%;border-spacing:0}
.wp-navbox+.wp-navbox{margin-top:-1px}
.wp-navbox th.ttl{background:var(--wp-nav1);padding:2px 6px;font-size:114%;position:relative}
.wp-navbox th.ttl .vte{position:absolute;inset-inline-start:6px;font-size:80%;font-weight:normal;color:var(--wp-muted)}
.wp-navbox th.grp{background:var(--wp-nav2);text-align:end;padding:2px 8px;white-space:nowrap;width:1%;border-top:2px solid var(--wp-bg)}
.wp-navbox td{text-align:start;padding:2px 6px;border-top:2px solid var(--wp-bg);border-inline-start:2px solid var(--wp-bg)}
.wp-navbox tr:nth-child(odd) td{background:var(--wp-soft)}
.wp-hlist span:not(:last-child):after{content:" · ";font-weight:bold}
.wp-cats{clear:both;border:1px solid var(--wp-bd);background:var(--wp-soft);padding:5px 8px;margin-top:1em;font-size:14px}
.wp-cats a+a:before{content:" | ";color:var(--wp-muted)}
.wp-foot{clear:both;font-size:12.5px;padding:16px;margin-top:24px;border-top:1px solid var(--wp-bd2);color:var(--wp-fg)}
.wp-foot ul{list-style:none;padding:0;margin:8px 0 0;display:flex;flex-wrap:wrap;gap:4px 14px}
.wp-camp{margin-top:.6em}
@container (max-width:1020px){.wp-cols{grid-template-columns:minmax(0,1fr)}.wp-cols>nav.wp-toc,.wp-cols>div:empty{display:none}.wp-search{flex-basis:260px}}
@container (max-width:760px){.wp-search,.wp-user a{display:none}.wp-v10 .wp-frame,.wp-mono .wp-frame{grid-template-columns:minmax(0,1fr)}.wp-side{display:none}.wp-box{float:none;margin:0 auto 1em;display:table}}
/* Vector clássico (2010) e MonoBook */
.wp-v10,.wp-mono{background:#f6f6f6}
.wp-v10.wp-dark,.wp-mono.wp-dark{background:#0b0d10}
.wp-v10 .wp-frame,.wp-mono .wp-frame{display:grid;grid-template-columns:160px minmax(0,1fr)}
.wp-side{padding:8px 10px;font-size:12.5px}
.wp-side .globe{display:block;margin:4px auto 14px;text-align:center}
.wp-side h3{font-size:12px;color:var(--wp-muted);font-weight:normal;margin:12px 0 4px;border-bottom:1px solid var(--wp-bd2)}
.wp-side ul{list-style:none;margin:0;padding:0 0 0 2px}
.wp-side li{padding:2px 0}
.wp-ptools{display:flex;justify-content:flex-end;gap:12px;font-size:12px;padding:6px 14px}
.wp-v10 .wp-tabs,.wp-mono .wp-tabs{margin:0;align-items:flex-end}
.wp-v10 .wp-tabs a,.wp-mono .wp-tabs a{font-size:12.5px;padding:6px 8px 4px;background:linear-gradient(var(--wp-bg),var(--wp-soft));border:1px solid var(--wp-bd2);border-bottom:0;margin-inline-end:-1px}
.wp-v10 .wp-tabs a.sel,.wp-mono .wp-tabs a.sel{background:var(--wp-bg);border-bottom:1px solid var(--wp-bg);color:var(--wp-fg);margin-bottom:-1px}
.wp-v10 .wp-tabs span,.wp-mono .wp-tabs span{gap:0}
.wp-v10 .wp-sheet,.wp-mono .wp-sheet{background:var(--wp-bg);border:1px solid var(--wp-bd);padding:14px 22px 22px}
.wp-v10 .wp-body{font-size:14px;line-height:1.6}
.wp-v10 .wp-h1,.wp-mono .wp-h1{border:0}
.wp-v10 .wp-titlebar,.wp-mono .wp-titlebar{border-bottom:1px solid var(--wp-bd);padding-top:0}
.wp-tocbox{display:inline-block;border:1px solid var(--wp-bd);background:var(--wp-soft);padding:7px 14px;font-size:95%;margin:.5em 0}
.wp-tocbox b{display:block;text-align:center;margin-bottom:4px}
.wp-tocbox ul{list-style:none;margin:0;padding:0}
.wp-tocbox li.l3{padding-inline-start:1.5em}.wp-tocbox li.l4{padding-inline-start:3em}
.wp-tocbox .n{color:var(--wp-fg);margin-inline-end:5px}
.wp-mono{background:#f9f9f9 linear-gradient(#e3edf7,#f9f9f9 200px) no-repeat;font-size:13px}
.wp-mono .wp-sheet{border-color:#aaa;line-height:1.5}
.wp-mono .wp-body{font-size:13px}
.wp-mono .wp-side .portlet{background:var(--wp-bg);border:1px solid #aaa;padding:4px 6px;margin-bottom:8px}
.wp-mono .wp-side h3{border:0;margin:6px 0 2px;text-transform:lowercase}
.wp-mono .wp-h1,.wp-mono .wp-body h2{font-family:sans-serif}
/* Minerva (celular) */
.wp-m{font-size:16px}
.wp-m .wp-header{background:var(--wp-soft);border-bottom:1px solid var(--wp-bd2);padding:8px 12px;gap:10px}
.wp-m .wp-mbody{padding:12px 16px}
.wp-m .wp-h1{font-size:1.6em;border:0}
.wp-m .wp-short{color:var(--wp-muted);font-size:14px;margin-bottom:6px}
.wp-m .wp-micons{display:flex;gap:22px;border-top:1px solid var(--wp-bd2);border-bottom:1px solid var(--wp-bd2);padding:8px 2px;margin:6px 0 10px;color:var(--wp-muted);font-size:14px}
.wp-m .wp-box{float:none;margin:12px 0;width:100%}
.wp-m .wp-box .wbx{width:100%!important}
.wp-m .wp-body h2{font-family:"Linux Libertine","Georgia","Times",serif;font-size:1.35em;border-bottom:1px solid var(--wp-bd2);padding:6px 0}
.wp-m .wp-body h2:before{content:"⌄";font-family:sans-serif;font-size:.8em;color:var(--wp-muted)}
.wp-m .wp-mlast{border-top:1px solid var(--wp-bd2);border-bottom:1px solid var(--wp-bd2);padding:10px 2px;margin-top:20px;color:var(--wp-muted);font-size:14px;display:flex;justify-content:space-between}
.wp-m .wp-foot{border:0;text-align:center}
`;

  const S = (k, v) => t('wp.' + k, v);
  const siteOf = (a) => (blank(a.site) ? S('site') : a.site);
  const globe = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="wpg" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9aa4b1"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#wpg)" stroke="#72777d" stroke-width="1.5"/><g fill="none" stroke="#54595d" stroke-width="1.2" opacity=".75"><ellipse cx="32" cy="32" rx="12" ry="29"/><path d="M3 32h58M8 17h48M8 47h48M32 3v58"/></g><text x="32" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="bold" fill="#202122">W</text></svg>`;

  /** parágrafos: linhas em branco separam <p> */
  W.paras = function (txt) {
    if (blank(txt)) return '';
    return String(txt).split(/\n\s*\n/).map((p) => {
      const h = markup(p.trim());
      return /^<(ul|ol|table|div)/.test(h) ? h : `<p>${h}</p>`;
    }).join('');
  };

  function navboxHTML(nb, i) {
    const groups = W.lines(nb.groups).map((ln) => {
      const m = /^([^:]+):\s*(.*)$/.exec(ln);
      const label = m ? m[1] : '';
      const items = (m ? m[2] : ln).split(/\s*[·•|]\s*/).filter(Boolean);
      return { label, items };
    });
    const c = W.safeColor(nb.color);
    return `<table class="wp-navbox"${c ? ` style="--wp-nav1:${c};--wp-nav2:${W.tint(c, 0.5)}"` : ''} data-f="article.navboxes.${i}"><tr><th class="ttl" colspan="2"><span class="vte">v · t · e</span>${markup(nb.title || '')}</th></tr>${groups.map((g) => `<tr>${g.label ? `<th class="grp">${markup(g.label)}</th>` : ''}<td${g.label ? '' : ' colspan="2"'}><span class="wp-hlist">${g.items.map((x) => `<span>${markup(x)}</span>`).join('')}</span></td></tr>`).join('')}</table>`;
  }


  /* ---------- blocos extras (ambox, citação, imagem, caixa secundária, tabela) ---------- */
  const AMBOX_IC = { notice: 'ℹ️', content: '⚠️', style: '🖌️', delete: '🗑️', protection: '🔒', move: '⇄' };
  /** "a | b | c" por linha → tabela; primeira linha = cabeçalho */
  function tableRows(txt) { return W.lines(txt).map((ln) => ln.replace(/^\|/, '').split(/\s*\|\|?\s*/)); }
  function blockHTML(bk, i) {
    const f = ` data-f="article.blocks.${i}"`;
    const al = 'al-' + (bk.align || 'right');
    switch (bk.kind) {
      case 'quote':
        return `<div class="wp-qbox ${al}"${f}>${blank(bk.title) ? '' : `<b>${markup(bk.title)}</b>`}<blockquote>${W.paras(bk.text)}</blockquote>${blank(bk.source) ? '' : `<div class="src">— ${markup(bk.source)}</div>`}</div>`;
      case 'thumb': {
        const im = bk.image || {};
        if (blank(im.src)) return '';
        return `<figure class="wp-thumb ${al}"${f}><img src="${esc(W.imgURL(im.src))}" alt="${esc(im.alt || '')}" style="width:${+im.w || 220}px" crossorigin="anonymous" onerror="this.removeAttribute('crossorigin')">${blank(bk.text) && blank(im.cap) ? '' : `<figcaption>${markup(bk.text || im.cap)}</figcaption>`}</figure>`;
      }
      case 'sidebox': {
        const im = bk.image || {};
        const rows = W.lines(bk.text).map((ln) => { const m = /^([^|=]+?)\s*[|=]\s*(.*)$/.exec(ln); return m ? `<tr><th>${markup(m[1])}</th><td>${markup(m[2])}</td></tr>` : `<tr><td colspan="2" style="text-align:center">${markup(ln)}</td></tr>`; }).join('');
        return `<table class="wp-mini ${al}"${f}>${blank(bk.title) ? '' : `<tr><th colspan="2" class="t">${markup(bk.title)}</th></tr>`}${blank(im.src) ? '' : `<tr><td colspan="2" class="img"><img src="${esc(W.imgURL(im.src))}" alt="" style="width:${+im.w || 200}px">${blank(im.cap) ? '' : `<div>${markup(im.cap)}</div>`}</td></tr>`}${rows}</table>`;
      }
      case 'table': {
        const r = tableRows(bk.text);
        if (!r.length) return '';
        const num = (x) => /^[\s\d.,%+−\-–$€£¥₽R]+$/.test(x) && /\d/.test(x);
        return `<table class="wp-table"${f}>${blank(bk.title) ? '' : `<caption>${markup(bk.title)}</caption>`}<tr>${r[0].map((c) => `<th>${markup(c)}</th>`).join('')}</tr>${r.slice(1).map((row) => `<tr>${row.map((c) => `<td${num(c) ? ' class="n"' : ''}>${markup(c)}</td>`).join('')}</tr>`).join('')}</table>`;
      }
      default: {
        const st = bk.bstyle || 'notice';
        return `<div class="wp-ambox ${st}"${f}><span class="ic">${AMBOX_IC[st] || 'ℹ️'}</span><div>${blank(bk.title) ? '' : `<b>${markup(bk.title)}</b> `}${markup(bk.text)}</div></div>`;
      }
    }
  }
  const floats = (bk) => bk.kind === 'quote' || bk.kind === 'thumb' || bk.kind === 'sidebox';

  /** listas de notas/referências do contexto de citações */
  function refListHTML(list, notes, cols) {
    if (!list.length) return '';
    const cls = cols ? ` cols${Math.min(3, Math.max(1, cols))}` : '';
    return `<ol class="wp-refs${cls}"${notes ? ' type="a"' : ''}>${list.map((e) => {
      const bk = e.uses > 1 ? `<span class="bk"><span class="up">^</span>${Array.from({ length: e.uses }, (_, i) => `<a>${W.letter(i + 1)}</a>`).join('')}</span>` : e.uses === 1 ? `<span class="up">^</span>` : '';
      return `<li>${bk}${markup(e.text)}</li>`;
    }).join('')}</ol>`;
  }

  /** monta a página completa */
  W.renderPage = function (doc, boxHTML, mode) {
    if (!W._cites) return W.withCites(doc, () => W.renderPage(doc, boxHTML, mode));
    const d = doc.data, a = d.article || {}, type = W.types[doc.type];
    const site = siteOf(a);
    const title = a.title || W.plain(type.titleOf ? type.titleOf(d) : '') || t('t.' + doc.type);
    const skin = mode === 'mobile' ? 'm' : ({ vector2010: 'v10', monobook: 'mono' }[a.skin] || 'v22');
    const dark = a.page_theme === 'dark';
    // conteúdo
    const lead0 = !blank(a.lead) ? W.paras(a.lead) : `<p><b>${esc(title)}</b> — <span class="wp-ph">${esc(t('art.placeholder'))}</span></p>`;
    const secs = (a.sections || []).filter((s) => !blank(s.title) || !blank(s.text)).map((s) => ({ title: s.title, html: W.paras(s.text), lvl: s.level || 'h2' }));
    const extra = (type.article ? type.article(d) : []).map((x) => ({ title: x.title, html: x.html, lvl: x.lvl || 'h2' }));
    const all = secs.concat(extra);
    // blocos extras
    const blocks = (a.blocks || []).map((bk, i) => ({ bk, html: blockHTML(bk, i) })).filter((x) => x.html);
    const at = (place) => blocks.filter((x) => (x.bk.place || 'top') === place).map((x) => x.html).join('');
    blocks.filter((x) => x.bk.place === 'section').forEach((x) => {
      const n = Math.max(1, Math.min(all.length, +x.bk.section || 1));
      const sec = all[n - 1];
      if (!sec) return;
      sec.html = floats(x.bk) ? x.html + sec.html : sec.html + x.html;
    });
    const endBlocks = at('end');
    if (endBlocks && all.length) all[all.length - 1].html += endBlocks;
    const see = W.lines(a.see_also);
    if (see.length) all.push({ title: S('see_also'), html: `<ul>${see.map((x) => `<li>${markup(x)}</li>`).join('')}</ul>`, lvl: 'h2' });
    // notas e referências (numeradas pela ordem de uso na caixa e no texto)
    if (W._cites) {
      const R = W._cites.finish(a.show_uncited !== false);
      const cols = +a.ref_cols || 0;
      if (R.note.length) all.push({ title: blank(a.notes_title) ? S('notes') : a.notes_title, html: refListHTML(R.note, true, cols), lvl: 'h2' });
      if (R.ref.length) all.push({ title: blank(a.refs_title) ? S('references') : a.refs_title, html: refListHTML(R.ref, false, cols || (R.ref.length > 10 ? 0 : 1)), lvl: 'h2' });
    }
    const ext = W.lines(a.ext_links);
    if (!blank(d.website) && !ext.length) ext.push(`{{URL|${d.website}}}`);
    if (ext.length) all.push({ title: S('external'), html: `<ul>${ext.map((x) => `<li>${markup(/^https?:\/\/\S+$/.test(x) ? `[${x} ${x.replace(/^https?:\/\/(www\.)?/, '')}]` : x)}</li>`).join('')}</ul>`, lvl: 'h2' });
    // numeração do sumário
    const cnt = [0, 0, 0]; const toc = [];
    all.forEach((s) => {
      const L = { h2: 0, h3: 1, h4: 2 }[s.lvl] || 0;
      cnt[L]++; for (let i = L + 1; i < 3; i++) cnt[i] = 0;
      s.num = cnt.slice(0, L + 1).map((x) => x || 1).join('.');
      toc.push(`<li class="l${L + 2}"><span class="n">${s.num}</span>${esc(W.plain(s.title))}</li>`);
    });
    const showToc = a.show_toc !== false && toc.length >= 3;
    const lead = lead0 + at('lead');
    const topBlocks = at('top');
    const edit = skin === 'm' ? '' : `<span class="wp-edit">[<a>${esc(S('edit_link'))}</a>]</span>`;
    const secHTML = all.map((s) => `<${s.lvl}><span>${markup(s.title)}</span>${edit}</${s.lvl}>${s.html}`).join('\n');
    const navs = (a.navboxes || []).filter((n) => !blank(n.title) || !blank(n.groups)).map(navboxHTML).join('');
    const cats = W.lines(a.categories);
    const catHTML = cats.length ? `<div class="wp-cats">${esc(t('art.categories'))}: ${cats.map((c) => `<a>${esc(c)}</a>`).join('')}</div>` : '';
    const hats = W.lines(a.hatnote).map((h) => `<div class="wp-hat">${markup(h)}</div>`).join('') + topBlocks;
    const coords = blank(a.title_coords) ? '' : `<span class="wp-coords">${esc(S('coords'))}: <a>${esc(a.title_coords)}</a></span>`;
    const last = blank(a.last_edited) ? new Intl.DateTimeFormat(W.locale, { dateStyle: 'long' }).format(new Date()) : a.last_edited;
    const langs = +a.langs > 0 ? +a.langs : 0;
    const footLinks = S('footer_links', { site }).split('|').map((x) => `<li><a>${esc(x)}</a></li>`).join('');
    const foot = `<footer class="wp-foot"><div>${esc(S('last_edited', { d: last }))}</div><div>${esc(S('license'))}</div><ul>${footLinks}</ul></footer>`;
    const boxWrap = `<div class="wp-box">${boxHTML}</div>`;
    const cls = `wp wp-${skin}${dark ? ' wp-dark' : ''}`;
    const attrs = `class="${cls}" dir="${W.rtl ? 'rtl' : 'ltr'}" lang="${W.lang}"`;

    if (skin === 'm') {
      // Minerva: caixa logo após o primeiro parágrafo da introdução
      const i = lead.indexOf('</p>');
      const leadM = i > -1 ? lead.slice(0, i + 4) + boxWrap + lead.slice(i + 4) : boxWrap + lead;
      return `<div ${attrs}><header class="wp-header"><span class="wp-burger">☰</span><span class="wp-logo"><span class="wp-word"><b>${esc(site)}</b></span></span><span class="wp-user">🔍</span></header>
<div class="wp-mbody"><h1 class="wp-h1">${esc(title)}</h1>${blank(a.short_desc) ? '' : `<div class="wp-short">${esc(a.short_desc)}</div>`}
<div class="wp-micons"><span>文A ${langs ? esc(S('langs', { n: langs })) : esc(S('lang_btn'))}</span><span>☆</span><span>✎</span></div>
<div class="wp-body">${hats}${leadM}${secHTML}${catHTML}</div>
<div class="wp-mlast"><span>${esc(S('mobile_last', { d: last }))}</span><span>›</span></div></div>
<footer class="wp-foot"><div class="wp-serif" style="font-size:20px">${esc(site)}</div><div>${esc(S('license'))}</div></footer></div>`;
    }

    const tabs = `<div class="wp-tabs"><span><a class="sel">${esc(S('article'))}</a><a>${esc(S('talk'))}</a></span><span><a class="sel">${esc(S('read'))}</a><a>${esc(S('edit'))}</a><a>${esc(S('history'))}</a>${skin === 'v22' ? `<a>${esc(S('tools'))} ▾</a>` : ''}</span></div>`;
    const body = `<div class="wp-body">${coords}<div class="wp-tag">${esc(S('tagline', { site }))}</div>${hats}${boxWrap}${lead}${showToc && skin !== 'v22' ? `<div class="wp-tocbox"><b>${esc(S('contents'))}</b><ul>${toc.join('')}</ul></div>` : ''}${secHTML}<div style="clear:both"></div>${navs}${catHTML}</div>`;

    if (skin === 'v22') {
      return `<div ${attrs}><header class="wp-header"><span class="wp-burger">☰</span><span class="wp-logo">${globe(44)}<span class="wp-word"><b>${esc(site)}</b><small>${esc(blank(a.site_motto) ? S('motto') : a.site_motto)}</small></span></span>
<span class="wp-search"><span class="wp-search-in">🔍 ${esc(S('search', { site }))}</span><span class="wp-search-btn">${esc(S('search_btn'))}</span></span>
<span class="wp-user"><a>${esc(S('create'))}</a><a>${esc(S('login'))}</a><span>⋯</span></span></header>
<div class="wp-cols">${showToc ? `<nav class="wp-toc"><div class="wp-toc-h"><span>${esc(S('contents'))}</span><small>${esc(S('hide'))}</small></div><ul><li class="top">${esc(S('top'))}</li>${toc.join('')}</ul></nav>` : '<div></div>'}
<main><div class="wp-titlebar"><h1 class="wp-h1">${esc(title)}</h1><span class="wp-langs">文A ${langs ? esc(S('langs', { n: langs })) : esc(S('lang_btn'))} ▾</span></div>${tabs}${body}</main></div>${foot}</div>`;
    }
    // Vector 2010 e MonoBook
    const nav = (S('nav_links', { site })).split('|');
    const tools = S('tool_links').split('|');
    const portlet = (h, items) => `<div class="portlet"><h3>${esc(h)}</h3><ul>${items.map((x) => `<li><a>${esc(x)}</a></li>`).join('')}</ul></div>`;
    return `<div ${attrs}><div class="wp-ptools"><span>👤 ${esc(S('not_logged'))}</span><a>${esc(S('talk'))}</a><a>${esc(S('create'))}</a><a>${esc(S('login'))}</a></div>
<div class="wp-frame"><aside class="wp-side"><span class="globe">${globe(skin === 'mono' ? 110 : 96)}<div class="wp-word" style="align-items:center;margin-top:2px"><b style="font-size:16px">${esc(site)}</b><small>${esc(blank(a.site_motto) ? S('motto') : a.site_motto)}</small></div></span>
${portlet(S('nav_hdr'), nav)}${portlet(S('tools'), tools)}${langs ? portlet(S('languages_hdr'), [S('langs', { n: langs })]) : ''}</aside>
<main>${tabs}<div class="wp-sheet"><div class="wp-titlebar"><h1 class="wp-h1">${esc(title)}</h1></div>${body}</div></main></div>${foot}</div>`;
  };


  /** caixa + página no mesmo contexto de citações (numeração contínua) */
  W.pageHTML = function (doc, mode, dark) {
    return W.withCites(doc, () => W.renderPage(doc, W.renderBox(doc, null, { dark, noNotes: true }), mode));
  };

  /* ---------- gerador de artigo a partir dos dados ---------- */
  W.draftArticle = function (doc) {
    const type = W.types[doc.type], d = doc.data;
    const own = type.draft ? type.draft(d) : null;
    if (own) return own;
    // genérico: introdução + uma seção por cabeçalho da caixa
    const items = W.buildIR(doc);
    const name = W.plain(type.titleOf ? type.titleOf(d) : '') || t('t.' + doc.type);
    const sections = []; let cur = null; const intro = [];
    const flat = (v) => W.lines(String(v).replace(/<br\s*\/?>/gi, '\n')).map((x) => x.replace(/^[*#]\s*/, '')).join(', ');
    items.forEach((it) => {
      if (it.k === 'hdr') { cur = { level: 'h2', title: W.plain(it.text), lines: [] }; sections.push(cur); return; }
      let ln = '';
      if (it.k === 'row' && !blank(it.value)) ln = `* '''${W.plain(it.label)}''': ${flat(it.value)}`;
      else if (it.k === 'office') ln = `* '''${it.text}'''${blank(it.sub) ? '' : ' — ' + it.sub}`;
      if (!ln) return;
      (cur ? cur.lines : intro).push(ln);
    });
    if (intro.length) sections.unshift({ level: 'h2', title: t('gen.overview'), lines: intro });
    return {
      lead: t('gen.lead', { name, type: t('t.' + doc.type).toLowerCase() }),
      sections: sections.filter((x) => x.lines.length).map((x) => ({ level: x.level, title: x.title, text: x.lines.join('\n') })),
      blocks: [], notes: [], navboxes: [], categories: t('t.' + doc.type)
    };
  };
  /** aplica o rascunho ao documento (substitui introdução, seções, blocos, navboxes e categorias) */
  W.applyDraft = function (doc, r) {
    const d = doc.data; const a = d.article = d.article || {};
    const withId = (arr) => (arr || []).map((x) => Object.assign({ _id: W.uid() }, x));
    a.lead = r.lead || '';
    a.sections = withId(r.sections);
    a.blocks = withId(r.blocks);
    if (r.navboxes && r.navboxes.length) a.navboxes = withId(r.navboxes.map((n) => Object.assign({ color: '' }, n)));
    if (!blank(r.categories)) a.categories = r.categories;
    if (r.notes && r.notes.length) {
      d.notes = (d.notes || []).filter((n) => !r.notes.some((x) => x.key && x.key === n.key)).concat(withId(r.notes));
    }
    if (r.extra) Object.assign(a, r.extra);
  };

  /* ---------- artigo completo em wikitexto ---------- */
  W.articleWiki = function (doc) {
    const d = doc.data, a = d.article || {}, type = W.types[doc.type];
    const explicit = (d.notes || []).filter((n) => !blank(n.text));
    const find = (k) => explicit.find((n) => String(n.key || '').trim() === k) || (/^\d+$/.test(k) ? explicit[+k - 1] : null);
    const used = new Set(); let hasNote = false, hasRef = false;
    /** {{ref|k}} e [^k] → <ref name> / {{efn}} reais */
    const conv = (txt) => String(txt || '').replace(W.REF_RE, (m, selfName, name, body, tpl, arg, caret) => {
      if (tpl && tpl.toLowerCase() === 'efn') { hasNote = true; return m; }
      if (!tpl && !caret) { hasRef = true; return m; }
      const k = String(caret || arg || '').trim(); const ex = find(k);
      const nm = String((ex && ex.key) || k).replace(/"/g, '');
      if (!ex) { hasRef = true; return `<ref name="${nm}" />`; }
      const note = ex.kind === 'note';
      if (note) hasNote = true; else hasRef = true;
      const first = !used.has(nm); used.add(nm);
      if (note) return first ? `{{efn|name=${nm}|${ex.text}}}` : `{{efn|name=${nm}}}`;
      return first ? `<ref name="${nm}">${ex.text}</ref>` : `<ref name="${nm}" />`;
    });
    const out = [];
    if (!blank(a.short_desc)) out.push(`{{Short description|${a.short_desc}}}`);
    W.lines(a.hatnote).forEach((h) => out.push(`{{Hatnote|${conv(h)}}}`));
    const bw = (bk) => {
      const al = bk.align || 'right';
      switch (bk.kind) {
        case 'quote': return `{{Quote box\n| title = ${bk.title || ''}\n| quote = ${conv(bk.text)}\n| source = ${conv(bk.source || '')}\n| align = ${al}\n| width = 30%\n}}`;
        case 'thumb': { const im = bk.image || {}; const f = W.wikiImg(im) || 'Example.jpg'; return `[[File:${f}|thumb|${al === 'center' ? 'center|' : al === 'left' ? 'left|' : ''}${im.w ? im.w + 'px|' : ''}${conv(bk.text || im.cap || '')}]]`; }
        case 'sidebox': {
          const rows = W.lines(bk.text).map((ln, i) => { const m = /^([^|=]+?)\s*[|=]\s*(.*)$/.exec(ln); return m ? `| label${i + 1} = ${m[1]}\n| data${i + 1} = ${conv(m[2])}` : `| data${i + 1} = ${conv(ln)}`; });
          const im = bk.image || {};
          return `{{Infobox\n| title = ${bk.title || ''}${W.wikiImg(im) ? `\n| image = [[File:${W.wikiImg(im)}|${im.w || 200}px]]\n| caption = ${im.cap || ''}` : ''}\n${rows.join('\n')}\n}}`;
        }
        case 'table': {
          const r = tableRows(bk.text); if (!r.length) return '';
          return `{| class="wikitable"${blank(bk.title) ? '' : `\n|+ ${conv(bk.title)}`}\n! ${r[0].join(' !! ')}\n${r.slice(1).map((row) => `|-\n| ${row.map(conv).join(' || ')}`).join('\n')}\n|}`;
        }
        default: return `{{Ambox\n| type = ${bk.bstyle || 'notice'}\n| text = ${blank(bk.title) ? '' : `'''${bk.title}''' `}${conv(bk.text)}\n}}`;
      }
    };
    const blocks = a.blocks || [];
    blocks.filter((bk) => (bk.place || 'top') === 'top').forEach((bk) => out.push(bw(bk)));
    const box = type.wiki ? type.wiki(d) : W.wikiUniversal(doc);
    out.push(conv(box));
    out.push(blank(a.lead) ? `'''${W.plain(type.titleOf ? type.titleOf(d) : '') || a.title || ''}'''` : conv(a.lead));
    blocks.filter((bk) => bk.place === 'lead').forEach((bk) => out.push(bw(bk)));
    const secs = (a.sections || []).filter((s) => !blank(s.title) || !blank(s.text));
    const eq = (lvl) => '='.repeat({ h2: 2, h3: 3, h4: 4 }[lvl] || 2);
    secs.forEach((s, i) => {
      const mine = blocks.filter((bk) => bk.place === 'section' && Math.max(1, +bk.section || 1) === i + 1);
      out.push(`${eq(s.level)} ${s.title || ''} ${eq(s.level)}`);
      mine.filter(floats).forEach((bk) => out.push(bw(bk)));
      if (!blank(s.text)) out.push(conv(s.text));
      mine.filter((bk) => !floats(bk)).forEach((bk) => out.push(bw(bk)));
    });
    blocks.filter((bk) => bk.place === 'end').forEach((bk) => out.push(bw(bk)));
    const see = W.lines(a.see_also);
    if (see.length) out.push(`== ${t('wp.see_also')} ==\n${see.map((x) => '* ' + conv(x)).join('\n')}`);
    const uncited = a.show_uncited !== false ? explicit.filter((n) => !used.has(String(n.key || '').trim()) && !used.has(String(explicit.indexOf(n) + 1))) : [];
    const cols = +a.ref_cols > 1 ? `|${+a.ref_cols}` : '';
    if (hasNote || uncited.some((n) => n.kind === 'note')) out.push(`== ${blank(a.notes_title) ? t('wp.notes') : a.notes_title} ==\n{{Notelist${cols}}}${uncited.filter((n) => n.kind === 'note').map((n) => '\n* ' + n.text).join('')}`);
    if (hasRef || uncited.some((n) => n.kind !== 'note')) out.push(`== ${blank(a.refs_title) ? t('wp.references') : a.refs_title} ==\n{{Reflist${cols}}}${uncited.filter((n) => n.kind !== 'note').map((n) => '\n* ' + n.text).join('')}`);
    const ext = W.lines(a.ext_links);
    if (!blank(d.website) && !ext.length) ext.push(`{{Official website|${d.website}}}`);
    if (ext.length) out.push(`== ${t('wp.external')} ==\n${ext.map((x) => '* ' + (/^https?:\/\/\S+$/.test(x) ? `[${x} ${x.replace(/^https?:\/\/(www\.)?/, '')}]` : x)).join('\n')}`);
    (a.navboxes || []).filter((n) => !blank(n.title) || !blank(n.groups)).forEach((nb) => {
      const g = W.lines(nb.groups).map((ln, i) => { const m = /^([^:]+):\s*(.*)$/.exec(ln); const items = (m ? m[2] : ln).split(/\s*[·•|]\s*/).filter(Boolean).map((x) => '* ' + x).join('\n'); return `| group${i + 1} = ${m ? m[1] : ''}\n| list${i + 1} =\n${items}`; });
      out.push(`{{Navbox\n| name = ${W.plain(nb.title || '')}\n| title = ${nb.title || ''}\n${g.join('\n')}\n}}`);
    });
    W.lines(a.categories).forEach((c, i) => { if (!i) out.push(''); out[out.length - 1] += (i ? '\n' : '') + `[[Category:${c}]]`; });
    return W.wikiFlags(out.filter((x) => x !== '').join('\n\n').replace(/\n{3,}/g, '\n\n') + '\n');
  };

  /* compatibilidade com chamadas antigas */
  W.renderArticle = (doc, box) => W.renderPage(doc, box, 'desktop');
})();
