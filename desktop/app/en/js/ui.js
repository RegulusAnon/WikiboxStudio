/* WikiBox Studio — componentes de interface: janelas, avisos, menus, arquivos */
(function () {
  'use strict';
  const W = window.WBS; const { t, esc } = W;

  W.$ = (sel, root) => (root || document).querySelector(sel);
  W.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  W.h = function (html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };

  W.toast = function (msg, kind) {
    let box = W.$('#toasts');
    if (!box) { box = W.h('<div id="toasts" aria-live="polite"></div>'); document.body.appendChild(box); }
    const el = W.h(`<div class="toast ${kind || ''}">${esc(msg)}</div>`);
    box.appendChild(el);
    setTimeout(() => el.classList.add('out'), 2600);
    setTimeout(() => el.remove(), 3100);
  };

  /** janela modal: devolve { el, close } */
  W.modal = function (o) {
    const prev = document.activeElement;
    const el = W.h(`<div class="modal-back"><div class="modal ${o.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(o.title || '')}">
      <header><h2>${esc(o.title || '')}</h2><button class="icon-btn" data-x title="${esc(t('ui.close'))}" aria-label="${esc(t('ui.close'))}">✕</button></header>
      <div class="modal-body"></div><footer></footer></div></div>`);
    const body = el.querySelector('.modal-body');
    if (typeof o.body === 'string') body.innerHTML = o.body; else if (o.body) body.appendChild(o.body);
    const foot = el.querySelector('footer');
    (o.buttons || []).forEach((b) => {
      const btn = W.h(`<button class="btn ${b.primary ? 'primary' : ''} ${b.danger ? 'danger' : ''}">${esc(b.label)}</button>`);
      btn.onclick = () => { const r = b.act ? b.act(el) : null; if (r !== false) close(); };
      foot.appendChild(btn);
    });
    if (!foot.children.length) foot.remove();
    function close() { el.remove(); document.removeEventListener('keydown', onKey, true); if (o.onClose) o.onClose(); if (prev && prev.focus) prev.focus(); }
    function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }
    el.addEventListener('mousedown', (e) => { if (e.target === el) close(); });
    el.querySelector('[data-x]').onclick = close;
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(el);
    if (o.onOpen) o.onOpen(el);
    const f = el.querySelector('[autofocus]') || el.querySelector('input,textarea,select,button.primary');
    if (f) setTimeout(() => f.focus(), 30);
    return { el, close };
  };
  W.confirm = (msg, okLabel, danger) => new Promise((res) => {
    let ok = false;
    W.modal({ title: t('ui.confirm'), body: `<p>${esc(msg)}</p>`, buttons: [{ label: t('ui.cancel') }, { label: okLabel || t('ui.ok'), primary: !danger, danger, act: () => { ok = true; } }], onClose: () => res(ok) });
  });
  W.prompt = (title, value, multi, hint) => new Promise((res) => {
    let val = null;
    W.modal({
      title, body: (hint ? `<p class="hint">${esc(hint)}</p>` : '') + (multi ? `<textarea class="inp" rows="10" autofocus>${esc(value || '')}</textarea>` : `<input class="inp" value="${esc(value || '')}" autofocus>`),
      buttons: [{ label: t('ui.cancel') }, { label: t('ui.ok'), primary: true, act: (el) => { val = el.querySelector('.inp').value; } }],
      onOpen: (el) => { const i = el.querySelector('.inp'); if (!multi) i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { val = i.value; el.querySelector('[data-x]').click(); } }); },
      onClose: () => res(val)
    });
  });

  /** menu suspenso ancorado num botão */
  W.menu = function (anchor, items) {
    W.$$('.menu-pop').forEach((m) => m.remove());
    const el = W.h(`<div class="menu-pop" role="menu">${items.map((it, i) => it === '-' ? '<hr>' : `<button role="menuitem" data-i="${i}">${it.icon ? `<span class="mi">${it.icon}</span>` : ''}<span>${esc(it.label)}</span>${it.hint ? `<small>${esc(it.hint)}</small>` : ''}</button>`).join('')}</div>`);
    document.body.appendChild(el);
    const r = anchor.getBoundingClientRect();
    const w = el.offsetWidth;
    let x = W.rtl ? r.right - w : r.left;
    x = Math.max(6, Math.min(x, window.innerWidth - w - 6));
    el.style.left = x + 'px';
    el.style.top = Math.min(r.bottom + 4, window.innerHeight - el.offsetHeight - 6) + 'px';
    const close = () => { el.remove(); document.removeEventListener('mousedown', out, true); };
    const out = (e) => { if (!el.contains(e.target) && e.target !== anchor) close(); };
    setTimeout(() => document.addEventListener('mousedown', out, true));
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; close(); items[+b.dataset.i].act(); });
    el.addEventListener('keydown', (e) => {
      const bs = W.$$('button', el); const i = bs.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
      if (e.key === 'Escape') { close(); anchor.focus(); }
    });
    const first = el.querySelector('button'); if (first) first.focus();
  };

  /* ---------- arquivos ---------- */
  /** salva arquivo: usa o diálogo nativo no app desktop (Tauri) e download no navegador */
  W.saveFile = async function (name, data, mime) {
    const T = window.__TAURI__;
    if (T && T.dialog && T.fs) {
      try {
        const ext = name.split('.').pop();
        const path = await T.dialog.save({ defaultPath: name, filters: [{ name: ext.toUpperCase(), extensions: [ext] }] });
        if (!path) return false;
        if (typeof data === 'string') await T.fs.writeTextFile(path, data);
        else await T.fs.writeFile(path, new Uint8Array(await data.arrayBuffer()));
        W.toast(t('ui.saved_to', { p: path }));
        return true;
      } catch (e) { console.error(e); W.toast(String(e && e.message || e), 'err'); return false; }
    }
    const blob = data instanceof Blob ? data : new Blob([data], { type: (mime || 'text/plain') + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  };
  W.openFile = (accept) => new Promise((res) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = accept || '';
    i.onchange = () => res(i.files[0] || null);
    i.click();
  });
  W.openFiles = (accept, multiple) => new Promise((res) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = accept || ''; i.multiple = !!multiple;
    i.onchange = () => res(Array.from(i.files || []));
    i.click();
  });
  W.readText = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(file); });
  /** lê imagem e reduz fotos grandes (máx. 1200 px) para caber no armazenamento local */
  W.readImage = (file, max) => new Promise((res, rej) => {
    max = max || 1200;
    const r = new FileReader();
    r.onerror = rej;
    r.onload = () => {
      const url = r.result;
      if (/svg/.test(file.type) || /gif/.test(file.type)) return res(url);
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        if (k === 1 && file.size < 400000) return res(url);
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        res(/png|webp/.test(file.type) ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88));
      };
      img.onerror = () => res(url);
      img.src = url;
    };
    r.readAsDataURL(file);
  });
  W.copy = async function (text) {
    try { await navigator.clipboard.writeText(text); W.toast(t('ui.copied')); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* ignora */ }
      ta.remove(); W.toast(ok ? t('ui.copied') : t('ui.copy_fail'), ok ? '' : 'err'); return ok;
    }
  };
  W.slug = (s) => (W.plain(s || '') || 'wikibox').normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60).toLowerCase() || 'wikibox';
})();
