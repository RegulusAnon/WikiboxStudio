/* WikiBox Studio — exportação: HTML, Markdown, wikitexto, PNG e JSON */
(function () {
  'use strict';
  const W = window.WBS; const { t, esc } = W;

  W.exportHTML = function (doc, full) {
    const box = W.renderBox(doc).replace(/ data-f="[^"]*"/g, '').replace(/ onerror="[^"]*"/g, '').replace(/ crossorigin="anonymous"/g, '');
    const css = W.BOX_CSS.trim().replace(/\n/g, '');
    if (!full) return `<style>${css}</style>\n${box}\n`;
    const title = W.esc(W.store.titleOf(doc));
    return `<!DOCTYPE html>\n<html lang="${W.lang}" dir="${W.rtl ? 'rtl' : 'ltr'}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${title}</title>\n<style>body{margin:24px;background:#fff}${css}</style>\n</head>\n<body>\n${box}\n<!-- WikiBox Studio -->\n</body>\n</html>\n`;
  };
  W.exportPage = function (doc, mode) {
    const dark = (doc.data.article || {}).page_theme === 'dark';
    const page = W.pageHTML(doc, mode, dark).replace(/ data-f="[^"]*"/g, '').replace(/ onerror="[^"]*"/g, '').replace(/ crossorigin="anonymous"/g, '');
    const title = W.esc(W.store.titleOf(doc));
    const css = (W.BOX_CSS + W.PAGE_CSS).trim().replace(/\n/g, '');
    return `<!DOCTYPE html>\n<html lang="${W.lang}" dir="${W.rtl ? 'rtl' : 'ltr'}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${title}</title>\n<style>body{margin:0}${css}${mode === 'mobile' ? '.wp{max-width:480px;margin:auto}' : ''}</style>\n</head>\n<body>\n${page}\n</body>\n</html>\n`;
  };
  W.exportMD = (doc) => W.renderMD(doc);
  W.exportWiki = (doc) => { const ty = W.types[doc.type]; W._renderDoc = doc; try { return W.wikiFlags(ty.wiki ? ty.wiki(doc.data) : W.wikiUniversal(doc)); } finally { W._renderDoc = null; } };

  /** PNG com html2canvas (copiado localmente em vendor/) */
  W.renderPNG = async function (doc, o) {
    o = Object.assign({ scale: 2, bg: 'white', margin: 0 }, o);
    if (!window.html2canvas) throw new Error('html2canvas');
    const host = W.h(`<div style="position:fixed;left:-20000px;top:0;padding:${+o.margin || 0}px;background:${o.bg === 'transparent' ? 'transparent' : o.bg === 'dark' ? '#101418' : '#ffffff'};display:inline-block"></div>`);
    const pageDark = (doc.data.article || {}).page_theme === 'dark';
    if (o.target === 'article' || o.target === 'mobile') {
      host.style.width = o.target === 'mobile' ? '400px' : '1200px';
      host.style.padding = '0';
      host.innerHTML = W.pageHTML(doc, o.target === 'mobile' ? 'mobile' : 'desktop', pageDark);
    } else host.innerHTML = W.renderBox(doc);
    document.body.appendChild(host);
    const box = host.firstElementChild;
    W.$$('details', box).forEach((d) => { if (o.expand) d.open = true; });
    await Promise.all(W.$$('img', host).map((im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; setTimeout(r, 4000); }))));
    try {
      const canvas = await window.html2canvas(host, { scale: +o.scale || 2, backgroundColor: o.bg === 'transparent' ? null : o.bg === 'dark' ? '#101418' : '#ffffff', useCORS: true, allowTaint: false, logging: false });
      return await new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('toBlob'))), 'image/png'));
    } finally { host.remove(); }
  };

  W.openExport = function (app, start) {
    const doc = app.doc; const name = W.slug(W.store.titleOf(doc));
    const tabs = ['html', 'page', 'md', 'wiki', 'wikiu', 'artwiki', 'png', 'json'];
    const body = W.h(`<div class="export"><div class="tabs" role="tablist">${tabs.map((x) => `<button role="tab" data-tab="${x}">${esc(t('ex.' + x))}</button>`).join('')}</div><div class="ex-pane"></div></div>`);
    const pane = body.querySelector('.ex-pane');
    const prefs = W.store.prefs();
    const textPane = (txt, file, mime, note) => {
      pane.innerHTML = `${note ? `<p class="hint">${esc(note)}</p>` : ''}<textarea class="inp code" rows="16" readonly spellcheck="false"></textarea>
        <div class="row-btns"><button class="btn primary" data-a="copy">⧉ ${esc(t('ui.copy'))}</button><button class="btn" data-a="dl">⬇ ${esc(t('ui.download'))} <small>${esc(file.split('.').pop())}</small></button>${mime === 'text/html' ? `<button class="btn" data-a="dlfull">⬇ ${esc(t('ex.fullpage'))}</button>` : ''}</div>`;
      const ta = pane.querySelector('textarea'); ta.value = txt;
      pane.onclick = (e) => {
        const a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'copy') W.copy(ta.value);
        if (a.dataset.a === 'dl') W.saveFile(file, ta.value, mime);
        if (a.dataset.a === 'dlfull') W.saveFile(name + '.html', W.exportHTML(doc, true), 'text/html');
      };
    };
    function show(tab) {
      W.$$('[data-tab]', body).forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
      pane.onclick = null;
      if (tab === 'html') textPane(W.exportHTML(doc, false), name + '-box.html', 'text/html', t('ex.html_h'));
      else if (tab === 'page') {
        textPane(W.exportPage(doc, 'desktop'), name + '-page.html', 'text/html', t('ex.page_h'));
        const row = pane.querySelector('.row-btns');
        const fb = pane.querySelector('[data-a=dlfull]'); if (fb) fb.remove();
        row.insertAdjacentHTML('beforeend', `<button class="btn" data-a="dlm">⬇ ${esc(t('ex.page_mobile'))}</button>`);
        const prev = pane.onclick;
        pane.onclick = (e) => { const a = e.target.closest('[data-a]'); if (a && a.dataset.a === 'dlm') return W.saveFile(name + '-mobile.html', W.exportPage(doc, 'mobile'), 'text/html'); if (a && a.dataset.a === 'dlfull') return; return prev(e); };
      }
      else if (tab === 'md') textPane(W.exportMD(doc), name + '.md', 'text/markdown', t('ex.md_h'));
      else if (tab === 'wiki') textPane(W.exportWiki(doc), name + '.wiki.txt', 'text/plain', t('ex.wiki_h'));
      else if (tab === 'artwiki') textPane(W.articleWiki(doc), name + '.article.wiki.txt', 'text/plain', t('ex.artwiki_h'));
      else if (tab === 'wikiu') textPane(W.wikiFlags(W.wikiUniversal(doc)), name + '.infobox.txt', 'text/plain', t('ex.wikiu_h'));
      else if (tab === 'json') {
        pane.innerHTML = `<p class="hint">${esc(t('ex.json_h'))}</p><div class="row-btns"><button class="btn primary" data-a="one">⬇ ${esc(t('ex.json_one'))}</button><button class="btn" data-a="all">⬇ ${esc(t('ex.json_all'))}</button><button class="btn" data-a="copy">⧉ ${esc(t('ui.copy'))}</button></div>`;
        pane.onclick = (e) => {
          const a = e.target.closest('[data-a]'); if (!a) return;
          if (a.dataset.a === 'one') W.saveFile(name + '.wikibox.json', W.store.exportDoc(doc), 'application/json');
          if (a.dataset.a === 'all') W.saveFile('wikibox-studio-backup-' + new Date().toISOString().slice(0, 10) + '.json', W.store.exportAll(), 'application/json');
          if (a.dataset.a === 'copy') W.copy(W.store.exportDoc(doc));
        };
      } else if (tab === 'png') {
        const p = Object.assign({ scale: 2, bg: 'white', margin: 0, expand: true, target: 'box' }, prefs.png);
        pane.innerHTML = `<div class="grid2">
          <label class="lbl">${esc(t('ex.target'))}<select class="inp" data-k="target">${['box', 'article', 'mobile'].map((s) => `<option value="${s}"${p.target === s ? ' selected' : ''}>${esc(t('ex.target_' + s))}</option>`).join('')}</select></label>
          <label class="lbl">${esc(t('ex.scale'))}<select class="inp" data-k="scale">${[1, 2, 3, 4].map((s) => `<option value="${s}"${+p.scale === s ? ' selected' : ''}>${s}×</option>`).join('')}</select></label>
          <label class="lbl">${esc(t('ex.bg'))}<select class="inp" data-k="bg">${['white', 'transparent', 'dark'].map((s) => `<option value="${s}"${p.bg === s ? ' selected' : ''}>${esc(t('ex.bg_' + s))}</option>`).join('')}</select></label>
          <label class="lbl">${esc(t('ex.margin'))}<input class="inp" type="number" min="0" max="200" data-k="margin" value="${+p.margin || 0}"></label>
          <label class="chk"><input type="checkbox" data-k="expand"${p.expand ? ' checked' : ''}> ${esc(t('ex.expand'))}</label></div>
          <div class="png-prev"><span class="muted">…</span></div>
          <p class="hint">${esc(t('ex.png_h'))}</p>
          <div class="row-btns"><button class="btn primary" data-a="dl">⬇ ${esc(t('ex.png_dl'))}</button><button class="btn" data-a="clip">⧉ ${esc(t('ex.png_copy'))}</button></div>`;
        let blob = null; const prevBox = pane.querySelector('.png-prev');
        const gen = async () => {
          prevBox.innerHTML = `<span class="muted">${esc(t('ex.rendering'))}</span>`;
          try { blob = await W.renderPNG(doc, p); const u = URL.createObjectURL(blob); prevBox.innerHTML = `<img src="${u}" alt="PNG"><small class="muted">${Math.round(blob.size / 1024)} KB</small>`; }
          catch (err) { console.error(err); blob = null; prevBox.innerHTML = `<span class="err">${esc(t('ex.png_err'))}</span>`; }
        };
        pane.onchange = (e) => { const k = e.target.dataset.k; if (!k) return; p[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; W.store.prefs({ png: p }); gen(); };
        pane.onclick = async (e) => {
          const a = e.target.closest('[data-a]'); if (!a) return;
          if (!blob) await gen(); if (!blob) return;
          if (a.dataset.a === 'dl') W.saveFile(name + '.png', blob, 'image/png');
          if (a.dataset.a === 'clip') {
            try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); W.toast(t('ui.copied')); } catch (err) { W.toast(t('ui.copy_fail'), 'err'); }
          }
        };
        gen();
      }
    }
    body.querySelector('.tabs').onclick = (e) => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); };
    W.modal({ title: t('ex.title'), body, wide: true, onOpen: () => show(start || 'html') });
  };
})();
