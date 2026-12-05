/* Tipo: Organização supranacional / geopolítica ({{Infobox geopolitical organization}}) */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank, esc, markup } = W; const L = W.lbl;
  const STATUS = ['full', 'associate', 'candidate', 'observer', 'suspended', 'former'];

  function memberFlag(m) {
    const f = String(m.flag || '').trim();
    if (!f) return '';
    if (W.isFlag(f)) return W.flagImg(f, 12) + '&nbsp;';
    if (W.flagRes(f)) return W.flagMini(f, 12) + '&nbsp;';
    return `<img class="wb-flagicon" src="${esc(W.imgURL(f))}" alt="" style="height:12px">&nbsp;`;
  }
  const memberName = (m) => (!blank(m.name) ? m.name : W.isFlag(m.flag) ? `[[${W.countryName(m.flag)}]]` : W.flagName(m.flag) ? `[[${W.flagName(m.flag)}]]` : '');

  W.types.organization = {
    icon: '🌐',
    sections: [
      { id: 'o_main', fields: [F.text('name'), F.list('native_names', [F.text('lang', { w: 'half', ph: 'ph.langcode' }), F.text('name', { w: 'half' })], { sum: (it) => it.name }), F.text('abbreviation', { w: 'half' }), F.text('otype', { w: 'half' }), F.img('flag'), F.img('emblem'), F.text('motto'), F.text('anthem'), F.img('map')] },
      { id: 'o_geo', fields: [F.text('headquarters', { w: 'half' }), F.text('admin_center_type', { w: 'half', ph: 'ph.admin_center_type' }), F.text('coordinates', { w: 'half', ph: 'ph.coords' }), F.text('largest_city', { w: 'half' }), F.text('largest_city_type', { w: 'half' }),
          F.area('languages', { ph: 'ph.lines' }), F.text('languages_type', { w: 'half' }), F.area('working_languages', { ph: 'ph.lines' }), F.text('demonym')] },
      {
        id: 'o_members', fields: [
          F.note('org_members_hint'), F.text('membership_type', { w: 'half', ph: 'ph.membership_type' }), F.chk('group_status', { def: true }), F.chk('collapse_lists'),
          F.list('members', [F.text('name', { w: 'half' }), F.flag('flag', { w: 'half' }), F.sel('status', STATUS), F.text('since', { w: 'half' })], { sum: (it) => it.name || (W.isFlag(it.flag) ? W.countryName(it.flag) : W.flagName(it.flag)) || it.flag, bulk: true })
        ]
      },
      { id: 'o_gov', fields: [F.list('leaders', [F.text('title', { w: 'half' }), F.text('name', { w: 'half' })], { sum: (it) => it.title + ' — ' + it.name }), F.text('legislature'), F.text('upper_house', { w: 'half' }), F.text('lower_house', { w: 'half' }), F.text('sovereignty_type', { w: 'half' }), F.text('sovereignty_note', { w: 'half' }), F.list('events', [F.text('event', { w: 'half' }), F.text('date', { w: 'half' })], { sum: (it) => it.event })] },
      { id: 'o_data', fields: [F.num('area_km2'), F.text('area_rank', { w: 'half' }), F.num('water_pct'), F.num('population'), F.text('pop_year', { w: 'half' }), F.text('pop_rank', { w: 'half' }),
          F.text('gdp_ppp', { w: 'half' }), F.text('gdp_ppp_rank', { w: 'half' }), F.text('gdp_ppp_pc', { w: 'half' }), F.text('gdp_ppp_pc_rank', { w: 'half' }), F.text('gdp_nom', { w: 'half' }), F.text('gdp_nom_rank', { w: 'half' }), F.text('gdp_nom_pc', { w: 'half' }), F.text('gdp_nom_pc_rank', { w: 'half' }), F.text('gdp_year', { w: 'half' }),
          F.num('gini'), F.text('gini_year', { w: 'half' }), F.sel('gini_change', ['', 'increase', 'decrease', 'steady']), F.num('hdi'), F.text('hdi_year', { w: 'half' }), F.sel('hdi_change', ['', 'increase', 'decrease', 'steady']), F.text('hdi_rank', { w: 'half' }),
          F.text('currency'), F.text('timezone', { w: 'half' }), F.text('utc_offset', { w: 'half' }), F.text('dst', { w: 'half' }), F.sel('drives_on', ['', 'right', 'left']), F.text('calling_code', { w: 'half' }), F.text('cctld', { w: 'half' }), F.text('website')] }
    ],
    titleOf: (d) => d.name,
    build(b, d) {
      const nat = (d.native_names || []).filter((n) => !blank(n.name));
      b.title(d.name, 'name', null, d.abbreviation);
      if (nat.length) b.full(nat.map((n) => `''${n.name}''`).join('\n'), 'native_names');
      b.imgs([Object.assign({ f: 'flag' }, d.flag, { cap: d.flag.cap || (d.flag.src ? L('flag_cap') : '') }), Object.assign({ f: 'emblem' }, d.emblem, { cap: d.emblem.cap || (d.emblem.src ? L('emblem_cap') : '') })], 'flag');
      if (!blank(d.motto)) b.full(`'''${L('motto')}:''' ''${d.motto}''`, 'motto');
      if (!blank(d.anthem)) b.full(`'''${L('anthem')}:''' ''${d.anthem}''`, 'anthem');
      b.img(d.map, 'map');
      b.row(d.admin_center_type || L('headquarters'), [d.headquarters, blank(d.coordinates) ? '' : `<small>${d.coordinates}</small>`].filter((x) => !blank(x)).join('\n'), 'headquarters');
      b.row(d.largest_city_type || L('largest_city'), d.largest_city, 'largest_city');
      b.row(d.languages_type || L('languages'), W.lines(d.languages).join('\n'), 'languages');
      b.row(L('working_languages'), W.lines(d.working_languages).join('\n'), 'working_languages');
      b.row(L('demonym'), d.demonym, 'demonym');
      b.row(L('otype'), d.otype, 'otype');
      const ms = (d.members || []).filter((m) => !blank(memberName(m)));
      if (ms.length) {
        const item = (m) => `<div>${memberFlag(m)}${markup(memberName(m))}${blank(m.since) ? '' : ` <small>(${esc(m.since)})</small>`}</div>`;
        const mdItem = (m) => `${W.flagEmoji(m.flag) ? W.flagEmoji(m.flag) + ' ' : ''}${W.markupMD(memberName(m))}${blank(m.since) ? '' : ` (${m.since})`}`;
        const groups = d.group_status ? STATUS.map((s) => [s, ms.filter((m) => (m.status || 'full') === s)]).filter((g) => g[1].length) : [['', ms]];
        const html = groups.map(([s, arr]) => W.collapsible(s ? esc(t('st.' + s)) : '', arr.length, arr.map(item).join(''), d.collapse_lists)).join('<div style="height:4px"></div>');
        b.row(L('membership'), ' ', 'members');
        b.raw(html, groups.map(([s, arr]) => `${s ? `**${t('st.' + s)}** (${arr.length}): ` : ''}${arr.map(mdItem).join(', ')}`).join('\n\n'), 'members',
          groups.map(([s, arr]) => `${s ? `'''${t('st.' + s)}'''<br />` : ''}${arr.map((m) => (W.isAnyFlag(m.flag) ? `{{flagicon|${String(m.flag).trim()}}} ` : '') + memberName(m)).join('<br />')}`).join('<br />'));
      }
      b.group(L('leaders'), 'leaders', () => (d.leaders || []).forEach((l, i) => { if (!blank(l.name)) b.sub(l.title, l.name, `leaders.${i}`); }));
      b.row(L('legislature'), d.legislature, 'legislature');
      b.group(L('establishment'), 'events', () => (d.events || []).forEach((e, i) => { if (!blank(e.event)) b.sub(e.event, e.date || ' ', `events.${i}`); }));
      b.group(L('area'), 'area_km2', () => b.sub(L('total'), blank(d.area_km2) ? '' : W.areaText(d.area_km2), 'area_km2'));
      b.group(L('population'), 'population', () => {
        const p = W.num(d.population);
        b.sub(blank(d.pop_year) ? L('estimate') : `${L('estimate')} (${d.pop_year})`, blank(d.population) ? '' : (isFinite(p) ? W.fmt(p) : d.population) + W.rankTxt(d.pop_rank), 'population');
        b.sub(L('density'), W.density(d.population, d.area_km2), 'population');
      });
      const gy = (l) => (blank(d.gdp_year) ? l : `${l} (${d.gdp_year})`);
      const rk = W.rankTxt;
      b.group(gy(L('gdp_ppp')), 'gdp_ppp', () => { b.sub(L('total'), blank(d.gdp_ppp) ? '' : d.gdp_ppp + rk(d.gdp_ppp_rank), 'gdp_ppp'); b.sub(L('per_capita'), blank(d.gdp_ppp_pc) ? '' : W.money(d.gdp_ppp_pc) + rk(d.gdp_ppp_pc_rank), 'gdp_ppp_pc'); });
      b.group(gy(L('gdp_nom')), 'gdp_nom', () => { b.sub(L('total'), blank(d.gdp_nom) ? '' : d.gdp_nom + rk(d.gdp_nom_rank), 'gdp_nom'); b.sub(L('per_capita'), blank(d.gdp_nom_pc) ? '' : W.money(d.gdp_nom_pc) + rk(d.gdp_nom_pc_rank), 'gdp_nom_pc'); });
      const g = W.num(d.gini), h = W.num(d.hdi);
      b.row(blank(d.gini_year) ? L('gini') : `${L('gini')} (${d.gini_year})`, isFinite(g) ? `${W.changeArrow(d.gini_change)}${W.fmt(g, 1)}<br>${W.giniText(g)}` : d.gini, 'gini');
      b.row(blank(d.hdi_year) ? L('hdi') : `${L('hdi')} (${d.hdi_year})`, isFinite(h) ? `${W.changeArrow(d.hdi_change)}${W.fmt(h, 3)}<br>${W.hdiText(h)}${rk(d.hdi_rank)}` : d.hdi, 'hdi');
      b.row(L('currency'), d.currency, 'currency');
      b.row(L('timezone'), [d.timezone, blank(d.utc_offset) ? '' : `(UTC${/^[+−-]/.test(d.utc_offset) ? '' : '+'}${d.utc_offset})`].filter((x) => !blank(x)).join(' '), 'timezone');
      b.sub(L('dst'), d.dst, 'dst');
      b.row(L('drives_on'), d.drives_on ? t('o.' + d.drives_on) : '', 'drives_on');
      b.row(L('calling_code'), d.calling_code, 'calling_code');
      b.row(L('cctld'), d.cctld, 'cctld');
      if (!blank(d.website)) b.row(L('website'), `{{URL|${d.website}}}`, 'website');
    },
    article(d) {
      const ms = (d.members || []).filter((m) => !blank(memberName(m)));
      if (!ms.length) return [];
      return [{ title: t('art.members'), html: `<table class="wp-table"><tr><th>${esc(L('member'))}</th><th>${esc(L('status'))}</th><th>${esc(L('since'))}</th></tr>${ms.map((m) => `<tr><td>${memberFlag(m)}${markup(memberName(m))}</td><td>${esc(t('st.' + (m.status || 'full')))}</td><td>${esc(m.since || '')}</td></tr>`).join('')}</table>` }];
    },
    wiki(d) {
      const ms = (d.members || []).filter((m) => !blank(memberName(m)));
      const p = [['name', d.name], ['linking_name', d.name], ['image_flag', W.wikiImg(d.flag)], ['image_symbol', W.wikiImg(d.emblem)], ['motto', d.motto], ['anthem', d.anthem], ['image_map', W.wikiImg(d.map)], ['map_caption', d.map.cap],
        ['admin_center_type', d.admin_center_type], ['admin_center', d.headquarters], ['largest_city_type', d.largest_city_type], ['largest_city', d.largest_city], ['languages_type', d.languages_type], ['languages', W.wikiList(W.lines(d.languages))], ['languages2_type', blank(d.working_languages) ? '' : t('f.working_languages')], ['languages2', W.wikiList(W.lines(d.working_languages))], ['membership_type', d.membership_type], ['demonym', d.demonym], ['org_type', d.otype],
        ['membership', W.wikiList(ms.map((m) => (W.isAnyFlag(m.flag) ? `{{flagicon|${String(m.flag).trim()}}} ` : '') + memberName(m) + (m.status && m.status !== 'full' ? ` (${t('st.' + m.status)})` : '')))]];
      (d.leaders || []).forEach((l, i) => p.push([`leader_title${i + 1}`, l.title], [`leader_name${i + 1}`, l.name]));
      p.push(['legislature', d.legislature], ['upper_house', d.upper_house], ['lower_house', d.lower_house], ['sovereignty_type', d.sovereignty_type], ['sovereignty_note', d.sovereignty_note]);
      (d.events || []).forEach((e, i) => p.push([`established_event${i + 1}`, e.event], [`established_date${i + 1}`, e.date]));
      p.push(['area_km2', d.area_km2], ['area_rank', d.area_rank], ['percent_water', d.water_pct], ['population_estimate', d.population], ['population_estimate_rank', d.pop_rank], ['GDP_PPP_rank', d.gdp_ppp_rank], ['GDP_nominal_rank', d.gdp_nom_rank], ['Gini', d.gini], ['Gini_year', d.gini_year], ['Gini_change', d.gini_change], ['HDI_change', d.hdi_change], ['HDI_rank', d.hdi_rank], ['utc_offset', d.utc_offset], ['DST', d.dst], ['drives_on', d.drives_on], ['population_estimate_year', d.pop_year], ['GDP_PPP', d.gdp_ppp], ['GDP_PPP_per_capita', d.gdp_ppp_pc], ['GDP_nominal', d.gdp_nom], ['GDP_nominal_per_capita', d.gdp_nom_pc], ['GDP_PPP_year', d.gdp_year], ['HDI', d.hdi], ['HDI_year', d.hdi_year], ['currency', d.currency], ['time_zone', d.timezone], ['calling_code', d.calling_code], ['cctld', d.cctld], ['website', blank(d.website) ? '' : `{{URL|${d.website}}}`]);
      return W.wikiTpl('Infobox geopolitical organization', p);
    },
    examples: [{
      id: 'boreal',
      data: () => ({
        name: T('Confederação Boreal', 'Boreal Confederation', 'Confederación Boreal', 'Confédération boréale', 'Бореальная конфедерация', 'الكونفدرالية الشمالية'), abbreviation: 'CB',
        native_names: [{ lang: 'no', name: 'Nordlige Konføderasjonen' }, { lang: 'fi', name: 'Pohjoinen liittovaltio' }],
        otype: T('União política e econômica supranacional', 'Supranational political and economic union', 'Unión política y económica supranacional', 'Union politique et économique supranationale', 'Наднациональный политический и экономический союз', 'اتحاد سياسي واقتصادي فوق وطني'),
        flag: { src: W.stripesFlag(['#0d3b66', '#0d3b66'], 'h', `<path d="M0 170H600V230H0zM200 0H260V400H200z" fill="#fff"/><path d="${W.starPath(230, 200, 22)}" fill="#ee964b"/>`) },
        emblem: { src: W.emblemSVG('BOREALIS', '#0d3b66') },
        headquarters: '[[Valmora]]', languages: T('Norueguês\nFinlandês\nSueco', 'Norwegian\nFinnish\nSwedish', 'Noruego\nFinés\nSueco', 'Norvégien\nFinnois\nSuédois', 'Норвежский\nФинский\nШведский', 'النرويجية\nالفنلندية\nالسويدية'),
        members: [{ flag: 'no', status: 'full', since: '1961' }, { flag: 'fi', status: 'full', since: '1961' }, { flag: 'se', status: 'full', since: '1963' }, { flag: 'is', status: 'associate', since: '1990' }, { flag: 'dk', status: 'observer', since: '2001' }, { flag: 'ee', status: 'candidate' }],
        leaders: [{ title: T('Presidente do Conselho', 'President of the Council', 'Presidente del Consejo', 'Président du Conseil', 'Председатель Совета', 'رئيس المجلس'), name: '[[Ingrid Saltvik]]' }],
        legislature: T('Assembleia Boreal', 'Boreal Assembly', 'Asamblea Boreal', 'Assemblée boréale', 'Бореальная ассамблея', 'الجمعية الشمالية'),
        events: [{ event: T('[[Tratado de Valmora]]', '[[Treaty of Valmora]]', '[[Tratado de Valmora]]', '[[Traité de Valmora]]', '[[Договор Валморы]]', '[[معاهدة فالمورا]]'), date: '14 III 1961' }],
        area_km2: '1291000', population: '27410000', pop_year: '2025', hdi: '0.948', hdi_year: '2024', currency: T('Coroa boreal', 'Boreal krone', 'Corona boreal', 'Couronne boréale', 'Бореальная крона', 'الكرونة الشمالية'), website: 'boreal.example.int'
      })
    }]
  };
})();
