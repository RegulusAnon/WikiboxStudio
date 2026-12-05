/* WikiBox Studio — bandeiras por item (pacotes do wikiboxmileditor) e seletor de bandeiras */
(function () {
  'use strict';
  const W = window.WBS; const { t, esc } = W;

  /* Chaves de bandeira:
     fi:br        bandeira atual embutida (flag-icons)
     hs:h000      histórica          w2:w00  Segunda Guerra
     io:o00       organizações       un:u000 não reconhecidas / sem Estado
     sr:s00       Strangereal        tn:t00  The New Order
     lib:g1       simplificadas      data:…  imagem enviada pelo usuário */
  const PACKS = ['hs', 'ag', 'w2', 'io', 'un', 'sr', 'tn', 'lib'];
  const P = () => window.WBS_FLAGPACKS || (window.WBS_FLAGPACKS = {});
  const maps = {};
  const loading = {};
  const base = (() => { const s = document.currentScript && document.currentScript.src; return s ? s.replace(/js\/flagpick\.js.*$/, '') : ''; })();

  function index(id) {
    const p = P()[id]; if (!p || maps[id]) return;
    const m = {}; p.flags.forEach((x) => { m[x.c] = x; }); maps[id] = m;
  }
  /** carrega um pacote (script, funciona também em file://) */
  function load(id) {
    if (P()[id]) { index(id); return Promise.resolve(); }
    if (loading[id]) return loading[id];
    loading[id] = new Promise((res) => {
      const s = document.createElement('script');
      s.src = base + 'vendor/flagpacks/' + id + '.js';
      s.onload = () => { index(id); res(); };
      s.onerror = () => res();
      document.head.appendChild(s);
    });
    return loading[id];
  }
  const nameOf = (x) => (W.lang === 'pt-BR' && x.pt ? x.pt : x.n);

  /** normaliza o que o usuário digitou: "br" → "fi:br"; chaves com prefixo, data: e URLs ficam como estão */
  W.flagKey = function (s) {
    s = String(s == null ? '' : s).trim();
    if (!s) return '';
    if (/^(fi|hs|w2|io|un|sr|tn|lib|ag|up):/i.test(s) || /^(data:|https?:)/i.test(s)) return s;
    if (W.isFlag(s)) return 'fi:' + s.toLowerCase();
    return s;
  };
  /** é uma bandeira reconhecível (código, chave de pacote, envio do documento, imagem)? */
  W.isAnyFlag = (s) => { const k = W.flagKey(s); return /^(fi|hs|w2|io|un|sr|tn|lib|ag|up):/.test(k) ? (k.startsWith('fi:') ? W.isFlag(k.slice(3)) : true) : /^data:image\//.test(k); };
  /** documento sendo desenhado (para bandeiras enviadas "up:…") */
  const curDoc = () => W._renderDoc || (W.app && W.app.doc) || null;
  /** guarda uma imagem enviada no próprio documento e devolve a chave "up:…" (usável em {{flag|up:…}}) */
  W.flagStore = function (doc, data) {
    if (!doc || !/^data:/.test(data)) return data;
    const st = doc.data.flagstore = doc.data.flagstore || {};
    const found = Object.keys(st).find((k) => st[k] === data);
    if (found) return 'up:' + found;
    const id = W.uid().slice(0, 6); st[id] = data; return 'up:' + id;
  };

  /** resolve uma chave → { src, ar, file (Commons), wiki ({{flagicon}}), name } ou null */
  W.flagRes = function (key) {
    if (!key) return null;
    key = W.flagKey(key);
    if (/^data:image\//.test(key)) { const m = /#ar=([\d.]+)$/.exec(key); return { src: key, ar: m ? +m[1] || 1.5 : 1.5 }; }
    if (/^https?:/i.test(key)) return { src: key, ar: 1.5 };
    if (key.startsWith('up:')) { const d = curDoc(); const v = d && d.data && d.data.flagstore && d.data.flagstore[key.slice(3)]; return v ? W.flagRes(v) : null; }
    const i = key.indexOf(':'); if (i < 0) return null;
    const pre = key.slice(0, i), c = key.slice(i + 1);
    if (pre === 'fi') { const s = W.flagSrc(c); return s ? { src: s, ar: 4 / 3, wiki: (window.WBS_FLAGS[c] || [])[0], name: W.countryName(c) } : null; }
    if (!PACKS.includes(pre)) return null;
    index(pre);
    const x = maps[pre] && maps[pre][c];
    if (!x) { W.FP.need(pre); return null; }
    return { src: x.d, ar: +x.ar || 1.5, file: x.f, wiki: pre === 'lib' ? x.w : '', name: nameOf(x) };
  };
  W.FP = {
    load,
    /** pacote ausente durante a renderização: carrega e redesenha a prévia */
    need(id) {
      if (P()[id] || loading[id]) return;
      load(id).then(() => { if (W.app && W.app.doc) { W.app.renderPreview(); if (W.app.editor) W.app.editor.render(); } });
    },
    /** carrega tudo o que um documento usa (antes de exportar PNG/HTML) */
    ensureDoc(doc) {
      const need = new Set();
      JSON.stringify(doc.data || {}).replace(/"flag":"(\w+):/g, (m, p) => { if (PACKS.includes(p)) need.add(p); return m; });
      return Promise.all([...need].map(load));
    }
  };

  /** HTML da bandeira na caixa (23 px de largura, ou 15 px de altura em bandeiras estreitas) */
  W.flagIcon = function (key) {
    const r = W.flagRes(key); if (!r) return '';
    const ar = r.ar || 1.5;
    const w = ar >= 23 / 15 ? 23 : Math.max(1, Math.round(15 * ar)), h = ar >= 23 / 15 ? Math.max(1, Math.round(23 / ar)) : 15;
    return `<span class="wbx-fi"><img src="${esc(r.src)}" width="${w}" height="${h}" alt=""></span>&nbsp;`;
  };
  /** bandeira pequena para listas e marcação (altura h, largura pela proporção) */
  W.flagMini = function (key, h) {
    const r = W.flagRes(key); if (!r) return '';
    h = h || 12; const w = Math.round(h * (r.ar || 1.5));
    return `<img class="wb-flagicon" src="${esc(r.src)}" alt="" style="height:${h}px;width:${w}px">`;
  };
  /** nome sugerido para a bandeira (país, entidade histórica…) */
  W.flagName = (key) => { const r = W.flagRes(key); return r && r.name ? r.name : ''; };
  /** {{flag|chave|rótulo}} → wikitexto que a Wikipédia entende */
  W.wikiFlags = function (txt) {
    return String(txt || '').replace(/\{\{\s*(flag|flagcountry|flagu|flagicon|flagdeco)\s*\|\s*([^|{}]+?)\s*(?:\|([^{}]*))?\}\}/gi, (m, tpl, code, label) => {
      const k = W.flagKey(code);
      if (!/^(fi|hs|w2|io|un|sr|tn|lib|ag|up):|^data:/.test(k)) return m;
      const icon = /^flagicon|flagdeco$/i.test(tpl);
      if (k.startsWith('fi:')) { const n = (window.WBS_FLAGS[k.slice(3)] || [])[0] || k.slice(3).toUpperCase(); return icon ? `{{flagicon|${n}}}` : label ? `{{flagicon|${n}}} ${label}` : `{{flag|${n}}}`; }
      const r = W.flagRes(k);
      const img = r && r.file ? `[[File:${r.file}|23px|border|link=]]` : r && r.wiki ? `{{flagicon|${r.wiki}}}` : '';
      if (icon) return img;
      return (img ? img + ' ' : '') + (label || (r && r.name ? `[[${r.name}]]` : ''));
    });
  };
  /** abre o seletor e devolve uma chave usável em texto (envios viram "up:…" guardados no documento) */
  W.pickFlagKey = async function (cur, doc) {
    let k = await W.pickFlag(W.flagKey(cur));
    if (k && /^data:/.test(k)) k = W.flagStore(doc || (W.app && W.app.doc), k);
    if (k && k.startsWith('fi:')) k = k.slice(3);
    return k;
  };

  /** wikitexto da bandeira */
  W.flagWiki = function (key) {
    const r = W.flagRes(key); if (!r) return '';
    if (r.file) return `[[File:${r.file}|23px|border|link=]] `;
    if (r.wiki) return `{{flagicon|${r.wiki}}} `;
    return '';
  };

  /* ---------- minhas bandeiras (enviadas) ---------- */
  const MY = 'wbs.myflags';
  const mine = () => { try { return JSON.parse(localStorage.getItem(MY) || '[]'); } catch (e) { return []; } };
  const saveMine = (a) => { try { localStorage.setItem(MY, JSON.stringify(a.slice(0, 200))); } catch (e) { W.toast(t('fp.full'), 'err'); } };

  function readFlag(file) {
    return new Promise((res, rej) => {
      const r = new FileReader(); r.onerror = rej;
      r.onload = () => {
        const im = new Image();
        im.onload = () => {
          const w = im.naturalWidth || 300, h = im.naturalHeight || 200, s = Math.min(92 / w, 60 / h, 1) * 2;
          const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL('image/png') + '#ar=' + (w / h).toFixed(3));
        };
        im.onerror = rej; im.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }

  /* ---------- seletor ---------- */
  const TABS = ['all', 'now', 'ag', 'hs', 'w2', 'io', 'un', 'sr', 'tn', 'lib', 'mine'];
  const HS_REG = ['eu', 'am', 'af', 'as', 'co'];
  let lastTab = 'all', lastQ = '';

  /** abre o seletor; resolve com a chave escolhida, '' (remover) ou null (cancelar) */
  W.pickFlag = function (cur) {
    return new Promise((resolve) => {
      let result = null;
      const body = document.createElement('div');
      body.className = 'fp';
      body.innerHTML = `<p class="hint">${esc(t('fp.hint'))}</p>
        <div class="fp-row"><input type="search" class="inp" id="fp-q" placeholder="${esc(t('fp.search'))}" value="${esc(lastQ)}">
        <button type="button" class="btn" data-a="up">⬆ ${esc(t('fp.upload'))}</button>${cur ? `<button type="button" class="btn" data-a="none">✕ ${esc(t('fp.remove'))}</button>` : ''}</div>
        <div class="tabs fp-tabs">${TABS.map((x) => `<button type="button" data-tab="${x}">${esc(t('fp.t_' + x))}</button>`).join('')}</div>
        <div class="fp-list"><p class="hint">${esc(t('fp.loading'))}</p></div>
        <p class="hint fp-credit">${esc(t('fp.credit'))}</p>`;
      const list = body.querySelector('.fp-list'), q = body.querySelector('#fp-q'), credit = body.querySelector('.fp-credit');
      const tile = (key, src, name, tip, del) => `<div class="fp-tile${key === cur ? ' sel' : ''}"><button type="button" data-k="${esc(key)}" title="${esc(tip || name)}"><img src="${esc(src)}" alt="" loading="lazy"><span>${esc(name)}</span></button>${del ? `<button type="button" class="fp-x" data-del="${esc(del)}" title="${esc(t('fp.del'))}">×</button>` : ''}</div>`;
      const hit = (s) => { const v = q.value.trim().toLowerCase(); return !v || String(s).toLowerCase().includes(v); };
      const group = (title, tiles) => (tiles.length ? `<h4>${esc(title)} <small>${tiles.length}</small></h4><div class="fp-grid">${tiles.join('')}</div>` : '');
      const packGroups = (id) => {
        const p = P()[id]; if (!p) return '';
        if (id === 'hs') return HS_REG.map((g) => group(t('fp.t_hs') + ' — ' + t('fp.reg_' + g), p.flags.filter((x) => x.g === g && hit(x.n + ' ' + (x.pt || '') + ' ' + x.f)).map((x) => tile('hs:' + x.c, x.d, nameOf(x))))).join('');
        if (id === 'sr' || id === 'lib') return group(t('fp.t_' + id), p.flags.filter((x) => hit(x.n + ' ' + (x.pt || '') + ' ' + (x.w || '') + ' ' + (x.era || '') + (id === 'sr' ? ' strangereal ace combat' : ''))).map((x) => tile(id + ':' + x.c, x.d, nameOf(x), x.era ? nameOf(x) + ' — ' + (W.lang === 'pt-BR' && x.erapt ? x.erapt : x.era) : '')));
        return (p.groups || []).map((G) => group(t('fp.t_' + id) + ' — ' + ((G.l && G.l[W.lang]) || (W.lang === 'pt-BR' && G.pt ? G.pt : G.n)), p.flags.filter((x) => x.g === G.g && hit(x.n + ' ' + (x.pt || '') + ' ' + (x.era || '') + ' ' + (x.grp || '') + ' ' + (x.f || '') + (id === 'tn' ? ' tno' : id === 'ag' ? ' anglosphere angloesfera commonwealth' : ''))).map((x) => tile(id + ':' + x.c, x.d, nameOf(x), nameOf(x) + (x.era ? ' (' + x.era + ')' : ''))))).join('');
      };
      const paint = () => {
        const tab = lastTab; lastQ = q.value;
        W.$$('[data-tab]', body).forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
        const ids = tab === 'all' ? PACKS : PACKS.includes(tab) ? [tab] : [];
        const pending = ids.filter((id) => !P()[id]);
        if (pending.length) { list.innerHTML = `<p class="hint">${esc(t('fp.loading'))}</p>`; Promise.all(pending.map(load)).then(paint); return; }
        let h = '';
        if (tab === 'all' || tab === 'mine') h += group(t('fp.t_mine'), mine().filter((x) => hit(x.name)).map((x) => tile(x.data, x.data, x.name, '', x.id)));
        if (tab === 'all' || tab === 'now') h += group(t('fp.t_now'), W.flagList().filter(([c, n]) => hit(n + ' ' + c + ' ' + (window.WBS_FLAGS[c] || [''])[0])).map(([c, n]) => tile('fi:' + c, W.flagSrc(c), n)));
        ids.forEach((id) => { h += packGroups(id); });
        list.innerHTML = h || `<p class="hint">${esc(tab === 'mine' ? t('fp.mine_empty') : t('fp.none'))}</p>`;
        credit.textContent = t('fp.credit') + (['tn', 'sr', 'io', 'un', 'ag'].includes(tab) ? ' ' + t('fp.note_' + tab) : '');
      };
      const M = W.modal({
        title: t('fp.title'), body, wide: true,
        buttons: [{ label: t('ui.cancel') }],
        onOpen: () => { paint(); q.focus(); },
        onClose: () => resolve(result)
      });
      const close = () => M.close();
      q.oninput = paint;
      body.onclick = async (e) => {
        const tb = e.target.closest('[data-tab]'); if (tb) { lastTab = tb.dataset.tab; paint(); return; }
        const del = e.target.closest('[data-del]');
        if (del) { saveMine(mine().filter((x) => x.id !== del.dataset.del)); W.toast(t('fp.deleted')); paint(); return; }
        const k = e.target.closest('[data-k]'); if (k) { result = k.dataset.k; close(); return; }
        const a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'none') { result = ''; close(); return; }
        if (a.dataset.a === 'up') {
          const files = await W.openFiles('image/*', true);
          if (!files || !files.length) return;
          const m = mine(); let last = null;
          for (const f of files) {
            try { const data = await readFlag(f); last = data; m.unshift({ id: W.uid(), name: f.name.replace(/\.[^.]+$/, ''), data }); } catch (err) { /* ignora */ }
          }
          if (!last) { W.toast(t('fp.fail'), 'err'); return; }
          saveMine(m);
          if (files.length === 1) { result = last; close(); return; }
          W.toast(t('fp.added', { n: files.length })); lastTab = 'mine'; paint();
        }
      };
    });
  };
})();
