/* WikiBox Studio — painel de edição gerado a partir do esquema de cada tipo */
(function () {
  'use strict';
  const W = window.WBS; const { t, esc, blank } = W;

  const label = (f) => t('f.' + (f.lk || f.k));
  const ph = (f) => (f.ph ? (W.has(f.ph) ? t(f.ph) : f.ph) : '');
  const hint = (f) => (W.has('h.' + (f.lk || f.k)) ? `<small class="hint">${esc(t('h.' + (f.lk || f.k)))}</small>` : '');
  const optList = (f) => (typeof f.o === 'function' ? f.o() : f.o).map((o) => (Array.isArray(o) ? [o[0], t(o[1])] : [o, o === '' ? '—' : t('o.' + o)]));

  /** botão 🏳 que insere uma bandeira de qualquer banco ({{flag|…}} ou, em listas de membros, "chave | nome") */
  const insFlag = (path, lines) => `<button type="button" class="ins-flag${lines ? ' always' : ''}" data-act="flagins" data-p2="${path}"${lines ? ' data-mode="line"' : ''} title="${esc(t('ui.insert_flag'))}" aria-label="${esc(t('ui.insert_flag'))}">🏳${lines ? ' ' + esc(t('ui.add_flag')) : ''}</button>`;

  class Editor {
    constructor(root, app) {
      this.root = root; this.app = app; this.lists = {}; this.openItems = new Set();
      root.addEventListener('input', (e) => this.onInput(e));
      root.addEventListener('change', (e) => this.onChange(e));
      root.addEventListener('click', (e) => this.onClick(e));
      root.addEventListener('toggle', (e) => {
        const el = e.target;
        if (el.classList && el.classList.contains('sec')) this.app.secOpen(el.dataset.sec, el.open);
        if (el.classList && el.classList.contains('li')) { if (el.open) this.openItems.add(el.dataset.id); else this.openItems.delete(el.dataset.id); }
      }, true);
      this.initDrag();
    }

    render() {
      const doc = this.app.doc, d = doc.data, type = W.types[doc.type];
      const active = document.activeElement && this.root.contains(document.activeElement) ? document.activeElement.dataset.p : null;
      const scroll = this.root.scrollTop;
      this.lists = {};
      const opened = this.app.openSecs();
      const secs = W.allSections(type).filter((s) => !s.show || s.show(d));
      this.root.innerHTML = secs.map((s, i) => {
        const fields = s.fields.filter((f) => !f.show || f.show(d, d)).map((f) => this.field(f, f.k, d)).join('');
        const isOpen = opened ? opened.includes(s.id) : i === 0;
        return `<details class="sec" data-sec="${s.id}"${isOpen ? ' open' : ''}><summary><span>${esc(t('s.' + s.id))}</span></summary><div class="sec-body">${fields}</div></details>`;
      }).join('');
      this.root.scrollTop = scroll;
      if (active) { const el = this.root.querySelector(`[data-p="${CSS.escape(active)}"]`); if (el) el.focus({ preventScroll: true }); }
      this.filter();
    }

    field(f, path, root, item) {
      item = item || root;
      const v = W.get(root, path);
      const wcls = f.w ? ' w-' + f.w : '';
      const id = 'f_' + path.replace(/\W/g, '_');
      if (f.t === 'note') return `<p class="note">${esc(t('h.' + f.k))}</p>`;
      if (f.t === 'belsec') return W.belsec.render(this, f, path, root);
      if (f.t === 'items') return W.itemsField.render(this, f, path, root, label(f));
      if (f.t === 'action') return `<div class="fld fld-act"><button type="button" class="btn primary" data-act="run" data-k="${f.k}">${esc(label(f))}</button></div>`;
      const lab = `<label class="lbl" for="${id}">${esc(label(f))}</label>`;
      switch (f.t) {
        case 'flag': {
          const r = W.flagRes(v);
          return `<div class="fld${wcls}" data-path="${path}">${lab}<div class="flagf"><button type="button" class="bel-fb" data-act="flagpick" data-p2="${path}" title="${esc(r && r.name ? r.name : t('bel.flag'))}">${r ? `<img src="${esc(r.src)}" alt="">` : '+'}</button><input id="${id}" class="inp" data-p="${path}" value="${esc(v)}" placeholder="${esc(ph(f) || t('ph.flagkey'))}"></div>${hint(f)}</div>`;
        }
        case 'text': case 'num':
          return `<div class="fld${wcls}" data-path="${path}">${lab}${f.t === 'text' ? insFlag(path) : ''}<input id="${id}" class="inp" data-p="${path}" value="${esc(v)}" placeholder="${esc(ph(f))}"${f.t === 'num' ? ' inputmode="decimal"' : ''}>${hint(f)}</div>`;
        case 'area':
          return `<div class="fld${wcls}" data-path="${path}">${lab}${insFlag(path, f.flagLines)}<textarea id="${id}" class="inp" data-p="${path}" rows="${f.rows || Math.min(8, Math.max(2, String(v || '').split('\n').length + 1))}" placeholder="${esc(ph(f))}">${esc(v)}</textarea>${hint(f)}</div>`;
        case 'color':
          return `<div class="fld${wcls}" data-path="${path}">${lab}<div class="colorf"><input type="color" data-p="${path}" value="${/^#[0-9a-f]{6}$/i.test(v) ? v : '#ffffff'}" aria-label="${esc(label(f))}"><input id="${id}" class="inp" data-p="${path}" value="${esc(v)}" placeholder="#rrggbb"><button type="button" class="icon-btn sm" data-act="clearval" data-p2="${path}" title="${esc(t('ui.clear'))}">✕</button></div></div>`;
        case 'sel':
          return `<div class="fld${wcls}" data-path="${path}">${lab}<select id="${id}" class="inp" data-p="${path}">${optList(f).map(([val, l]) => `<option value="${esc(val)}"${String(val) === String(v) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>${hint(f)}</div>`;
        case 'chk':
          return `<div class="fld fld-chk${wcls}" data-path="${path}"><label class="chk"><input type="checkbox" data-p="${path}"${v ? ' checked' : ''}> <span>${esc(label(f))}</span></label>${hint(f)}</div>`;
        case 'range':
          return `<div class="fld${wcls}" data-path="${path}">${lab}<div class="rangef"><input id="${id}" type="range" data-p="${path}" min="${f.min}" max="${f.max}" step="${f.step || 1}" value="${+v || 0}"><output>${+v || 0}</output></div></div>`;
        case 'ymd':
          return `<div class="fld${wcls}" data-path="${path}">${lab}<div class="ymd"><input class="inp" data-p="${path}.d" value="${esc(v && v.d)}" placeholder="${esc(t('ui.day'))}" inputmode="numeric" maxlength="2" aria-label="${esc(t('ui.day'))}"><input class="inp" data-p="${path}.m" value="${esc(v && v.m)}" placeholder="${esc(t('ui.month'))}" inputmode="numeric" maxlength="2" aria-label="${esc(t('ui.month'))}"><input id="${id}" class="inp" data-p="${path}.y" value="${esc(v && v.y)}" placeholder="${esc(t('ui.year'))}" inputmode="numeric" maxlength="5" aria-label="${esc(t('ui.year'))}"></div></div>`;
        case 'img': {
          const o = v || {};
          const th = o.src ? `<img src="${esc(W.imgURL(o.src))}" alt="">` : `<span>🖼</span>`;
          return `<div class="fld fld-img${wcls}" data-path="${path}">${lab}<div class="imgf"><button type="button" class="imgf-th" data-act="pick" data-p2="${path}" title="${esc(t('ui.choose_img'))}">${th}</button>
            <div class="imgf-in"><div class="imgf-acts"><button type="button" class="btn sm" data-act="pick" data-p2="${path}">${esc(t('ui.choose_img'))}</button>${o.src ? `<button type="button" class="btn sm" data-act="clearimg" data-p2="${path}">${esc(t('ui.remove'))}</button>` : ''}</div>
            <div class="imgf-row"><input class="inp" data-p="${path}.w" value="${esc(o.w)}" placeholder="${esc(t('ui.width_px'))}" inputmode="numeric" aria-label="${esc(t('ui.width_px'))}"><input class="inp" data-p="${path}.file" value="${esc(o.file)}" placeholder="${esc(t('ui.wikifile'))}" aria-label="${esc(t('ui.wikifile'))}"></div></div></div>
            <input class="inp" data-p="${path}.cap" value="${esc(o.cap)}" placeholder="${esc(t('ui.caption'))}" aria-label="${esc(t('ui.caption'))}"></div>`;
        }
        case 'list': {
          this.lists[path.replace(/\.\d+\./g, '.#.')] = f;
          const arr = Array.isArray(v) ? v : [];
          const items = arr.map((it, i) => {
            if (!it._id) it._id = W.uid();
            const ip = `${path}.${i}`;
            const sub = f.f.filter((sf) => !sf.show || sf.show(root, it)).map((sf) => this.field(sf, `${ip}.${sf.k}`, root, it)).join('');
            const sw = f.color && W.safeColor(it[f.color]) ? `<span class="li-sw" style="background:${W.safeColor(it[f.color])}"></span>` : '';
            const open = this.openItems.has(it._id) ? ' open' : '';
            return `<details class="li" data-id="${it._id}" data-path="${ip}" data-lp="${path}" data-i="${i}"${open}><summary class="li-h" draggable="true"><span class="li-n">${i + 1}</span>${sw}<span class="li-sum">${esc(this.sum(f, it))}</span><span class="li-acts">
              <button type="button" class="icon-btn sm" data-act="up" title="${esc(t('ui.up'))}" aria-label="${esc(t('ui.up'))}"${i === 0 ? ' disabled' : ''}>▲</button><button type="button" class="icon-btn sm" data-act="down" title="${esc(t('ui.down'))}" aria-label="${esc(t('ui.down'))}"${i === arr.length - 1 ? ' disabled' : ''}>▼</button><button type="button" class="icon-btn sm" data-act="dup" title="${esc(t('ui.dup'))}" aria-label="${esc(t('ui.dup'))}">⧉</button><button type="button" class="icon-btn sm danger" data-act="del" title="${esc(t('ui.remove'))}" aria-label="${esc(t('ui.remove'))}">✕</button></span></summary><div class="li-b">${sub}</div></details>`;
          }).join('');
          const full = f.max && arr.length >= f.max;
          return `<div class="fld fld-list" data-path="${path}"><div class="lst-h">${esc(label(f))} <small>(${arr.length})</small></div><div class="lst" data-list="${path}">${items}</div>
            <div class="lst-foot"><button type="button" class="btn sm" data-act="add" data-p2="${path}"${full ? ' disabled' : ''}>＋ ${esc(t('ui.add'))}</button>${f.bulk ? `<button type="button" class="btn sm" data-act="bulk" data-p2="${path}">${esc(t('ui.bulk'))}</button>` : ''}${arr.length > 1 ? `<button type="button" class="btn sm ghost" data-act="toggleall" data-p2="${path}">${esc(t('ui.expand'))}</button>` : ''}</div></div>`;
        }
      }
      return '';
    }

    sum(f, it) {
      let s = ''; try { s = f.sum ? f.sum(it) : ''; } catch (e) { /* ignora */ }
      s = W.plain(String(s || '').replace(/^ — | — $/g, '')).trim();
      return s || t('ui.empty_item');
    }
    listDef(lp) { return this.lists[lp.replace(/\.\d+\./g, '.#.')]; }

    onInput(e) {
      const el = e.target, p = el.dataset.p;
      if (!p) return;
      let v = el.type === 'checkbox' ? el.checked : el.value;
      if (el.type === 'range') { v = +v; el.nextElementSibling.textContent = v; }
      if (el.type === 'color') { const tx = el.parentElement.querySelector('input.inp'); if (tx) tx.value = v; }
      else if (el.parentElement.classList.contains('colorf')) { const c = el.parentElement.querySelector('input[type=color]'); if (/^#[0-9a-f]{6}$/i.test(v)) c.value = v; }
      if (el.tagName === 'TEXTAREA') { const r = Math.min(14, Math.max(2, v.split('\n').length + 1)); if (r > el.rows) el.rows = r; }
      this.app.set(p, v);
      const li = el.closest('.li');
      if (li) {
        const def = this.listDef(li.dataset.lp); const it = W.get(this.app.doc.data, li.dataset.path);
        if (def && it) { li.querySelector(':scope > summary .li-sum').textContent = this.sum(def, it); const sw = li.querySelector(':scope > summary .li-sw'); if (sw && def.color) sw.style.background = W.safeColor(it[def.color]); }
      }
    }
    onChange(e) {
      const el = e.target;
      if (el.dataset.p && (el.tagName === 'SELECT' || el.type === 'checkbox')) { this.app.set(el.dataset.p, el.type === 'checkbox' ? el.checked : el.value); this.render(); }
      if (el.dataset.p) this.app.commit();
    }
    async onClick(e) {
      const b = e.target.closest('[data-act]');
      if (!b || !this.root.contains(b)) return;
      const act = b.dataset.act; const d = this.app.doc.data;
      if (act.startsWith('bel-')) { e.preventDefault(); return act === 'bel-tab' ? W.belsec.click(this, b, act) : W.Items.click(this, b, act); }
      const li = b.closest('.li');
      if (['up', 'down', 'dup', 'del'].includes(act)) {
        e.preventDefault(); e.stopPropagation();
        const arr = W.get(d, li.dataset.lp); const i = +li.dataset.i;
        if (act === 'up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
        if (act === 'down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
        if (act === 'dup') { const c = W.clone(arr[i]); const reid = (o) => { if (o && typeof o === 'object') { if (o._id) o._id = W.uid(); Object.values(o).forEach(reid); } }; reid(c); arr.splice(i + 1, 0, c); this.openItems.add(c._id); }
        if (act === 'del') arr.splice(i, 1);
        this.app.structural();
        return;
      }
      const p = b.dataset.p2;
      if (act === 'add') {
        const def = this.listDef(p); const arr = W.get(d, p) || [];
        const it = W.blankItem(def.f); if (def.f.some((x) => x.k === 'color') && !it.color) it.color = W.PALETTE[arr.length % W.PALETTE.length];
        arr.push(it); W.set(d, p, arr); this.openItems.add(it._id);
        this.app.structural();
        const el = this.root.querySelector(`.li[data-id="${it._id}"] .inp`); if (el) el.focus();
      } else if (act === 'toggleall') {
        const lis = W.$$(`.lst[data-list="${CSS.escape(p)}"] > .li`, this.root); const open = !lis.every((x) => x.open);
        lis.forEach((x) => { x.open = open; });
      } else if (act === 'bulk') {
        const def = this.listDef(p);
        const txt = await W.prompt(t('ui.bulk_title'), '', true, def.f.map((x) => label(x)).join(' | '));
        if (!txt) return;
        const arr = W.get(d, p) || [];
        W.lines(txt).forEach((ln) => {
          const parts = ln.split('|').map((x) => x.trim()); const it = W.blankItem(def.f);
          def.f.forEach((sf, i) => { if (parts[i] != null && parts[i] !== '') it[sf.k] = sf.t === 'sel' ? (optList(sf).some((o) => o[0] === parts[i]) ? parts[i] : it[sf.k]) : parts[i]; });
          arr.push(it);
        });
        W.set(d, p, arr); this.app.structural();
      } else if (act === 'pick') {
        e.preventDefault();
        const cur = W.get(d, p) || {};
        const src = await W.pickImage(cur);
        if (src != null) { const r = typeof src === 'object' ? src : { src, logo: null }; const o = Object.assign(W.blankImg(), cur, r); if (!o.logo) delete o.logo; W.set(d, p, o); this.app.structural(); }
      } else if (act === 'clearimg') {
        const cur = W.get(d, p) || {}; W.set(d, p, Object.assign({}, cur, { src: '' })); this.app.structural();
      } else if (act === 'flagpick') {
        const k = await W.pickFlagKey(W.get(d, p));
        if (k == null) return;
        W.set(d, p, k); this.app.structural();
      } else if (act === 'flagins') {
        const el = this.root.querySelector(`[data-p="${CSS.escape(p)}"]`);
        const a = el ? el.selectionStart : null, z = el ? el.selectionEnd : null;
        const k = await W.pickFlagKey('');
        if (!k) return;
        let v = String(W.get(d, p) || '');
        if (b.dataset.mode === 'line') v = (v && !/\n$/.test(v) ? v + '\n' : v) + k + ' | ' + (W.flagName(k) || '');
        else { const ins = `{{flag|${k}}}`; const i = a == null ? v.length : a, j = z == null ? v.length : z; v = v.slice(0, i) + ins + v.slice(j); }
        W.set(d, p, v); this.app.structural();
      } else if (act === 'run') {
        this.app.runAction(b.dataset.k);
      } else if (act === 'clearval') {
        W.set(d, p, ''); this.app.structural();
      }
    }

    /* arrastar e soltar itens de lista */
    initDrag() {
      let src = null;
      this.root.addEventListener('dragstart', (e) => {
        const h = e.target.closest && e.target.closest('.li-h'); if (!h) return;
        src = h.parentElement; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', src.dataset.path); src.classList.add('dragging');
      });
      this.root.addEventListener('dragover', (e) => {
        if (!src) return; const li = e.target.closest('.li');
        if (li && li !== src && li.dataset.lp === src.dataset.lp) { e.preventDefault(); W.$$('.drop-at', this.root).forEach((x) => x.classList.remove('drop-at')); li.classList.add('drop-at'); }
      });
      this.root.addEventListener('drop', (e) => {
        if (!src) return; const li = e.target.closest('.li');
        if (li && li !== src && li.dataset.lp === src.dataset.lp) {
          e.preventDefault();
          const arr = W.get(this.app.doc.data, src.dataset.lp); const [it] = arr.splice(+src.dataset.i, 1); arr.splice(+li.dataset.i, 0, it);
          this.app.structural();
        }
      });
      this.root.addEventListener('dragend', () => { if (src) src.classList.remove('dragging'); src = null; W.$$('.drop-at', this.root).forEach((x) => x.classList.remove('drop-at')); });
    }

    filter(q) {
      if (q != null) this.q = q.trim().toLowerCase();
      const s = this.q || '';
      W.$$('.sec', this.root).forEach((sec) => {
        if (!s) { sec.hidden = false; W.$$('.fld', sec).forEach((f) => { f.hidden = false; }); return; }
        let any = (sec.querySelector('summary').textContent || '').toLowerCase().includes(s);
        W.$$('.sec-body > .fld', sec).forEach((f) => { const m = any || f.textContent.toLowerCase().includes(s) || W.$$('input,textarea', f).some((i) => String(i.value).toLowerCase().includes(s)); f.hidden = !m; if (m) any = true; });
        sec.hidden = !any; if (any) sec.open = true;
      });
    }

    /** foca o campo correspondente a uma linha clicada na prévia */
    jump(path) {
      const bm = /^(bel\.\w+)\.cols\.(\d)/.exec(path || '');
      if (bm) { this.belTab = this.belTab || {}; if (this.belTab[bm[1]] !== +bm[2]) { this.belTab[bm[1]] = +bm[2]; this.render(); } path = bm[1]; }
      let p = path, el = null;
      while (p && !el) {
        el = this.root.querySelector(`[data-path="${CSS.escape(p)}"]`);
        if (!el) p = p.includes('.') ? p.slice(0, p.lastIndexOf('.')) : '';
      }
      if (!el) return;
      for (let a = el; a && a !== this.root; a = a.parentElement) if (a.tagName === 'DETAILS') a.open = true;
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
      const inp = el.matches('input,textarea,select') ? el : el.querySelector('input:not([type=color]),textarea,select');
      if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 250);
    }
  }
  W.Editor = Editor;
})();
