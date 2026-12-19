/* Tipo: conflito militar — {{Infobox military conflict}}, com editor de itens por lado (como no wikiboxmileditor) */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank, esc, markup } = W; const L = W.lbl;
  const H = (k, o) => F.text(k, Object.assign({ w: 'half' }, o));
  const SECS = ['combatants', 'commanders', 'units', 'strength', 'casualties'];
  const I = W.Items; const { ent, normEnt, filled, entryHTML, entryMD, entryWiki } = I;
  const nSides = (d) => Math.min(4, Math.max(2, +d.nsides || 2));

  const blankSec = () => ({ cols: [[], [], [], []], full: '' });
  const normSec = (v) => {
    v = v && typeof v === 'object' ? v : {};
    const cols = Array.isArray(v.cols) ? v.cols : [];
    return { cols: [0, 1, 2, 3].map((i) => I.normList(cols[i])), full: String(v.full || '') };
  };
  /* ---------- campo "lados" no editor ---------- */
  W.belsec = {
    blank: blankSec, norm: normSec,
    sideName(d, i) {
      const x = ((((d.bel || {}).combatants || {}).cols || [])[i] || []).find((y) => !y.hr && !blank(y.t));
      let s = x ? W.plain(x.t) : '';
      if (s.length > 18) s = s.slice(0, 17) + '…';
      return s ? `${i + 1}. ${s}` : t('c.side', { n: i + 1 });
    },
    render(ed, f, path, d) {
      const sec = W.get(d, path) || blankSec(); const n = nSides(d);
      ed.belTab = ed.belTab || {};
      const tab = Math.min(ed.belTab[path] || 0, n - 1);
      const list = sec.cols[tab] || [];
      const lp = `${path}.cols.${tab}`;
      const tabs = Array.from({ length: n }, (_, i) => `<button type="button" role="tab" data-act="bel-tab" data-v="${i}" aria-selected="${i === tab}">${esc(this.sideName(d, i))}</button>`).join('');
      return `<div class="fld bel" data-path="${path}" data-bel="${path}" data-tab="${tab}">
        <div class="bel-tabs" role="tablist">${tabs}</div>
        ${I.listHTML(lp, list, { status: f.status, name: this.sideName(d, tab), clear: 'bel.clear' })}
        <label class="lbl" for="f_${path.replace(/\W/g, '_')}_full">${esc(t(path === 'bel.casualties' ? 'bel.full_cas' : 'bel.full'))}</label>
        <textarea id="f_${path.replace(/\W/g, '_')}_full" class="inp" rows="1" data-p="${path}.full">${esc(sec.full)}</textarea>
      </div>`;
    },
    click(ed, b, act) {
      const box = b.closest('[data-bel]');
      if (act === 'bel-tab' && box) { ed.belTab = ed.belTab || {}; ed.belTab[box.dataset.bel] = +b.dataset.v; ed.render(); return; }
      return I.click(ed, b, act);
    }
  };

  /* ---------- migração dos dados antigos (lados em texto livre) ---------- */
  const linesToEntries = (txt) => I.fromText(txt);

  W.types.conflict = {
    icon: '⚔️',
    sections: [
      { id: 'c_main', fields: [F.text('conflict'), F.text('partof'), F.img('image'), F.img('map_img'), H('date'), H('place'), H('coordinates', { ph: 'ph.coords' }), H('status'), F.area('result'), F.area('territory'), H('combatants_header', { ph: 'ph.combatants_header' }), F.sel('nsides', [['2', '2'], ['3', '3'], ['4', '4']], { w: 'half', def: '2' })] },
      { id: 'c_bel', fields: [F.note('bel_hint'), F.belsec('bel.combatants', { lk: 'c_combatants' })] },
      { id: 'c_cmd', fields: [F.belsec('bel.commanders', { lk: 'c_commanders', status: true })] },
      { id: 'c_units', fields: [F.chk('show_units'), F.belsec('bel.units', { lk: 'c_units' })] },
      { id: 'c_str', fields: [F.belsec('bel.strength', { lk: 'c_strength' })] },
      { id: 'c_cas', fields: [F.belsec('bel.casualties', { lk: 'c_casualties' })] },
      { id: 'c_more', fields: [F.text('campaign_title'), F.area('campaign_items', { ph: 'ph.lines' }), F.text('campaignbox', { ph: 'ph.campaignbox' })] }
    ],
    style: {},
    /** largura conforme o número de beligerantes (2: 359 px, 3: 405 px, 4: 451 px) */
    boxClass: (d) => 'wbx-s' + nSides(d),
    titleOf: (d) => d.conflict,
    /** converte documentos da v1.0–1.2 (lados em texto) para o editor por itens */
    upgrade(d) {
      if (!d || d.bel || !Array.isArray(d.sides)) return d;
      const sides = d.sides.slice(0, 4);
      d.nsides = String(Math.min(4, Math.max(2, sides.length)));
      d.bel = {};
      SECS.forEach((k) => { d.bel[k] = blankSec(); sides.forEach((s, i) => { d.bel[k].cols[i] = linesToEntries(s[k]); }); });
      sides.forEach((s, i) => {
        if (blank(s.support)) return;
        d.bel.combatants.cols[i].push(ent({ hr: true }), ent({ t: t('c.support'), st: 'i' }), ...linesToEntries(s.support).map((x) => Object.assign(x, { sub: true })));
      });
      if (sides.some((s) => !blank(s.units))) d.show_units = true;
      if (!blank(d.casualties_note)) d.bel.casualties.full = d.casualties_note;
      delete d.sides; delete d.casualties_note;
      return d;
    },
    build(b, d) {
      // "Parte da …" já escrito pelo usuário não é repetido
      const pre = W.plain(t('c.partof', { x: '' })).trim().toLowerCase().slice(0, 5);
      const po = blank(d.partof) ? '' : /^\s*''/.test(d.partof) || (pre && W.plain(d.partof).trim().toLowerCase().startsWith(pre)) ? d.partof : t('c.partof', { x: d.partof });
      b.title(d.conflict, 'conflict');
      if (po) b.add({ k: 'full', value: po, f: 'partof', cls: 'wbx-part' });
      b.img(d.image, 'image');
      b.img(d.map_img, 'map_img');
      b.row(L('date'), d.date, 'date');
      b.row(L('place'), [d.place, blank(d.coordinates) ? '' : `<small>${d.coordinates}</small>`].filter((x) => !blank(x)).join('\n'), 'place');
      b.row(L('status'), d.status, 'status');
      b.row(L('result'), d.result, 'result');
      b.row(L('territory'), d.territory, 'territory');
      const n = nSides(d);
      SECS.forEach((k) => {
        if (k === 'units' && !d.show_units) return;
        const sec = (d.bel || {})[k]; if (!sec) return;
        const cols = sec.cols.slice(0, n);
        if (!cols.some((c) => c.some(filled)) && blank(sec.full)) return;
        b.hdr(k === 'combatants' && !blank(d.combatants_header) ? d.combatants_header : L('c_' + k), `bel.${k}`);
        if (cols.some((c) => c.some(filled))) {
          const html = cols.map((c, i) => `<div class="wbx-bel" data-f="bel.${k}.cols.${i}">${c.map(entryHTML).join('')}</div>`).join('');
          const md = cols.map((c) => c.map(entryMD).filter((v) => v != null).join('<br>'));
          b.raw(`<div class="wbx-cols" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${html}</div>`,
            `| ${cols.map((c, i) => W.belsec.sideName(d, i)).join(' | ')} |\n|${cols.map(() => '---').join('|')}|\n| ${md.join(' | ')} |`, `bel.${k}`);
        }
        b.full(sec.full, `bel.${k}.full`);
      });
      const camp = W.lines(d.campaign_items);
      if (camp.length) b.after(`<table class="wbx-camp"><tr><th>${W.markup(d.campaign_title || d.partof || '')}</th></tr><tr><td>${camp.map((x) => `<span>${W.markup(x)}</span>`).join('')}</td></tr></table>`,
        `**${W.markupMD(d.campaign_title || d.partof || '')}**: ${camp.map(W.markupMD).join(' · ')}`, 'campaign_items', `{{Navbox|title=${d.campaign_title || ''}|list1={{hlist|${camp.join('|')}}}}}`);
    },
    wiki(d) {
      const im = d.image || {}, n = nSides(d);
      const p = [['conflict', d.conflict], ['partof', d.partof], ['image', W.wikiImg(im)], ['image_size', im.w ? im.w + 'px' : ''], ['caption', im.cap], ['date', d.date], ['place', d.place], ['coordinates', d.coordinates], ['status', d.status], ['result', d.result], ['territory', d.territory]];
      p.push(['combatants_header', d.combatants_header], ['map', W.wikiImg(d.map_img)], ['map_caption', (d.map_img || {}).cap]);
      const key = { combatants: 'combatant', commanders: 'commander', units: 'units', strength: 'strength', casualties: 'casualties' };
      const col = (c) => c.map(entryWiki).filter((v) => v != null).join('\n');
      const notes = [];
      SECS.forEach((k) => {
        if (k === 'units' && !d.show_units) return;
        const sec = (d.bel || {})[k]; if (!sec) return;
        for (let i = 0; i < Math.min(n, 3); i++) p.push([key[k] + (i + 1), col(sec.cols[i])]);
        if (n === 4) { const v = col(sec.cols[3]); if (v) notes.push(`${W.plain(L('c_' + k))} (${t('c.side', { n: 4 })}): ${v.replace(/\n/g, '<br />')}`); }
        if (!blank(sec.full)) { if (k === 'casualties' && n === 2) p.push(['casualties3', sec.full]); else notes.push(`${W.plain(L('c_' + k))}: ${sec.full}`); }
      });
      if (notes.length) p.push(['notes', notes.join('<br />')]);
      p.push(['campaignbox', d.campaignbox]);
      return W.wikiTpl('Infobox military conflict', p, n === 4 ? `<!-- ${t('c.side4_note')} -->` : '');
    },
    examples: []
  };

  /* exemplo original (traduzido nos 6 idiomas) */
  W.types.conflict.examples.push({
    id: 'cerro',
    data: () => ({
      conflict: T('Batalha de Cerro Alto', 'Battle of Cerro Alto', 'Batalla de Cerro Alto', 'Bataille de Cerro Alto', 'Битва при Серро-Алто', 'معركة سيرو ألتو'),
      partof: T('[[Guerra do Planalto]]', '[[Highlands War]]', '[[Guerra del Altiplano]]', '[[Guerre des Hauts-Plateaux]]', '[[Война на плоскогорье]]', '[[حرب الهضبة]]'),
      image: { src: W.svgURI('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="#e9e4d4"/><path d="M0 170Q90 90 170 140T400 110V240H0Z" fill="#b8b08d"/><path d="M60 175l30-12 30 12M260 120l30-12 30 12" stroke="#1f4e9c" stroke-width="5" fill="none"/><path d="M180 150l20 20M200 150l-20 20M330 150l20 20M350 150l-20 20" stroke="#b3261e" stroke-width="5"/><path d="M90 160Q160 80 300 100" stroke="#1f4e9c" stroke-width="3" stroke-dasharray="8 5" fill="none"/></svg>'), cap: T('Mapa das movimentações em 12 de junho', 'Map of movements on 12 June', 'Mapa de movimientos el 12 de junio', 'Carte des mouvements le 12 juin', 'Карта передвижений 12 июня', 'خريطة التحركات في 12 يونيو') },
      date: T('11–14 de junho de 1932', '11–14 June 1932', '11–14 de junio de 1932', '11–14 juin 1932', '11–14 июня 1932', '11–14 يونيو 1932'),
      place: T('Cerro Alto, [[Província do Norte]]', 'Cerro Alto, [[Northern Province]]', 'Cerro Alto, [[Provincia del Norte]]', 'Cerro Alto, [[Province du Nord]]', 'Серро-Алто, [[Северная провинция]]', 'سيرو ألتو، [[المقاطعة الشمالية]]'),
      result: T('Vitória decisiva de Aurélia\n* Fim da [[Ofensiva de Inverno]]', 'Decisive Aurelian victory\n* End of the [[Winter Offensive]]', 'Victoria decisiva de Aurelia\n* Fin de la [[Ofensiva de Invierno]]', "Victoire décisive aurélienne\n* Fin de l'[[Offensive d'hiver]]", 'Решительная победа Аурелии\n* Конец [[Зимнее наступление|Зимнего наступления]]', 'نصر أوريلي حاسم\n* نهاية [[هجوم الشتاء]]'),
      campaign_title: T('Campanhas da Guerra do Planalto', 'Highlands War campaigns', 'Campañas de la Guerra del Altiplano', 'Campagnes de la guerre des Hauts-Plateaux', 'Кампании войны на плоскогорье', 'حملات حرب الهضبة'), campaign_items: '[[Rio Seco]]\n[[Cerro Alto]]\n[[Paso Hondo]]\n[[San Telmo]]',
      nsides: '2',
      bel: {
        combatants: { cols: [[ent({ t: '[[Aurélia]]', flag: 'lib:g1' })], [ent({ t: '[[Valderra]]', flag: 'lib:g2' }), ent({ t: '[[Sur Libre]]', flag: 'lib:g3', sub: true }), ent({ hr: true }), ent({ t: T('Apoiado por:', 'Supported by:', 'Apoyado por:', 'Soutenu par :', 'При поддержке:', 'بدعم من:'), st: 'i' }), ent({ t: T('Voluntários', 'Volunteers', 'Voluntarios', 'Volontaires', 'Добровольцы', 'متطوعون'), flag: 'lib:g4', sub: true })], [], []], full: '' },
        commanders: { cols: [[ent({ t: '[[André Lacerda]]', flag: 'lib:g1' }), ent({ t: 'Tomás Reis', flag: 'lib:g1', status: 'dow' })], [ent({ t: '[[Esteban Rojas]]', flag: 'lib:g2', status: 'pow' }), ent({ t: 'Luis Ferrán', flag: 'lib:g3', status: 'kia' })], [], []], full: '' },
        units: blankSec(),
        strength: { cols: [[ent({ t: '12,000' })], [ent({ t: '15,500' })], [], []], full: '' },
        casualties: { cols: [[ent({ t: T('412 mortos', '412 killed', '412 muertos', '412 tués', '412 убитых', '412 قتيلًا') }), ent({ t: T('1.030 feridos', '1,030 wounded', '1030 heridos', '1 030 blessés', '1030 раненых', '1030 جريحًا') })], [ent({ t: T('2.100 mortos', '2,100 killed', '2100 muertos', '2 100 tués', '2100 убитых', '2100 قتيل') }), ent({ t: T('4.000 capturados', '4,000 captured', '4000 capturados', '4 000 prisonniers', '4000 пленных', '4000 أسير') })], [], []], full: T('c. 300 civis mortos', 'c. 300 civilians killed', 'c. 300 civiles muertos', 'env. 300 civils tués', 'ок. 300 погибших мирных жителей', 'نحو 300 قتيل مدني') }
      }
    })
  });
})();
