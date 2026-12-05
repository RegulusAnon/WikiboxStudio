/* Tipo militar: organização militar (forças armadas, unidades, milícias…) — o conflito fica em conflict.js */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank, esc, markup } = W; const L = W.lbl;
  const nat = (d) => d.kind === 'national';
  const fac = (d) => ['militia', 'paramilitary', 'insurgent'].includes(d.kind);
  const AIR = ['attack', 'bomber', 'electronic', 'fighter', 'interceptor', 'patrol', 'recon', 'trainer', 'transport', 'tanker', 'helicopter', 'helicopter_attack', 'helicopter_utility', 'uav'];
  const H = (k, o) => F.text(k, Object.assign({ w: 'half' }, o));
  const ls = (s) => W.lines(s).join('\n');

  W.types.military = {
    icon: '🎖️',
    /** país, lealdade, aliados e oponentes passaram de texto para itens com bandeira (v1.2.3) */
    upgrade(d) {
      ['country', 'allegiance', 'allies', 'opponents'].forEach((k) => { if (typeof d[k] === 'string') d[k] = W.Items.fromText(d[k]); });
      return d;
    },
    sections: [
      { id: 'm_main', fields: [F.sel('kind', ['unit', 'national', 'militia', 'paramilitary', 'insurgent', 'fictional'].map((k) => [k, 'mk.' + k]), { w: '' }), F.text('name'), F.text('native_name'), F.img('image'), F.img('image2')] },
      {
        id: 'm_basic', fields: [
          F.text('active_start', { w: 'half' }), F.text('active_end', { w: 'half' }), F.chk('present'), F.text('disbanded', { w: 'half' }),
          F.text('founded', { w: 'half', show: nat }), F.text('current_form', { w: 'half', show: nat }),
          F.items('country'), F.items('allegiance'), F.text('branch', { w: 'half' }), F.area('service_branches', { ph: 'ph.lines', show: nat }),
          F.text('mtype', { w: 'half' }), F.text('role', { w: 'half' }), F.text('size', { w: 'half' }), F.text('part_of', { w: 'half' }), F.text('command_structure', { w: 'half' }),
          F.text('garrison', { w: 'half' }), H('garrison_label', { ph: 'ph.garrison_label' }), F.text('nickname', { w: 'half' }), F.text('patron', { w: 'half' }), F.text('motto', { w: 'half' }), H('colors_label', { ph: 'ph.colors_label' }),
          F.list('mcolors', [F.color('color'), F.text('name', { w: 'half' })], { sum: (it) => it.name || it.color, color: 'color' }),
          F.text('march', { w: 'half' }), F.text('mascot', { w: 'half' }), F.text('anniversaries'), F.area('equipment', { ph: 'ph.lines' }), H('equipment_label'), F.area('engagements', { ph: 'ph.lines' }), H('battles_label', { ph: 'ph.battles_label' }), F.area('decorations', { ph: 'ph.lines' }), F.area('battle_honours', { ph: 'ph.lines' }), H('battle_honours_label'), H('flying_hours'), F.text('website')
        ]
      },
      { id: 'm_cmd', fields: [F.list('commanders', [F.text('title', { w: 'half' }), F.text('name', { w: 'half' })], { sum: (it) => it.title + ' — ' + it.name }), F.area('notable_commanders', { ph: 'ph.lines' })] },
      {
        id: 'm_faction', show: fac, fields: [F.area('ideology', { ph: 'ph.lines' }), H('political_position'), F.area('motives', { ph: 'ph.lines' }), H('area_ops'), H('status_f'), H('revenue'),
          H('predecessor_f'), H('successor_f'), F.items('allies'), F.items('opponents'), F.area('designated_terror', { ph: 'ph.lines' })]
      },
      { id: 'm_personnel', show: nat, fields: [H('military_age'), H('conscription'), H('manpower_age'), H('available'), H('fit'), H('reaching'), H('active_personnel'), H('reserve_personnel'), H('deployed')] },
      { id: 'm_exp', show: nat, fields: [H('budget'), H('percent_gdp'), F.area('domestic_suppliers', { ph: 'ph.lines' }), F.area('foreign_suppliers', { ph: 'ph.lines' }), H('imports'), H('exports'), H('history_link'), H('ranks_link')] },
      { id: 'm_aircraft', fields: [F.note('aircraft_hint'), F.list('aircraft', [F.sel('role', AIR.map((k) => [k, 'air.' + k])), F.text('types', { w: '' })], { sum: (it) => it.types })] },
      { id: 'm_insignia', fields: [F.list('insignia', [F.text('label'), F.img('image')], { sum: (it) => it.label })] }
    ],
    style: { headerBg: '#b0c4de' },
    defaults: { kind: 'unit' },
    titleOf: (d) => d.name,
    build(b, d) {
      b.title(d.name, 'name');
      if (!blank(d.native_name)) b.full(`''${d.native_name}''`, 'native_name');
      b.imgs([Object.assign({ f: 'image' }, d.image), Object.assign({ f: 'image2' }, d.image2)], 'image');
      if (!blank(d.active_start)) b.row(L('active'), `${d.active_start}${d.present ? '–' + t('present') : blank(d.active_end) ? '' : '–' + d.active_end}`, 'active_start');
      b.row(L('disbanded'), d.disbanded, 'disbanded');
      b.row(L('founded'), d.founded, 'founded');
      b.row(L('current_form'), d.current_form, 'current_form');
      b.itemsRow(L('country'), d.country, 'country');
      b.itemsRow(L('allegiance'), d.allegiance, 'allegiance');
      b.row(L('branch'), d.branch, 'branch');
      b.row(L('service_branches'), ls(d.service_branches), 'service_branches');
      b.row(L('mtype'), d.mtype, 'mtype');
      b.row(L('role'), d.role, 'role');
      b.row(L('size'), d.size, 'size');
      b.row(L('part_of'), d.part_of, 'part_of');
      b.row(L('command_structure'), d.command_structure, 'command_structure');
      b.row(d.garrison_label || (nat(d) || fac(d) ? L('headquarters') : L('garrison')), d.garrison, 'garrison');
      b.row(L('nickname'), d.nickname, 'nickname');
      b.row(L('patron'), d.patron, 'patron');
      b.row(L('motto'), blank(d.motto) ? '' : `''${d.motto}''`, 'motto');
      b.row(d.colors_label || L('colours'), (d.mcolors || []).filter((c) => W.safeColor(c.color)).map((c) => `{{color box|${c.color}}} ${c.name || ''}`.trim()).join('\n'), 'mcolors');
      b.row(L('march'), d.march, 'march');
      b.row(L('mascot'), d.mascot, 'mascot');
      b.row(L('anniversaries'), d.anniversaries, 'anniversaries');
      if (fac(d)) {
        b.row(L('ideology'), ls(d.ideology), 'ideology'); b.row(L('political_position'), d.political_position, 'political_position');
        b.row(L('motives'), ls(d.motives), 'motives'); b.row(L('area_ops'), d.area_ops, 'area_ops'); b.row(L('status_f'), d.status_f, 'status_f'); b.row(L('revenue'), d.revenue, 'revenue');
        b.row(L('predecessor_f'), d.predecessor_f, 'predecessor_f'); b.row(L('successor_f'), d.successor_f, 'successor_f');
        b.itemsRow(L('allies'), d.allies, 'allies'); b.itemsRow(L('opponents'), d.opponents, 'opponents');
      }
      b.row(d.equipment_label || L('equipment'), ls(d.equipment), 'equipment');
      b.row(d.battles_label || L('engagements'), ls(d.engagements), 'engagements');
      b.row(L('decorations'), ls(d.decorations), 'decorations');
      b.row(d.battle_honours_label || L('battle_honours'), ls(d.battle_honours), 'battle_honours');
      b.row(L('flying_hours'), d.flying_hours, 'flying_hours');
      if (fac(d)) b.row(L('designated_terror'), ls(d.designated_terror), 'designated_terror');
      if (!blank(d.website)) b.row(L('website'), `{{URL|${d.website}}}`, 'website');
      b.group(nat(d) ? L('leadership') : L('commanders'), 'commanders', () => {
        (d.commanders || []).forEach((c, i) => { if (!blank(c.name)) b.row(c.title, c.name, `commanders.${i}`); });
        b.row(L('notable_commanders'), ls(d.notable_commanders), 'notable_commanders');
      });
      if (nat(d)) {
        b.group(L('personnel'), 'military_age', () => {
          ['military_age', 'conscription'].forEach((k) => b.row(L(k), d[k], k));
          b.groupRow(blank(d.manpower_age) ? L('manpower') : `${L('manpower')} (${d.manpower_age})`, '', 'manpower_age', () => ['available', 'fit', 'reaching'].forEach((k) => b.sub(L(k), d[k], k)));
          ['active_personnel', 'reserve_personnel', 'deployed'].forEach((k) => b.row(L(k), d[k], k));
        });
        b.group(L('expenditures'), 'budget', () => { b.row(L('budget'), d.budget, 'budget'); b.row(L('percent_gdp'), d.percent_gdp, 'percent_gdp'); });
        b.group(L('industry'), 'domestic_suppliers', () => { b.row(L('domestic_suppliers'), ls(d.domestic_suppliers), 'domestic_suppliers'); b.row(L('foreign_suppliers'), ls(d.foreign_suppliers), 'foreign_suppliers'); b.row(L('imports'), d.imports, 'imports'); b.row(L('exports'), d.exports, 'exports'); });
        b.group(L('related'), 'history_link', () => { b.row(L('history_link'), d.history_link, 'history_link'); b.row(L('ranks_link'), d.ranks_link, 'ranks_link'); });
      }
      b.group(L('aircraft_hdr'), 'aircraft', () => (d.aircraft || []).forEach((a, i) => { if (!blank(a.types)) b.row(t('air.' + a.role), W.lines(a.types).join('\n'), `aircraft.${i}`); }));
      b.group(L('insignia'), 'insignia', () => {
        (d.insignia || []).forEach((x, i) => {
          if (!x.image || blank(x.image.src)) return;
          b.add({ k: 'row', label: x.label || '', value: ' ', f: `insignia.${i}`, img: x.image });
        });
      });
      b.items.forEach((it) => { if (it.img) { it.k = 'raw'; it.html = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${markup(it.label)}</b><img src="${esc(W.imgURL(it.img.src))}" alt="" style="width:${+it.img.w || 80}px;max-width:60%"></div>`; it.md = `**${W.markupMD(it.label)}**`; } });
    },
    wiki(d) {
      const tpl = nat(d) ? 'Infobox national military' : d.kind === 'insurgent' || d.kind === 'militia' || d.kind === 'paramilitary' ? 'Infobox war faction' : 'Infobox military unit';
      const im = d.image || {};
      const p = nat(d)
        ? [['name', d.name], ['native_name', d.native_name], ['image', W.wikiImg(im)], ['caption', im.cap], ['founded', d.founded], ['current_form', d.current_form], ['branches', W.wikiList(W.lines(d.service_branches))], ['headquarters', d.garrison], ['website', d.website]]
        : [['unit_name', d.name], ['native_name', d.native_name], ['image', W.wikiImg(im)], ['caption', im.cap], ['dates', blank(d.active_start) ? '' : `${d.active_start}–${d.present ? 'present' : d.active_end}`], ['disbanded', d.disbanded], ['country', W.Items.wiki(d.country)], ['allegiance', W.Items.wiki(d.allegiance)], ['branch', d.branch], ['type', d.mtype], ['role', d.role], ['size', d.size], ['command_structure', d.command_structure || d.part_of], ['garrison', d.garrison], ['nickname', d.nickname], ['motto', d.motto], ['colors', (d.mcolors || []).map((c) => `{{color box|${c.color}}} ${c.name || ''}`.trim()).join('<br />')], ['march', d.march], ['mascot', d.mascot], ['anniversaries', d.anniversaries], ['equipment', W.wikiList(W.lines(d.equipment))], ['battles', W.wikiList(W.lines(d.engagements))], ['decorations', W.wikiList(W.lines(d.decorations))], ['battle_honours', W.wikiList(W.lines(d.battle_honours))], ['website', d.website]];
      (d.commanders || []).forEach((c, i) => { if (nat(d)) p.push([`commander${i + 1}`, c.name], [`commander${i + 1}_label`, c.title]); else p.push([`commander${i + 1}`, c.name], [`commander${i + 1}_label`, c.title]); });
      if (!nat(d)) p.push(['notable_commanders', W.wikiList(W.lines(d.notable_commanders))]);
      if (fac(d)) p.push(['ideology', W.wikiList(W.lines(d.ideology))], ['position', d.political_position], ['motives', W.wikiList(W.lines(d.motives))], ['area', d.area_ops], ['status', d.status_f], ['revenue', d.revenue], ['predecessor', d.predecessor_f], ['successor', d.successor_f], ['allies', W.Items.wiki(d.allies)], ['opponents', W.Items.wiki(d.opponents)], ['designated_as_terror_group_by', W.wikiList(W.lines(d.designated_terror))]);
      if (!nat(d)) p.push(['garrison_label', d.garrison_label], ['patron', d.patron], ['colors_label', d.colors_label], ['equipment_label', d.equipment_label], ['battles_label', d.battles_label], ['battle_honours_label', d.battle_honours_label], ['flying_hours', d.flying_hours]);
      (d.aircraft || []).forEach((a) => { if (!blank(a.types)) p.push([`aircraft_${a.role}`, W.lines(a.types).join(', ')]); });
      if (nat(d)) p.push(['manpower_age', d.manpower_age], ['available', d.available], ['fit', d.fit], ['reaching', d.reaching], ['imports', d.imports], ['exports', d.exports]);
      if (nat(d)) p.push(['age', d.military_age], ['conscription', d.conscription], ['active', d.active_personnel], ['reserve', d.reserve_personnel], ['deployed', d.deployed], ['amount', d.budget], ['percent_GDP', d.percent_gdp], ['domestic_suppliers', W.wikiList(W.lines(d.domestic_suppliers))], ['foreign_suppliers', W.wikiList(W.lines(d.foreign_suppliers))], ['history', d.history_link], ['ranks', d.ranks_link]);
      (d.insignia || []).forEach((x, i) => p.push([`identification_symbol${i ? '_' + (i + 1) : ''}`, W.wikiImg(x.image) ? `[[File:${W.wikiImg(x.image)}|80px]]` : ''], [`identification_symbol${i ? '_' + (i + 1) : ''}_label`, x.label]));
      return W.wikiTpl(tpl, p);
    },
    examples: [
      {
        id: 'regiment', data: () => ({
          kind: 'unit', name: T('1º Regimento de Granadeiros', '1st Grenadier Regiment', '1.er Regimiento de Granaderos', '1er régiment de grenadiers', '1-й гренадерский полк', 'فوج الرماة الأول'),
          image: { src: W.natoSymbol({ aff: 'friend', fn: 'infantry', ech: 'regiment' }), w: 160, cap: T('Símbolo da unidade (APP-6)', 'Unit symbol (APP-6)', 'Símbolo de la unidad (APP-6)', 'Symbole de l\'unité (APP-6)', 'Условный знак (APP-6)', 'رمز الوحدة (APP-6)') },
          active_start: '1831', present: true, country: '{{flag|br|Aurélia}}', branch: T('[[Exército]]', '[[Army]]', '[[Ejército]]', '[[Armée de terre]]', '[[Сухопутные войска]]', '[[الجيش]]'),
          mtype: T('[[Infantaria]]', '[[Infantry]]', '[[Infantería]]', '[[Infanterie]]', '[[Пехота]]', '[[مشاة]]'), role: T('Infantaria mecanizada; guarda cerimonial', 'Mechanized infantry; ceremonial guard', 'Infantería mecanizada; guardia ceremonial', 'Infanterie mécanisée ; garde d\'honneur', 'Мотопехота; почётный караул', 'مشاة آلية؛ حرس شرف'),
          size: T('~2.400 militares', '~2,400 personnel', '~2400 efectivos', '~2 400 militaires', '~2400 военнослужащих', '~2400 فرد'), part_of: T('[[1ª Divisão de Exército]]', '[[1st Army Division]]', '[[1.ª División de Ejército]]', '[[1re division d\'armée]]', '[[1-я армейская дивизия]]', '[[الفرقة الأولى]]'),
          garrison: '[[Porto Celeste]]', nickname: T('"Dragões do Sul"', '"Southern Dragoons"', '"Dragones del Sur"', '« Dragons du Sud »', '«Южные драгуны»', '"تنانين الجنوب"'),
          motto: T('Sempre firmes', 'Ever steadfast', 'Siempre firmes', 'Toujours fermes', 'Всегда стойкие', 'ثابتون دائمًا'), mcolors: [{ color: '#0b4ea2', name: T('Azul', 'Blue', 'Azul', 'Bleu', 'Синий', 'أزرق') }, { color: '#f2b01e', name: T('Ouro', 'Gold', 'Oro', 'Or', 'Золотой', 'ذهبي') }],
          engagements: T('[[Guerra do Prata (1851)]]\n[[Revolta Federalista]]', '[[Platine War (1851)]]\n[[Federalist Revolt]]', '[[Guerra Grande (1851)]]\n[[Revuelta federalista]]', '[[Guerre de la Plata (1851)]]\n[[Révolte fédéraliste]]', '[[Лаплатская война (1851)]]\n[[Федералистское восстание]]', '[[حرب بلاتين (1851)]]\n[[الثورة الفيدرالية]]'),
          commanders: [{ title: T('Comandante atual', 'Current commander', 'Comandante actual', 'Commandant actuel', 'Командир', 'القائد الحالي'), name: T('Cel. [[André Lacerda]]', 'Col. [[André Lacerda]]', 'Cnel. [[André Lacerda]]', 'Col. [[André Lacerda]]', 'полк. [[Андре Ласерда]]', 'العقيد [[أندريه لاسيردا]]') }],
          insignia: [{ label: T('Estandarte', 'Standard', 'Estandarte', 'Étendard', 'Штандарт', 'الراية'), image: { src: W.stripesFlag(['#0b4ea2', '#f2b01e', '#0b4ea2'], 'v'), w: 70 } }]
        })
      },
      {
        id: 'front', data: () => ({
          kind: 'insurgent', name: T('Frente de Libertação do Sul', 'Southern Liberation Front', 'Frente de Liberación del Sur', 'Front de libération du Sud', 'Фронт освобождения Юга', 'جبهة تحرير الجنوب'), native_name: 'FLS',
          image: { src: W.makeFlag({ layout: 'h', n: 2, colors: ['#111111', '#c0392b'], emblem: 'star', pos: 'center', ecolor: '#ffffff' }), w: 160, cap: T('Bandeira da FLS', 'Flag of the SLF', 'Bandera del FLS', 'Drapeau du FLS', 'Флаг ФОЮ', 'علم الجبهة') },
          active_start: '1968', active_end: '1994', ideology: T('[[Nacionalismo de esquerda]]\n[[Separatismo]]', '[[Left-wing nationalism]]\n[[Separatism]]', '[[Nacionalismo de izquierda]]\n[[Separatismo]]', '[[Nationalisme de gauche]]\n[[Séparatisme]]', '[[Левый национализм]]\n[[Сепаратизм]]', '[[قومية يسارية]]\n[[انفصالية]]'),
          political_position: T('[[Extrema-esquerda]]', '[[Far-left]]', '[[Extrema izquierda]]', '[[Extrême gauche]]', '[[Ультралевые]]', '[[أقصى اليسار]]'), area_ops: T('Província do Sul', 'Southern Province', 'Provincia del Sur', 'Province du Sud', 'Южная провинция', 'المقاطعة الجنوبية'),
          size: '3,000–5,000', status_f: T('Desmobilizada (acordo de paz de 1994)', 'Disbanded (1994 peace agreement)', 'Desmovilizado (acuerdo de paz de 1994)', 'Démobilisé (accord de paix de 1994)', 'Распущен (мирное соглашение 1994 года)', 'منحلّة (اتفاق سلام 1994)'),
          allies: '{{flagicon|cu}} Cuba', opponents: '{{flag|br|Aurélia}}', commanders: [{ title: T('Comandante', 'Commander', 'Comandante', 'Commandant', 'Командир', 'القائد'), name: '[[Rosa Quintana]]' }],
          engagements: T('[[Insurgência do Sul]]', '[[Southern insurgency]]', '[[Insurgencia del Sur]]', '[[Insurrection du Sud]]', '[[Южное восстание]]', '[[تمرد الجنوب]]')
        })
      },
      {
        id: 'forces', data: () => ({
          kind: 'national', name: T('Forças Armadas de Aurélia', 'Aurelian Armed Forces', 'Fuerzas Armadas de Aurelia', 'Forces armées auréliennes', 'Вооружённые силы Аурелии', 'القوات المسلحة الأوريلية'),
          image: { src: W.emblemSVG('FAA', '#2f4f2f', '#f4f1e8'), w: 150 },
          founded: '1824', current_form: '1988', service_branches: T('[[Exército de Aurélia|Exército]]\n[[Marinha de Aurélia|Marinha]]\n[[Força Aérea de Aurélia|Força Aérea]]', '[[Aurelian Army|Army]]\n[[Aurelian Navy|Navy]]\n[[Aurelian Air Force|Air Force]]', '[[Ejército]]\n[[Armada]]\n[[Fuerza Aérea]]', '[[Armée de terre]]\n[[Marine]]\n[[Armée de l\'air]]', '[[Сухопутные войска]]\n[[ВМС]]\n[[ВВС]]', '[[القوات البرية]]\n[[البحرية]]\n[[القوات الجوية]]'),
          garrison: '[[Porto Celeste]]',
          commanders: [{ title: T('Comandante supremo', 'Commander-in-Chief', 'Comandante en jefe', 'Chef des armées', 'Верховный главнокомандующий', 'القائد الأعلى'), name: '[[Marcos Albuquerque]]' }, { title: T('Ministro da Defesa', 'Minister of Defence', 'Ministro de Defensa', 'Ministre de la Défense', 'Министр обороны', 'وزير الدفاع'), name: '[[Paulo Dantas]]' }],
          military_age: '18', conscription: T('Não', 'No', 'No', 'Non', 'Нет', 'لا'), active_personnel: '142,000', reserve_personnel: '310,000',
          budget: 'US$ 12.4 billion (2025)', percent_gdp: '1.6% (2025)'
        })
      }
    ]
  };
})();
