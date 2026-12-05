/* WikiBox Studio — seletor de imagens: URL, envio, biblioteca de bandeiras, criador de bandeiras e símbolos militares (APP-6) */
(function () {
  'use strict';
  const W = window.WBS; const { t, esc } = W;

  /* ---------- símbolo militar simplificado (APP-6 / MIL-STD-2525) ---------- */
  const ECH = { team: 'Ø', squad: '●', section: '●●', platoon: '●●●', company: 'I', battalion: 'II', regiment: 'III', brigade: 'X', division: 'XX', corps: 'XXX', army: 'XXXX', armygroup: 'XXXXX' };
  W.NATO = {
    aff: ['friend', 'hostile', 'neutral', 'unknown'],
    fn: ['infantry', 'armour', 'mech_inf', 'artillery', 'recon', 'engineer', 'signal', 'medical', 'supply', 'aviation', 'air_defense', 'airborne', 'marine', 'special_forces', 'hq', 'none'],
    ech: ['none'].concat(Object.keys(ECH))
  };
  W.natoSymbol = function (o) {
    o = Object.assign({ aff: 'friend', fn: 'infantry', ech: 'none', hq: false, label: '' }, o);
    const C = { friend: '#80e0ff', hostile: '#ff8080', neutral: '#aaffaa', unknown: '#ffff80' }[o.aff] || '#80e0ff';
    let frame, bx, by, bw, bh, top, bot, left;
    if (o.aff === 'hostile') { frame = '<path d="M100 22L178 100L100 178L22 100Z"/>'; bx = 61; by = 70; bw = 78; bh = 60; top = 22; bot = 178; left = 22; }
    else if (o.aff === 'neutral') { frame = '<rect x="40" y="40" width="120" height="120"/>'; bx = 40; by = 40; bw = 120; bh = 120; top = 40; bot = 160; left = 40; }
    else if (o.aff === 'unknown') { frame = '<path d="M62 62C62 18 138 18 138 62C182 62 182 138 138 138C138 182 62 182 62 138C18 138 18 62 62 62Z"/>'; bx = 55; by = 62; bw = 90; bh = 76; top = 30; bot = 170; left = 30; }
    else { frame = '<rect x="25" y="55" width="150" height="100"/>'; bx = 25; by = 55; bw = 150; bh = 100; top = 55; bot = 155; left = 25; }
    const cx = bx + bw / 2, cy = by + bh / 2;
    const X = `M${bx} ${by}L${bx + bw} ${by + bh}M${bx + bw} ${by}L${bx} ${by + bh}`;
    const ell = `<ellipse cx="${cx}" cy="${cy}" rx="${bw * 0.32}" ry="${bh * 0.24}" fill="none"/>`;
    const fns = {
      infantry: `<path d="${X}"/>`, armour: ell, mech_inf: `<path d="${X}"/>${ell}`,
      artillery: `<circle cx="${cx}" cy="${cy}" r="9" fill="#000"/>`, recon: `<path d="M${bx} ${by + bh}L${bx + bw} ${by}"/>`,
      engineer: `<path d="M${cx - 28} ${cy + 12}V${cy - 12}H${cx + 28}V${cy + 12}M${cx} ${cy - 12}V${cy + 12}" fill="none"/>`,
      signal: `<path d="M${bx} ${by}L${cx - 6} ${cy + 14}L${cx + 6} ${cy - 14}L${bx + bw} ${by + bh}" fill="none"/>`,
      medical: `<path d="M${cx} ${by}V${by + bh}M${bx} ${cy}H${bx + bw}"/>`,
      supply: `<path d="M${bx} ${by + bh * 0.72}H${bx + bw}"/>`,
      aviation: `<path d="M${cx - 30} ${cy - 14}L${cx + 30} ${cy + 14}V${cy - 14}L${cx - 30} ${cy + 14}Z" fill="none"/>`,
      air_defense: `<path d="M${bx + bw * 0.12} ${by + bh}Q${cx} ${by + bh * 0.3} ${bx + bw * 0.88} ${by + bh}" fill="none"/>`,
      airborne: `<path d="${X}"/><path d="M${cx - 18} ${by + bh - 8}q9 -14 18 0q9 -14 18 0" fill="none"/>`,
      marine: `<text x="${cx}" y="${cy + 14}" font-size="40" text-anchor="middle" stroke="none" fill="#000">⚓</text>`,
      special_forces: `<text x="${cx}" y="${cy + 12}" font-size="34" font-weight="bold" text-anchor="middle" stroke="none" fill="#000" font-family="Arial,sans-serif">SF</text>`,
      hq: `<text x="${cx}" y="${cy + 12}" font-size="34" font-weight="bold" text-anchor="middle" stroke="none" fill="#000" font-family="Arial,sans-serif">HQ</text>`,
      none: ''
    };
    const ech = ECH[o.ech] ? `<text x="100" y="${top - 6}" font-size="${/●/.test(ECH[o.ech]) ? 18 : 24}" font-weight="bold" text-anchor="middle" stroke="none" fill="#000" font-family="Arial,sans-serif" letter-spacing="${/●/.test(ECH[o.ech]) ? 2 : 0}">${o.ech === 'team' ? '' : ECH[o.ech]}</text>${o.ech === 'team' ? `<circle cx="100" cy="${top - 14}" r="8" fill="none"/><path d="M90 ${top - 4}L110 ${top - 24}"/>` : ''}` : '';
    const hq = o.hq ? `<path d="M${left} ${o.aff === 'friend' || o.aff === 'neutral' ? bot : 100}V${bot + 32}"/>` : '';
    const lbl = o.label ? `<text x="100" y="${bot + 26}" font-size="18" text-anchor="middle" stroke="none" fill="#000" font-family="Arial,sans-serif">${esc(o.label)}</text>` : '';
    return W.svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="${o.label || o.hq ? 220 : 190}" viewBox="0 0 200 ${o.label || o.hq ? 220 : 190}"><g stroke="#000" stroke-width="4" fill="${C}">${frame}</g><g stroke="#000" stroke-width="4" fill="none">${fns[o.fn] || ''}${ech}${hq}</g>${lbl}</svg>`);
  };

  /* ---------- criador de bandeiras ---------- */
  W.FLAG_LAYOUTS = ['h', 'v', 'nordic', 'cross', 'saltire', 'canton', 'triangle', 'diag', 'border'];
  W.makeFlag = function (o) {
    const c = (o.colors || ['#0b4ea2', '#ffffff', '#d62828', '#f2b01e']).map((x) => W.safeColor(x) || '#888');
    const n = Math.max(2, Math.min(5, +o.n || 3));
    let body = '';
    const stripes = (dir, cols) => cols.map((col, i) => dir === 'v' ? `<rect x="${(600 / cols.length) * i}" width="${600 / cols.length + 1}" height="400" fill="${col}"/>` : `<rect y="${(400 / cols.length) * i}" width="600" height="${400 / cols.length + 1}" fill="${col}"/>`).join('');
    const cyc = (k) => Array.from({ length: k }, (_, i) => c[i % 2 === 0 ? 0 : 1 + (((i - 1) / 2) | 0) % 3]);
    switch (o.layout) {
      case 'v': body = stripes('v', c.slice(0, Math.min(n, 4)).length === n ? c.slice(0, n) : cyc(n)); break;
      case 'nordic': body = `<rect width="600" height="400" fill="${c[0]}"/><path d="M0 160H600V240H0zM170 0H250V400H170z" fill="${c[1]}"/>${o.n > 2 ? `<path d="M0 180H600V220H0zM190 0H230V400H190z" fill="${c[2]}"/>` : ''}`; break;
      case 'cross': body = `<rect width="600" height="400" fill="${c[0]}"/><path d="M0 160H600V240H0zM260 0H340V400H260z" fill="${c[1]}"/>`; break;
      case 'saltire': body = `<rect width="600" height="400" fill="${c[0]}"/><path d="M0 0L600 400M600 0L0 400" stroke="${c[1]}" stroke-width="70"/>`; break;
      case 'canton': body = stripes('h', cyc(n).map((x, i) => (i % 2 ? c[1] : c[2]))) + `<rect width="260" height="${400 * Math.ceil(n / 2) / n}" fill="${c[0]}"/>`; break;
      case 'triangle': body = stripes('h', [c[1], c[2], c[3]].slice(0, Math.max(2, Math.min(3, n)))) + `<path d="M0 0L300 200L0 400Z" fill="${c[0]}"/>`; break;
      case 'diag': body = `<rect width="600" height="400" fill="${c[0]}"/><path d="M600 0V400H0Z" fill="${c[1]}"/><path d="M0 400L600 0" stroke="${c[2]}" stroke-width="50"/>`; break;
      case 'border': body = `<rect width="600" height="400" fill="${c[1]}"/><rect x="40" y="40" width="520" height="320" fill="${c[0]}"/>`; break;
      default: body = stripes('h', c.slice(0, n).length === n ? c.slice(0, n) : cyc(n));
    }
    const pos = { center: [300, 200, 70], canton: [130, o.layout === 'canton' ? 100 : 100, 50], hoist: [o.layout === 'triangle' ? 100 : 150, 200, 60] }[o.pos || 'center'];
    const ec = W.safeColor(o.ecolor) || '#ffffff';
    let em = '';
    switch (o.emblem) {
      case 'star': em = `<path d="${W.starPath(pos[0], pos[1], pos[2])}" fill="${ec}"/>`; break;
      case 'stars': em = [0, 1, 2, 3, 4].map((i) => { const a = (-90 + i * 72) * Math.PI / 180; return `<path d="${W.starPath(pos[0] + Math.cos(a) * pos[2] * 0.9, pos[1] + Math.sin(a) * pos[2] * 0.9, pos[2] * 0.3)}" fill="${ec}"/>`; }).join(''); break;
      case 'circle': em = `<circle cx="${pos[0]}" cy="${pos[1]}" r="${pos[2]}" fill="${ec}"/>`; break;
      case 'ring': em = `<circle cx="${pos[0]}" cy="${pos[1]}" r="${pos[2]}" fill="none" stroke="${ec}" stroke-width="${pos[2] / 5}"/>`; break;
      case 'crescent': em = `<circle cx="${pos[0]}" cy="${pos[1]}" r="${pos[2]}" fill="${ec}"/><circle cx="${pos[0] + pos[2] * 0.35}" cy="${pos[1]}" r="${pos[2] * 0.82}" fill="${c[0]}"/><path d="${W.starPath(pos[0] + pos[2] * 0.62, pos[1], pos[2] * 0.32)}" fill="${ec}"/>`; break;
      case 'text': em = `<text x="${pos[0]}" y="${pos[1]}" font-size="${pos[2] * 1.5}" text-anchor="middle" dominant-baseline="central" fill="${ec}" font-family="Arial,'Segoe UI Emoji','Noto Color Emoji',sans-serif" font-weight="bold">${esc(o.text || '')}</text>`; break;
    }
    return W.svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">${body}${em}</svg>`);
  };

  /* ---------- janela do seletor ---------- */
  const opt = (arr, cur, pre) => arr.map((v) => `<option value="${v}"${v === cur ? ' selected' : ''}>${esc(t((pre || 'o.') + v))}</option>`).join('');
  W.pickImage = function (cur) {
    return new Promise((resolve) => {
      let result = null;
      const LG = W.LOGO;
      const docName = W.app && W.app.doc ? W.plain((W.types[W.app.doc.type].titleOf || (() => ''))(W.app.doc.data) || '') : '';
      const logo = Object.assign(LG.defaults(docName || 'Company'), cur && cur.logo ? cur.logo : {});
      const st = { tab: 'url', url: cur && !/^data:/.test(cur.src || '') ? cur.src || '' : '', src: '', flag: { layout: 'h', n: 3, colors: ['#0b4ea2', '#ffffff', '#d62828', '#f2b01e'], emblem: 'none', pos: 'center', ecolor: '#f2b01e', text: '' }, nato: { aff: 'friend', fn: 'infantry', ech: 'battalion', hq: false, label: '' } };
      const tabs = ['url', 'upload', 'flags', 'maker', 'symbol', 'logo'];
      const body = W.h(`<div class="picker">
        <div class="tabs" role="tablist">${tabs.map((x) => `<button role="tab" data-tab="${x}">${esc(t('pk.' + x))}</button>`).join('')}</div>
        <div class="pk-pane"></div>
        <div class="pk-prev"><div class="pk-prev-box"></div></div></div>`);
      const pane = body.querySelector('.pk-pane'), prev = body.querySelector('.pk-prev-box');
      const setSrc = (s) => { st.src = s; st.logo = null; st.file = ''; prev.innerHTML = s ? `<img src="${esc(W.imgURL(s))}" alt="">` : `<span class="muted">${esc(t('pk.none'))}</span>`; };
      function show(tab) {
        st.tab = tab; pane.oninput = pane.onchange = pane.onclick = null;
        W.$$('[data-tab]', body).forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
        if (tab === 'url') {
          pane.innerHTML = `<label class="lbl">${esc(t('pk.url_l'))}<input class="inp" id="pk-url" placeholder="https://… / File:Example.svg" value="${esc(st.url)}"></label><p class="hint">${esc(t('pk.url_h'))}</p>`;
          const i = pane.querySelector('#pk-url'); i.oninput = () => { st.url = i.value.trim(); setSrc(st.url); }; setSrc(st.url); i.focus();
        } else if (tab === 'upload') {
          pane.innerHTML = `<div class="drop" tabindex="0"><b>${esc(t('pk.drop'))}</b><br><small>PNG · JPG · SVG · GIF · WEBP</small></div><p class="hint">${esc(t('pk.up_h'))}</p>`;
          const dz = pane.querySelector('.drop');
          const take = async (f) => { if (f && /^image\//.test(f.type)) setSrc(await W.readImage(f)); };
          dz.onclick = async () => take(await W.openFile('image/*'));
          dz.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dz.click(); } };
          dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('over'); };
          dz.ondragleave = () => dz.classList.remove('over');
          dz.ondrop = (e) => { e.preventDefault(); dz.classList.remove('over'); take(e.dataTransfer.files[0]); };
        } else if (tab === 'flags') {
          const list = W.flagList();
          pane.innerHTML = `<div class="fp-row"><input class="inp" id="pk-q" placeholder="${esc(t('pk.search'))}"><button type="button" class="btn" data-a="alldb">🗂 ${esc(t('pk.all_flags'))}</button></div><div class="flag-grid"></div><p class="hint">${esc(t('pk.flags_h'))} ${esc(t('pk.all_flags_h'))}</p>`;
          pane.querySelector('[data-a=alldb]').onclick = async () => {
            const k = await W.pickFlag('');
            if (!k) return;
            const r = W.flagRes(k); if (!r) return;
            setSrc(r.src); st.file = r.file || (r.wiki ? 'Flag of ' + r.wiki + '.svg' : '');
          };
          const grid = pane.querySelector('.flag-grid'), q = pane.querySelector('#pk-q');
          const draw = () => {
            const s = q.value.trim().toLowerCase();
            grid.innerHTML = list.filter(([c, n]) => !s || n.toLowerCase().includes(s) || c.includes(s)).map(([c, n]) => `<button class="flag-it" data-c="${c}" title="${esc(n)} (${c})"><img src="${W.flagSrc(c)}" alt="" loading="lazy"><span>${esc(n)}</span></button>`).join('');
          };
          grid.onclick = (e) => { const b = e.target.closest('[data-c]'); if (!b) return; W.$$('.flag-it.sel', grid).forEach((x) => x.classList.remove('sel')); b.classList.add('sel'); setSrc(W.flagSrc(b.dataset.c)); };
          q.oninput = draw; draw(); q.focus();
        } else if (tab === 'maker') {
          const f = st.flag;
          pane.innerHTML = `<div class="grid2">
            <label class="lbl">${esc(t('pk.layout'))}<select class="inp" data-k="layout">${opt(W.FLAG_LAYOUTS, f.layout, 'fl.')}</select></label>
            <label class="lbl">${esc(t('pk.stripes'))}<input class="inp" type="number" min="2" max="5" data-k="n" value="${f.n}"></label>
            ${f.colors.map((c, i) => `<label class="lbl">${esc(t('pk.color'))} ${i + 1}<input type="color" data-c="${i}" value="${c}"></label>`).join('')}
            <label class="lbl">${esc(t('pk.emblem'))}<select class="inp" data-k="emblem">${opt(['none', 'star', 'stars', 'circle', 'ring', 'crescent', 'text'], f.emblem, 'em.')}</select></label>
            <label class="lbl">${esc(t('pk.pos'))}<select class="inp" data-k="pos">${opt(['center', 'canton', 'hoist'], f.pos, 'ep.')}</select></label>
            <label class="lbl">${esc(t('pk.ecolor'))}<input type="color" data-k="ecolor" value="${f.ecolor}"></label>
            <label class="lbl">${esc(t('pk.text'))}<input class="inp" data-k="text" value="${esc(f.text)}" maxlength="4"></label></div>`;
          const upd = () => setSrc(W.makeFlag(f));
          pane.oninput = (e) => { const k = e.target.dataset.k, ci = e.target.dataset.c; if (k) f[k] = e.target.value; if (ci != null) f.colors[+ci] = e.target.value; upd(); };
          upd();
        } else if (tab === 'symbol') {
          const n = st.nato;
          pane.innerHTML = `<div class="grid2">
            <label class="lbl">${esc(t('pk.aff'))}<select class="inp" data-k="aff">${opt(W.NATO.aff, n.aff, 'na.')}</select></label>
            <label class="lbl">${esc(t('pk.fn'))}<select class="inp" data-k="fn">${opt(W.NATO.fn, n.fn, 'nf.')}</select></label>
            <label class="lbl">${esc(t('pk.ech'))}<select class="inp" data-k="ech">${opt(W.NATO.ech, n.ech, 'ne.')}</select></label>
            <label class="lbl">${esc(t('pk.label'))}<input class="inp" data-k="label" value="${esc(n.label)}" maxlength="12"></label>
            <label class="chk"><input type="checkbox" data-k="hq"${n.hq ? ' checked' : ''}> ${esc(t('pk.hq'))}</label></div><p class="hint">${esc(t('pk.nato_h'))}</p>`;
          const upd = () => setSrc(W.natoSymbol(n));
          pane.oninput = pane.onchange = (e) => { const k = e.target.dataset.k; if (!k) return; n[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; upd(); };
          upd();
        } else if (tab === 'logo') {
          const c = logo;
          const rng = (k, a, b) => `<label class="lbl">${esc(t('lg.' + k))}<div class="rangef"><input type="range" min="${a}" max="${b}" data-k="${k}" value="${+c[k] || 0}"><output>${+c[k] || 0}</output></div></label>`;
          const col = (k) => `<label class="lbl">${esc(t('lg.' + k))}<input type="color" data-k="${k}" value="${/^#[0-9a-f]{6}$/i.test(c[k]) ? c[k] : '#ffffff'}"></label>`;
          const tiles = (k, ids, fn) => `<div class="lg-tiles" data-tiles="${k}">${ids.map((id) => `<button type="button" class="lg-tile" data-tk="${k}" data-v="${id}" title="${esc(id)}" aria-pressed="${c[k] === id}">${fn(id)}</button>`).join('')}</div>`;
          pane.innerHTML = `<div class="lg">
            <div class="row-btns"><button type="button" class="btn primary" data-a="rnd">🎲 ${esc(t('lg.surprise'))}</button><button type="button" class="btn" data-a="svg">⬇ SVG</button><button type="button" class="btn" data-a="png">⬇ PNG</button></div>
            <div class="grid2">
              <label class="lbl">${esc(t('lg.layout'))}<select class="inp" data-k="layout">${opt(['horizontal', 'stacked', 'emblem', 'text'], c.layout, 'lgl.')}</select></label>
              <label class="lbl">${esc(t('lg.font'))}<select class="inp" data-k="font">${LG.FONTS.map((f) => `<option value="${f[0]}" style="font-family:${esc(f[2])}"${f[0] === c.font ? ' selected' : ''}>${esc(f[1])}</option>`).join('')}</select></label>
              <label class="lbl">${esc(t('lg.name'))}<input class="inp" data-k="name" value="${esc(c.name)}"></label>
              <label class="lbl">${esc(t('lg.tagline'))}<input class="inp" data-k="tagline" value="${esc(c.tagline)}"></label>
              <label class="chk"><input type="checkbox" data-k="bold"${c.bold ? ' checked' : ''}> ${esc(t('lg.bold'))}</label>
              <label class="chk"><input type="checkbox" data-k="upper"${c.upper ? ' checked' : ''}> ${esc(t('lg.upper'))}</label>
              ${rng('spacing', -2, 12)}${rng('taglineSpacing', 0, 14)}${rng('taglineSize', 20, 80)}${rng('glyphScale', 30, 90)}
            </div>
            <div class="lbl">${esc(t('lg.glyph'))}</div>${tiles('glyph', LG.GLYPH_IDS, LG.glyphTile)}
            <label class="lbl lg-letters"${c.glyph === 'monogram' ? '' : ' hidden'}>${esc(t('lg.letters'))}<input class="inp" data-k="letters" maxlength="3" value="${esc(c.letters)}"></label>
            <div class="lbl">${esc(t('lg.shape'))}</div>${tiles('shape', LG.SHAPE_IDS, LG.shapeTile)}
            <div class="grid2">
              <label class="lbl">${esc(t('lg.style'))}<select class="inp" data-k="style">${opt(['filled', 'outline'], c.style, 'lgs.')}</select></label>
              ${col('primary')}${col('secondary')}${col('nameColor')}${col('taglineColor')}${col('bg')}
              <label class="chk"><input type="checkbox" data-k="bgnone"${c.bg ? '' : ' checked'}> ${esc(t('lg.transparent'))}</label>
            </div>
            <div class="lg-dark"></div><p class="hint">${esc(t('lg.hint'))}</p></div>`;
          const dark = pane.querySelector('.lg-dark');
          const upd = () => { const svg = LG.render(c); setSrc(LG.toDataUrl(svg)); st.logo = W.clone(c); dark.innerHTML = `<img src="${esc(LG.toDataUrl(svg))}" alt="">`; };
          pane.oninput = pane.onchange = (e) => {
            const el = e.target, k = el.dataset.k; if (!k) return;
            if (k === 'bgnone') { c.bg = el.checked ? '' : (c.bg || '#ffffff'); }
            else if (el.type === 'checkbox') c[k] = el.checked;
            else if (el.type === 'range') { c[k] = +el.value; el.nextElementSibling.textContent = el.value; }
            else { c[k] = el.value; if (k === 'bg') { const nb = pane.querySelector('[data-k=bgnone]'); if (nb) nb.checked = false; } }
            upd();
          };
          pane.onclick = async (e) => {
            const tb = e.target.closest('[data-tk]');
            if (tb) {
              c[tb.dataset.tk] = tb.dataset.v;
              W.$$(`[data-tk="${tb.dataset.tk}"]`, pane).forEach((x) => x.setAttribute('aria-pressed', x === tb));
              pane.querySelector('.lg-letters').hidden = c.glyph !== 'monogram';
              return upd();
            }
            const a = e.target.closest('[data-a]'); if (!a) return;
            const base = W.slug(c.name || 'logo') + '-logo';
            if (a.dataset.a === 'rnd') { Object.assign(c, LG.randomize(c)); show('logo'); }
            if (a.dataset.a === 'svg') W.saveFile(base + '.svg', LG.render(c), 'image/svg+xml');
            if (a.dataset.a === 'png') {
              const svg = LG.render(c); const m = /width="(\d+)" height="(\d+)"/.exec(svg);
              const im = new Image(); im.src = LG.toDataUrl(svg); await im.decode();
              const cv = document.createElement('canvas'); cv.width = +m[1] * 3; cv.height = +m[2] * 3;
              cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
              cv.toBlob((b) => W.saveFile(base + '.png', b, 'image/png'), 'image/png');
            }
          };
          upd();
        }
      }
      body.querySelector('.tabs').onclick = (e) => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); };
      W.modal({
        title: t('pk.title'), body, wide: true,
        buttons: [{ label: t('ui.cancel') }, { label: t('pk.use'), primary: true, act: () => { if (!st.src) { W.toast(t('pk.none'), 'err'); return false; } result = st.logo ? { src: st.src, logo: st.logo } : st.file ? { src: st.src, file: st.file, logo: null } : st.src; } }],
        onOpen: () => show(cur && cur.logo ? 'logo' : cur && /^data:/.test(cur.src || '') ? 'upload' : 'url'),
        onClose: () => resolve(result)
      });
      if (cur && cur.src && !cur.logo) setSrc(cur.src);
    });
  };
})();
