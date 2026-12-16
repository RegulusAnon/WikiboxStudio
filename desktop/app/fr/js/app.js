/* WikiBox Studio — aplicação: layout, barra de ferramentas, prévia, documentos e atalhos */
(function () {
  'use strict';
  const W = window.WBS; const { t, esc, $, $$ } = W;

  const app = (W.app = {
    doc: null,
    hist: new W.History(),
    mode: 'box', zoom: 100,

    init() {
      document.title = 'WikiBox Studio';
      W.ls.set('wbs.lang', W.lang);
      W.$$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
      W.$$('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute('aria-label', t(el.dataset.i18nTitle)); });
      W.$$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
      const st = document.createElement('style'); st.id = 'wbx-css'; st.textContent = W.BOX_CSS + W.PAGE_CSS; document.head.appendChild(st);
      this.editor = new W.Editor($('#editor'), this);
      this.buildSide(); this.buildLang(); this.bind();
      const pr = W.store.prefs(); this.mode = pr.mode || 'box'; this.zoom = pr.zoom || 100;
      this.applyTheme(W.store.theme());
      const qType = new URLSearchParams(location.search).get('type');
      const hashType = (/type=(\w+)/.exec(location.hash) || [])[1];
      this.loadType(W.types[qType] ? qType : W.types[hashType] ? hashType : W.store.lastType());
      if (/^#[jz]=/.test(location.hash)) {
        W.store.readLink(location.hash).then((doc) => {
          if (doc) { W.store.save(doc); this.open(doc); W.toast(t('ui.link_loaded')); }
          history.replaceState(null, '', location.pathname + location.search);
        }).catch(() => W.toast(t('ui.link_bad'), 'err'));
      }
    },

    /* ---------- tipos e documentos ---------- */
    buildSide() {
      $('#side').innerHTML = W.order.map((k) => `<button class="side-it" data-type="${k}" aria-label="${esc(t('t.' + k))}" title="${esc(t('td.' + k))}"><span class="side-ic" aria-hidden="true">${W.types[k].icon}</span><span class="side-l">${esc(t('t.' + k))}</span><span class="side-n"></span></button>`).join('');
    },
    updateSide() {
      const idx = W.store.index(); const n = {};
      idx.forEach((x) => { n[x.type] = (n[x.type] || 0) + 1; });
      $$('.side-it').forEach((b) => { b.classList.toggle('on', b.dataset.type === this.doc.type); b.setAttribute('aria-current', b.dataset.type === this.doc.type ? 'page' : 'false'); b.querySelector('.side-n').textContent = n[b.dataset.type] || ''; });
    },
    loadType(type) {
      if (!W.types[type]) type = 'person';
      const id = W.store.currentId(type);
      let doc = id && W.store.load(id);
      if (!doc) {
        const ex = W.types[type].examples && W.types[type].examples[0];
        doc = W.store.create(type, ex ? ex.data() : {});
        W.store.save(doc);
      }
      this.open(doc);
    },
    open(doc) {
      if (this.doc) this.flush();
      this.doc = doc;
      W.store.setCurrent(doc.type, doc.id);
      this.hist.reset(JSON.stringify(doc.data));
      const label = t('t.' + doc.type);
      const description = t('td.' + doc.type);
      document.title = 'WikiBox ' + label + ' · Studio';
      $('.brand b').textContent = label;
      $('.brand small').textContent = description;
      $('.brand').title = description;
      $('#typeTitle').textContent = label;
      $('#typeDesc').textContent = t('td.' + doc.type);
      this.editor.openItems.clear();
      this.editor.render();
      this.syncTitle(); this.renderPreview(); this.updateSide(); this.updateUndo();
      document.body.dataset.type = doc.type;
    },
    syncTitle() { const i = $('#docTitle'); i.value = this.doc.title || ''; i.placeholder = W.store.titleOf(Object.assign({}, this.doc, { title: '' })); },
    openSecs() { const p = W.store.prefs().secs || {}; return p[this.doc.type] || null; },
    secOpen(id, open) {
      const all = W.store.prefs().secs || {};
      let cur = all[this.doc.type] || W.$$('.sec[open]', $('#editor')).map((s) => s.dataset.sec);
      cur = cur.filter((x) => x !== id); if (open) cur.push(id);
      all[this.doc.type] = cur; W.store.prefs({ secs: all });
    },

    /* ---------- edição ---------- */
    set(path, v) { W.set(this.doc.data, path, v); this.schedule(); this.commitSoon(); },
    structural() { this.editor.render(); this.schedule(true); this.commit(); },
    schedule(now) {
      cancelAnimationFrame(this._raf);
      this._raf = requestAnimationFrame(() => { this.renderPreview(); });
      this.saveSoon();
      if (now) this.flush();
    },
    saveSoon: W.debounce(function () { app.flush(); }, 500),
    flush() { if (this.doc) { W.store.save(this.doc); this.updateSide(); this.syncTitlePh(); } },
    syncTitlePh() { $('#docTitle').placeholder = W.store.titleOf(Object.assign({}, this.doc, { title: '' })); },
    commitSoon: W.debounce(function () { app.commit(); }, 700),
    commit() { this.hist.push(JSON.stringify(this.doc.data)); this.updateUndo(); },
    undo() { const s = this.hist.undo(); if (s) this.restore(s); },
    redo() { const s = this.hist.redo(); if (s) this.restore(s); },
    restore(s) { this.doc.data = JSON.parse(s); this.editor.render(); this.renderPreview(); this.flush(); this.updateUndo(); },
    updateUndo() { $('#bUndo').disabled = !this.hist.canUndo(); $('#bRedo').disabled = !this.hist.canRedo(); },

    /* ---------- prévia ---------- */
    renderPreview() {
      const pv = $('#preview');
      const dark = this.mode !== 'box' && (this.doc.data.article || {}).page_theme === 'dark';
      let html;
      try {
        html = this.mode === 'box' ? `<div class="pv-box">${W.renderBox(this.doc, null, { dark })}</div>` : `<div class="pv-page ${this.mode}">${W.pageHTML(this.doc, this.mode === 'mobile' ? 'mobile' : 'desktop', dark)}</div>`;
      } catch (e) { console.error(e); html = `<p class="err">${esc(String(e && e.stack || e))}</p>`; }
      pv.innerHTML = `<div class="pv-zoom" style="zoom:${this.zoom / 100}">${html}</div>`;
      $$('.seg [data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === this.mode));
      $('#zoomV').textContent = this.zoom + '%';
    },
    /** ações de botões do editor (p.ex. gerar artigo) */
    async runAction(k) {
      if (k === 'gen_article') {
        const a = this.doc.data.article || {};
        const has = !W.blank(a.lead) || (a.sections || []).some((x) => !W.blank(x.text));
        if (has && !(await W.confirm(t('gen.confirm'), t('gen.replace')))) return;
        W.applyDraft(this.doc, W.draftArticle(this.doc));
        this.structural();
        if (this.mode === 'box') this.setMode('article');
        W.toast(t('gen.done'));
      }
    },
    setMode(m) { this.mode = m; W.store.prefs({ mode: m }); this.renderPreview(); },
    setZoom(z) { this.zoom = Math.max(50, Math.min(200, z)); W.store.prefs({ zoom: this.zoom }); this.renderPreview(); },

    /* ---------- ações ---------- */
    newDoc() {
      const doc = W.store.create(this.doc.type, {}); W.store.save(doc); this.open(doc);
      W.toast(t('ui.created'));
    },
    examplesMenu(anchor) {
      const ty = W.types[this.doc.type];
      W.menu(anchor, (ty.examples || []).map((ex) => {
        const data = ex.data();
        return { icon: ty.icon, label: (W.plain(ty.titleOf(data)) || ex.id) + (ex.fan ? ' — ' + t('ex.fan') : ''), act: () => { const doc = W.store.create(this.doc.type, data); W.store.save(doc); this.open(doc); } };
      }).concat(['-', { icon: '＋', label: t('ui.blank'), act: () => this.newDoc() }]));
    },
    async importFile(file) {
      file = file || await W.openFile('.json,application/json');
      if (!file) return;
      try {
        const docs = W.store.parse(await W.readText(file));
        if (!docs.length) throw new Error('empty');
        docs.forEach((d) => W.store.save(d));
        this.open(docs[0]);
        W.toast(t('ui.imported', { n: docs.length }));
      } catch (e) { console.error(e); W.toast(t('ui.import_bad'), 'err'); }
    },
    async share() {
      this.flush();
      try {
        const url = await W.store.shareLink(this.doc);
        await W.copy(url);
        if (url.length > 8000) W.toast(t('ui.link_long'), 'warn');
      } catch (e) { W.toast(t('ui.link_bad'), 'err'); }
    },
    docsDialog() {
      const body = W.h(`<div class="docs"><div class="docs-bar"><input class="inp" type="search" placeholder="${esc(t('ui.search'))}" id="dq"><label class="chk"><input type="checkbox" id="donly" checked> ${esc(t('ui.only_type', { t: t('t.' + this.doc.type) }))}</label></div><div class="docs-list"></div>
        <div class="row-btns"><button class="btn" data-a="import">⬆ ${esc(t('ui.import'))}</button><button class="btn" data-a="backup">⬇ ${esc(t('ex.json_all'))}</button></div></div>`);
      const list = body.querySelector('.docs-list');
      const draw = () => {
        const q = body.querySelector('#dq').value.toLowerCase(), only = body.querySelector('#donly').checked;
        const idx = W.store.index().filter((x) => (!only || x.type === this.doc.type) && (!q || (x.title || '').toLowerCase().includes(q)));
        const df = new Intl.DateTimeFormat(W.locale, { dateStyle: 'medium', timeStyle: 'short' });
        list.innerHTML = idx.length ? idx.map((x) => `<div class="doc-it${x.id === this.doc.id ? ' cur' : ''}" data-id="${x.id}"><span class="doc-ic">${W.types[x.type] ? W.types[x.type].icon : '?'}</span><button class="doc-open" data-a="open"><b>${esc(x.title)}</b><small>${esc(t('t.' + x.type))} · ${df.format(new Date(x.updated))}</small></button>
          <span class="doc-acts"><button class="icon-btn sm" data-a="rename" title="${esc(t('ui.rename'))}">✎</button><button class="icon-btn sm" data-a="dup" title="${esc(t('ui.dup'))}">⧉</button><button class="icon-btn sm" data-a="dl" title="JSON">⬇</button><button class="icon-btn sm danger" data-a="del" title="${esc(t('ui.delete'))}">✕</button></span></div>`).join('') : `<p class="muted">${esc(t('ui.no_docs'))}</p>`;
      };
      body.addEventListener('input', draw);
      const m = W.modal({ title: t('ui.docs'), body, wide: true });
      body.addEventListener('click', async (e) => {
        const a = e.target.closest('[data-a]'); if (!a) return;
        const it = a.closest('.doc-it'); const id = it && it.dataset.id;
        const act = a.dataset.a;
        if (act === 'import') { m.close(); this.importFile(); return; }
        if (act === 'backup') { W.saveFile('wikibox-studio-backup-' + new Date().toISOString().slice(0, 10) + '.json', W.store.exportAll(), 'application/json'); return; }
        const doc = W.store.load(id); if (!doc) return;
        if (act === 'open') { m.close(); this.open(doc); }
        if (act === 'rename') { const n = await W.prompt(t('ui.rename'), W.store.titleOf(doc)); if (n != null) { doc.title = n; W.store.save(doc); if (doc.id === this.doc.id) { this.doc.title = n; this.syncTitle(); } draw(); } }
        if (act === 'dup') { const c = W.store.create(doc.type, W.clone(doc.data), (doc.title || W.store.titleOf(doc)) + ' (2)'); W.store.save(c); draw(); }
        if (act === 'dl') W.saveFile(W.slug(W.store.titleOf(doc)) + '.wikibox.json', W.store.exportDoc(doc), 'application/json');
        if (act === 'del') {
          if (!(await W.confirm(t('ui.del_q', { n: W.store.titleOf(doc) }), t('ui.delete'), true))) return;
          W.store.remove(id);
          if (id === this.doc.id) { this.doc = null; this.loadType(doc.type); }
          draw(); this.updateSide();
        }
      });
      draw();
    },
    applyTheme(v) {
      W.store.theme(v);
      const dark = v === 'dark' || (v === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      const b = $('#bTheme'); b.textContent = { auto: '🌓', light: '☀️', dark: '🌙' }[v]; b.title = t('ui.theme') + ': ' + t('ui.theme_' + v);
    },
    buildLang() {
      const s = $('#lang');
      s.innerHTML = W.LANGS.map(([c, n]) => `<option value="${c}"${c === W.lang ? ' selected' : ''}>${n}</option>`).join('');
      s.onchange = () => { this.flush(); W.ls.set('wbs.lang', s.value); location.href = '../' + s.value + '/index.html' + location.search; };
    },
    help() {
      W.modal({ title: t('ui.help'), wide: true, body: `<div class="help">${t('help.html')}</div>` });
    },

    bind() {
      $('#side').onclick = (e) => { const b = e.target.closest('[data-type]'); if (b) { this.flush(); this.loadType(b.dataset.type); document.body.classList.remove('side-open'); } };
      $('#bNew').onclick = () => this.newDoc();
      $('#bEx').onclick = (e) => this.examplesMenu(e.currentTarget);
      $('#bDocs').onclick = () => this.docsDialog();
      $('#bUndo').onclick = () => this.undo();
      $('#bRedo').onclick = () => this.redo();
      $('#bImport').onclick = () => this.importFile();
      $('#bExport').onclick = (e) => W.menu(e.currentTarget, ['html', 'page', 'md', 'png', 'json', 'wiki', 'wikiu'].map((k) => ({ label: t('ex.' + k), icon: { html: '</>', page: '📄', md: 'M↓', png: '🖼', json: '{ }', wiki: 'W', wikiu: 'W' }[k], act: () => W.openExport(this, k) })));
      $('#bShare').onclick = () => this.share();
      $('#bTheme').onclick = () => { const c = W.store.theme(); this.applyTheme(c === 'auto' ? 'light' : c === 'light' ? 'dark' : 'auto'); };
      $('#bHelp').onclick = () => this.help();
      $('#bMenu').onclick = () => document.body.classList.toggle('side-open');
      $('#docTitle').oninput = (e) => { this.doc.title = e.target.value; this.saveSoon(); };
      $('#fsearch').oninput = (e) => this.editor.filter(e.target.value);
      $$('.seg [data-mode]').forEach((b) => { b.onclick = () => this.setMode(b.dataset.mode); });
      $('#zIn').onclick = () => this.setZoom(this.zoom + 10);
      $('#zOut').onclick = () => this.setZoom(this.zoom - 10);
      $('#zoomV').onclick = () => this.setZoom(100);
      $('#bQuickPng').onclick = () => W.openExport(this, 'png');
      $('#preview').addEventListener('click', (e) => {
        if (e.target.closest('a.ext') || e.target.closest('summary')) return;
        const f = e.target.closest('[data-f]'); if (!f) return;
        e.preventDefault();
        document.body.dataset.view = 'edit';
        this.editor.jump(f.dataset.f);
      });
      $('#preview').addEventListener('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); this.setZoom(this.zoom + (e.deltaY < 0 ? 10 : -10)); } }, { passive: false });
      $$('.mtabs [data-view]').forEach((b) => { b.onclick = () => { document.body.dataset.view = b.dataset.view; $$('.mtabs [data-view]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
      document.addEventListener('keydown', (e) => {
        const mod = e.ctrlKey || e.metaKey; if (!mod) return;
        const k = e.key.toLowerCase();
        const inText = /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== 'checkbox';
        if (k === 'z' && !e.shiftKey && !inText) { e.preventDefault(); this.undo(); }
        else if ((k === 'y' || (k === 'z' && e.shiftKey)) && !inText) { e.preventDefault(); this.redo(); }
        else if (k === 's') { e.preventDefault(); this.flush(); W.saveFile(W.slug(W.store.titleOf(this.doc)) + '.wikibox.json', W.store.exportDoc(this.doc), 'application/json'); }
        else if (k === 'o') { e.preventDefault(); this.importFile(); }
        else if (k === 'e') { e.preventDefault(); W.openExport(this); }
      });
      document.addEventListener('dragover', (e) => { if (e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files')) e.preventDefault(); });
      document.addEventListener('drop', (e) => {
        const f = e.dataTransfer && e.dataTransfer.files[0];
        if (f && /json/.test(f.type + f.name) && !e.target.closest('.drop')) { e.preventDefault(); this.importFile(f); }
      });
      window.addEventListener('beforeunload', () => this.flush());
      document.addEventListener('visibilitychange', () => { if (document.hidden) this.flush(); });
      if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (W.store.theme() === 'auto') this.applyTheme('auto'); });
      window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith('wbs.index')) this.updateSide(); });
    }
  });

  document.addEventListener('DOMContentLoaded', () => app.init());
})();
