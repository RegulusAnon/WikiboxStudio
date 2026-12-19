/* WikiBox Studio — armazenamento local (documentos), desfazer/refazer, importação/exportação JSON e links compartilháveis */
(function () {
  'use strict';
  const W = window.WBS; const { t } = W;
  const K = { index: 'wbs.index', doc: 'wbs.doc.', cur: 'wbs.current', type: 'wbs.type', theme: 'wbs.theme', prefs: 'wbs.prefs' };
  const ls = {
    get(k, def) { try { const v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignora */ } }
  };
  W.ls = ls;

  const S = (W.store = {
    index() { return ls.get(K.index, []); },
    load(id) { const d = ls.get(K.doc + id, null); return d && W.types[d.type] ? Object.assign(d, { data: W.normalize(d.type, d.data) }) : null; },
    save(doc) {
      doc.updated = Date.now();
      const ok = ls.set(K.doc + doc.id, doc);
      const idx = S.index().filter((x) => x.id !== doc.id);
      idx.unshift({ id: doc.id, type: doc.type, title: S.titleOf(doc), updated: doc.updated });
      ls.set(K.index, idx);
      if (!ok && !S._warned) { S._warned = true; W.toast(t('ui.storage_full'), 'err'); }
      if (ok) S._warned = false;
      return ok;
    },
    remove(id) {
      ls.del(K.doc + id);
      ls.set(K.index, S.index().filter((x) => x.id !== id));
      const cur = ls.get(K.cur, {}); Object.keys(cur).forEach((k) => { if (cur[k] === id) delete cur[k]; }); ls.set(K.cur, cur);
    },
    titleOf(doc) { const ty = W.types[doc.type]; return W.plain(doc.title || (ty.titleOf && ty.titleOf(doc.data)) || '') || t('ui.untitled'); },
    create(type, data, title) {
      return { app: 'wikibox-studio', v: 1, id: W.uid(), type, title: title || '', created: Date.now(), updated: Date.now(), data: W.normalize(type, data || {}) };
    },
    currentId(type) { return ls.get(K.cur, {})[type]; },
    setCurrent(type, id) { const c = ls.get(K.cur, {}); c[type] = id; ls.set(K.cur, c); ls.set(K.type, type); },
    lastType() { return ls.get(K.type, 'person'); },
    theme(v) { if (v === undefined) return ls.get(K.theme, 'auto'); ls.set(K.theme, v); },
    prefs(v) { if (v === undefined) return ls.get(K.prefs, {}); ls.set(K.prefs, Object.assign(S.prefs(), v)); },

    /* ---------- JSON ---------- */
    exportDoc(doc) { return JSON.stringify({ app: 'wikibox-studio', v: 1, type: doc.type, title: doc.title || '', data: doc.data }, null, 2); },
    exportAll() { return JSON.stringify({ app: 'wikibox-studio', v: 1, backup: true, created: new Date().toISOString(), docs: S.index().map((x) => S.load(x.id)).filter(Boolean).map((d) => ({ type: d.type, title: d.title || '', data: d.data })) }, null, 2); },
    /** aceita um documento, um backup completo ou projetos dos emuladores antigos com o mesmo formato de campos */
    parse(text) {
      const j = JSON.parse(text);
      const list = Array.isArray(j) ? j : j.backup && Array.isArray(j.docs) ? j.docs : j.wbxBackup && Array.isArray(j.projects) ? j.projects : [j];
      return list.map((x) => {
        if (!x || typeof x !== 'object') return null;
        if (x.app === 'wbx-political' && W.polImport && W.types.political) return S.create('political', W.polImport(x, W.lang), x.name || (x.head && x.head.name));
        const type = W.types[x.type] ? x.type : S.guessType(x);
        if (!type) return null;
        return S.create(type, x.data || x, x.title);
      }).filter(Boolean);
    },
    guessType(o) {
      if (o.candidates || o.chambers || o.referendum || o.layout) return 'election';
      if (o.sides || o.combatant1) return 'conflict';
      if (o.ideology || o.colors && o.leaders) return 'party';
      if (o.members && Array.isArray(o.members)) return 'organization';
      if (o.groups) return 'alliance';
      if (o.long_name || o.capital) return 'nation';
      if (o.birth || o.birth_place) return 'person';
      if (o.kind || o.branch || o.garrison) return 'military';
      return null;
    },

    /* ---------- link compartilhável (compactado na própria URL) ---------- */
    async shareLink(doc) {
      const raw = new TextEncoder().encode(S.exportDoc(doc).replace(/\n\s*/g, ''));
      let bytes = raw, tag = 'j';
      if (window.CompressionStream) {
        const cs = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        bytes = new Uint8Array(await new Response(cs).arrayBuffer()); tag = 'z';
      }
      let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); });
      const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      return location.href.split('#')[0] + '#' + tag + '=' + b64;
    },
    async readLink(hash) {
      const m = /^#([jz])=([\w-]+)$/.exec(hash || '');
      if (!m) return null;
      const bin = atob(m[2].replace(/-/g, '+').replace(/_/g, '/'));
      let bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      if (m[1] === 'z') {
        const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        bytes = new Uint8Array(await new Response(ds).arrayBuffer());
      }
      return S.parse(new TextDecoder().decode(bytes))[0] || null;
    }
  });

  /* ---------- histórico (desfazer/refazer) ---------- */
  W.History = class {
    constructor() { this.stack = []; this.pos = -1; }
    reset(snap) { this.stack = [snap]; this.pos = 0; }
    push(snap) {
      if (this.stack[this.pos] === snap) return;
      this.stack = this.stack.slice(0, this.pos + 1); this.stack.push(snap);
      if (this.stack.length > 120) this.stack.shift();
      this.pos = this.stack.length - 1;
    }
    undo() { if (this.pos > 0) return this.stack[--this.pos]; return null; }
    redo() { if (this.pos < this.stack.length - 1) return this.stack[++this.pos]; return null; }
    canUndo() { return this.pos > 0; }
    canRedo() { return this.pos < this.stack.length - 1; }
  };
})();
