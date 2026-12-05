/* Tipo: Nação / país / entidade política ({{Infobox country}}) */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank } = W; const L = W.lbl;

  W.parseItems = function (txt) {
    return W.lines(txt).map((ln) => {
      const m = /^(.*?)\s*[=:]\s*(-?[\d.,]+)\s*%?\s*(?:\|\s*(#[0-9a-f]{3,8}|[a-z]+))?\s*(?:\|\s*(.*))?$/i.exec(ln);
      if (!m) return { label: ln, value: NaN };
      return { label: m[1], value: W.num(m[2]), color: m[3] || '', desc: m[4] || '' };
    });
  };
  const hdiCat = (v) => (v >= 0.8 ? ['vh', '#1a7f37'] : v >= 0.7 ? ['h', '#4c9a2a'] : v >= 0.55 ? ['m', '#c98a00'] : ['l', '#c0392b']);
  const giniCat = (v) => (v < 30 ? ['l', '#1a7f37'] : v < 40 ? ['m', '#c98a00'] : ['h', '#c0392b']);
  W.hdiText = (v) => { const c = hdiCat(v); return `<span style="color:${c[1]}">${t('hdi.' + c[0])}</span>`; };
  W.giniText = (v) => { const c = giniCat(v); return `<span style="color:${c[1]}">${t('gini.' + c[0])}</span>`; };
  const ny = (label, year) => (blank(year) ? label : `${label} (${year})`);
  const rank = (r) => (blank(r) ? '' : ` (${/^\d+$/.test(String(r).trim()) ? t('ord', { n: String(r).trim() }) : r})`);
  W.money = (v) => { const n = W.num(v); return isFinite(n) ? '$' + W.fmt(n) : v; };
  W.rankTxt = rank;

  W.areaText = function (km2) {
    const n = W.num(km2);
    return isFinite(n) ? `${W.fmt(n)} km<sup>2</sup> (${W.fmt(Math.round(n * 0.386102))} sq mi)` : km2;
  };
  W.density = function (pop, km2) {
    const p = W.num(pop), a = W.num(km2);
    if (!(p > 0 && a > 0)) return '';
    const d = p / a;
    return `${W.fmt(Math.round(d * 10) / 10)}/km<sup>2</sup> (${W.fmt(Math.round(d * 2.58999 * 10) / 10)}/sq mi)`;
  };

  W.demoChart = function (s) {
    const items = W.parseItems(s.items).filter((x) => isFinite(x.value));
    if (!items.length) return '';
    if (s.chart === 'pie') return `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${W.pie(items, 170)}${W.legend(items.map((x) => ({ label: x.label, color: x.color, extra: W.fmt(x.value) + '%' })))}</div>`;
    if (s.chart === 'table') return `<table class="wp-table"><tr><th></th><th>%</th></tr>${items.map((x) => `<tr><td>${W.markup(x.label)}${x.desc ? `<br><small>${W.esc(x.desc)}</small>` : ''}</td><td>${W.fmt(x.value)}%</td></tr>`).join('')}</table>`;
    return `<div style="max-width:420px">${W.hbars(items.map((x) => ({ label: x.label, value: x.value, color: x.color, extra: W.fmt(x.value) + '%' })))}</div>`;
  };

  const H = (k, o) => F.text(k, Object.assign({ w: 'half' }, o));
  const LS = (k) => F.area(k, { ph: 'ph.lines' });
  const CHG = (k) => F.sel(k, ['', 'increase', 'decrease', 'steady']);
  const flagOf = (x) => { const f = String(x || '').trim(); if (!f) return ''; return W.isFlag(f) ? W.flagImg(f, 12) : W.flagRes(f) ? W.flagMini(f, 12) : `<img class="wb-flagicon" src="${W.esc(W.imgURL(f))}" alt="" style="height:12px">`; };
  const arrow = (c) => (c ? `{{${c}}} ` : '');
  W.changeArrow = arrow;

  W.types.nation = {
    icon: '🏛️',
    sections: [
      {
        id: 'n_names', fields: [F.text('long_name'), H('common_name'), H('native_name'), LS('former_names'),
          F.sel('status', ['', 'sovereign', 'partial', 'unrecognized', 'proto', 'territory', 'autonomous', 'colony', 'protectorate', 'vassal', 'puppet', 'defunct', 'micronation', 'custom']),
          H('status_text', { show: (d) => d.status === 'custom' }), H('empire'), H('era')]
      },
      {
        id: 'n_former', fields: [F.chk('former', { w: '' }), H('year_start', { show: (d) => d.former }), H('year_end', { show: (d) => d.former }),
          H('event_start', { show: (d) => d.former }), H('date_start', { show: (d) => d.former }), H('event_end', { show: (d) => d.former }), H('date_end', { show: (d) => d.former }),
          F.list('predecessors', [H('name'), F.flag('flag', { w: 'half' })], { sum: (it) => it.name, show: (d) => d.former }),
          F.list('successors', [H('name'), F.flag('flag', { w: 'half' })], { sum: (it) => it.name, show: (d) => d.former }),
          F.area('today', { ph: 'ph.lines', show: (d) => d.former })]
      },
      {
        id: 'n_symbols', fields: [F.img('flag'), H('flag_type', { ph: 'ph.flag_type' }), F.img('coa'), F.sel('symbol_type', ['coat_of_arms', 'emblem', 'seal', 'monogram', 'custom']), H('symbol_text', { show: (d) => d.symbol_type === 'custom' }),
          H('motto'), H('motto_en'), H('anthem'), H('anthem_en'), H('royal_anthem'), H('other_symbol_type'), H('other_symbol'), F.img('map'), F.img('map2')]
      },
      {
        id: 'n_geo', fields: [H('capital'), H('coordinates', { ph: 'ph.coords' }), F.chk('capital_largest', { w: '' }), H('largest_city', { show: (d) => !d.capital_largest }), H('largest_settlement_type', { ph: 'ph.largest_type', show: (d) => !d.capital_largest }),
          LS('official_languages'), LS('recognized_languages'), LS('regional_languages'), H('national_language'), H('languages_type'), LS('languages'),
          LS('religion'), H('religion_year'), H('demonym')]
      },
      { id: 'n_gov', fields: [F.text('government'), F.list('leaders', [H('title'), H('name')], { sum: (it) => it.title + ' — ' + it.name }), F.text('legislature'), H('upper_house'), H('lower_house')] },
      { id: 'n_hist', fields: [H('sovereignty_type'), H('sovereignty_note'), F.list('events', [H('event'), H('date')], { sum: (it) => it.event })] },
      { id: 'n_area', fields: [F.num('area_km2'), H('area_rank'), F.num('water_pct'), F.num('area_land_km2')] },
      { id: 'n_pop', fields: [F.num('pop_est'), H('pop_est_year'), H('pop_rank'), F.num('pop_census'), H('census_year'), H('density_rank')] },
      {
        id: 'n_econ', fields: [
          H('gdp_ppp'), H('gdp_ppp_year'), H('gdp_ppp_rank'), H('gdp_ppp_pc'), H('gdp_ppp_pc_rank'),
          H('gdp_nom'), H('gdp_nom_year'), H('gdp_nom_rank'), H('gdp_nom_pc'), H('gdp_nom_pc_rank'),
          F.num('gini'), H('gini_year'), CHG('gini_change'), H('gini_rank'), F.num('hdi'), H('hdi_year'), CHG('hdi_change'), H('hdi_rank'),
          H('currency'), H('currency_code'),
          F.list('indicators', [H('label'), H('value'), H('year'), F.chk('inbox', { def: true })], { sum: (it) => it.label })
        ]
      },
      { id: 'n_demo', fields: [F.note('demo_hint'), F.list('demographics', [H('title'), H('year'), F.sel('chart', ['bar', 'pie', 'table']), F.chk('inbox', { def: true }), F.area('items', { ph: 'ph.items' })], { sum: (it) => it.title })] },
      { id: 'n_misc', fields: [H('timezone'), H('utc_offset'), H('dst'), H('utc_offset_dst'), H('date_format'), H('electricity'), F.sel('drives_on', ['', 'right', 'left']), H('calling_code'), H('iso_code'), H('cctld'), H('patron_saint')] },
      { id: 'n_orgs', fields: [F.area('int_orgs', { ph: 'ph.lines' })] }
    ],
    titleOf: (d) => d.common_name || d.long_name,
    build(b, d) {
      const R = (k) => b.row(L(k), d[k], k);
      const yr = d.former && (!blank(d.year_start) || !blank(d.year_end)) ? [d.year_start, d.year_end].filter((x) => !blank(x)).join('–') : '';
      b.title(d.long_name, 'long_name', null, yr);
      if (!blank(d.native_name)) b.add({ k: 'full', value: `''${d.native_name}''`, f: 'native_name', cls: 'wbx-aka' });
      if (!blank(d.former_names)) b.add({ k: 'full', value: W.lines(d.former_names).join('\n'), f: 'former_names', cls: 'wbx-aka' });
      if (d.former) {
        const pre = (d.predecessors || []).filter((x) => !blank(x.name)), suc = (d.successors || []).filter((x) => !blank(x.name));
        if (pre.length || suc.length) {
          const col = (arr, side) => arr.map((x) => `<div style="text-align:${side}">${side === 'start' ? '←&nbsp;' : ''}${flagOf(x.flag)} ${W.markup(x.name)}${side === 'end' ? '&nbsp;→' : ''}</div>`).join('');
          b.raw(`<table class="wbx-succ"><tr><td style="width:50%">${col(pre, 'start')}</td><td style="width:50%">${col(suc, 'end')}</td></tr></table>`,
            `${pre.map((x) => '← ' + W.markupMD(x.name)).join(', ')} | ${suc.map((x) => W.markupMD(x.name) + ' →').join(', ')}`, 'predecessors',
            pre.map((x, i) => `p${i + 1}=${x.name}`).concat(suc.map((x, i) => `s${i + 1}=${x.name}`)).join(' · '));
        }
      }
      const symCap = d.symbol_type === 'custom' ? d.symbol_text : L('sym_' + (d.symbol_type || 'coat_of_arms'));
      b.imgs([Object.assign({ f: 'flag' }, d.flag, { cap: d.flag.cap || (d.flag.src ? (d.flag_type || L('flag_cap')) : '') }), Object.assign({ f: 'coa' }, d.coa, { cap: d.coa.cap || (d.coa.src ? symCap : '') })], 'flag');
      if (!blank(d.motto)) b.full(`'''${L('motto')}:''' ''${d.motto}''${blank(d.motto_en) ? '' : `<br><small>"${d.motto_en}"</small>`}`, 'motto');
      if (!blank(d.anthem)) b.full(`'''${L('anthem')}:''' ''${d.anthem}''${blank(d.anthem_en) ? '' : `<br><small>"${d.anthem_en}"</small>`}`, 'anthem');
      if (!blank(d.royal_anthem)) b.full(`'''${L('royal_anthem')}:''' ''${d.royal_anthem}''`, 'royal_anthem');
      if (!blank(d.other_symbol)) b.full(`'''${d.other_symbol_type || L('other_symbol')}:''' ${d.other_symbol}`, 'other_symbol');
      b.img(d.map, 'map'); b.img(d.map2, 'map2');
      const st = d.status === 'custom' ? d.status_text : d.status ? t('o.' + d.status) : '';
      b.row(L('status'), st, 'status');
      R('empire');
      const cap = [d.capital, blank(d.coordinates) ? '' : `<small>${d.coordinates}</small>`].filter((x) => !blank(x)).join('\n');
      if (d.capital_largest) b.row(L('capital_largest'), cap, 'capital');
      else { b.row(L('capital'), cap, 'capital'); b.row(d.largest_settlement_type || L('largest_city'), d.largest_city, 'largest_city'); }
      b.row(L('official_languages'), W.lines(d.official_languages).join('\n'), 'official_languages');
      b.row(L('recognized_languages'), W.lines(d.recognized_languages).join('\n'), 'recognized_languages');
      b.row(L('regional_languages'), W.lines(d.regional_languages).join('\n'), 'regional_languages');
      R('national_language');
      b.row(d.languages_type || L('languages'), W.lines(d.languages).join('\n'), 'languages');
      (d.demographics || []).forEach((s, i) => {
        if (!s.inbox) return;
        const items = W.parseItems(s.items);
        b.row(ny(s.title, s.year), items.map((x) => (isFinite(x.value) ? `${W.fmt(x.value)}% ` : '') + x.label).join('\n'), `demographics.${i}`);
      });
      b.row(ny(L('religion'), d.religion_year), W.lines(d.religion).join('\n'), 'religion');
      R('demonym');
      b.groupRow(L('government'), d.government, 'government', () => {
        (d.leaders || []).forEach((l, i) => { if (!blank(l.name)) b.sub(l.title, l.name, `leaders.${i}`); });
      });
      b.groupRow(L('legislature'), d.legislature, 'legislature', () => { b.sub(L('upper_house'), d.upper_house, 'upper_house'); b.sub(L('lower_house'), d.lower_house, 'lower_house'); });
      R('era');
      const evs = [];
      if (d.former && (!blank(d.event_start) || !blank(d.date_start))) evs.push({ event: d.event_start || L('established'), date: d.date_start, f: 'event_start' });
      (d.events || []).forEach((e, i) => { if (!blank(e.event) || !blank(e.date)) evs.push({ event: e.event, date: e.date, f: `events.${i}` }); });
      if (d.former && (!blank(d.event_end) || !blank(d.date_end))) evs.push({ event: d.event_end || L('disestablished'), date: d.date_end, f: 'event_end' });
      b.group(d.sovereignty_type || (evs.length ? L(d.former ? 'history' : 'establishment') : ''), 'sovereignty_type', () => {
        if (!blank(d.sovereignty_note)) b.subhdr(d.sovereignty_note, 'sovereignty_note');
        evs.forEach((e) => b.sub(e.event, e.date || ' ', e.f));
      });
      b.group(L('area'), 'area_km2', () => {
        b.sub(L('total'), blank(d.area_km2) ? '' : W.areaText(d.area_km2) + rank(d.area_rank), 'area_km2');
        b.sub(L('land'), blank(d.area_land_km2) ? '' : W.areaText(d.area_land_km2), 'area_land_km2');
        b.sub(L('water_pct'), blank(d.water_pct) ? '' : W.fmt(W.num(d.water_pct)) + '%', 'water_pct');
      });
      b.group(L('population'), 'pop_est', () => {
        const pe = W.num(d.pop_est), pc = W.num(d.pop_census);
        b.sub(ny(L('estimate'), d.pop_est_year), blank(d.pop_est) ? '' : (isFinite(pe) ? W.fmt(pe) : d.pop_est) + rank(d.pop_rank), 'pop_est');
        b.sub(ny(L('census'), d.census_year), blank(d.pop_census) ? '' : isFinite(pc) ? W.fmt(pc) : d.pop_census, 'pop_census');
        const den = W.density(isFinite(pe) ? pe : pc, d.area_km2);
        b.sub(L('density'), den ? den + rank(d.density_rank) : '', 'area_km2');
      });
      b.group(ny(L('gdp_ppp'), d.gdp_ppp_year), 'gdp_ppp', () => {
        b.sub(L('total'), blank(d.gdp_ppp) ? '' : d.gdp_ppp + rank(d.gdp_ppp_rank), 'gdp_ppp');
        b.sub(L('per_capita'), blank(d.gdp_ppp_pc) ? '' : W.money(d.gdp_ppp_pc) + rank(d.gdp_ppp_pc_rank), 'gdp_ppp_pc');
      });
      b.group(ny(L('gdp_nom'), d.gdp_nom_year), 'gdp_nom', () => {
        b.sub(L('total'), blank(d.gdp_nom) ? '' : d.gdp_nom + rank(d.gdp_nom_rank), 'gdp_nom');
        b.sub(L('per_capita'), blank(d.gdp_nom_pc) ? '' : W.money(d.gdp_nom_pc) + rank(d.gdp_nom_pc_rank), 'gdp_nom_pc');
      });
      const g = W.num(d.gini), h = W.num(d.hdi);
      b.row(ny(L('gini'), d.gini_year), isFinite(g) ? `${arrow(d.gini_change)}${W.fmt(g, 1)}<br>${W.giniText(g)}${rank(d.gini_rank)}` : d.gini, 'gini');
      b.row(ny(L('hdi'), d.hdi_year), isFinite(h) ? `${arrow(d.hdi_change)}${W.fmt(h, 3)}<br>${W.hdiText(h)}${rank(d.hdi_rank)}` : d.hdi, 'hdi');
      (d.indicators || []).forEach((x, i) => { if (x.inbox) b.row(ny(x.label, x.year), x.value, `indicators.${i}`); });
      b.row(L('currency'), [d.currency, blank(d.currency_code) ? '' : `(${d.currency_code})`].filter((x) => !blank(x)).join(' '), 'currency');
      const utc = (v) => (blank(v) ? '' : `(UTC${/^[+−-]/.test(v) ? '' : '+'}${v})`);
      b.row(L('timezone'), [d.timezone, utc(d.utc_offset)].filter((x) => !blank(x)).join(' '), 'timezone');
      b.sub(L('dst'), [d.dst, utc(d.utc_offset_dst)].filter((x) => !blank(x)).join(' '), 'dst');
      R('date_format'); R('electricity');
      b.row(L('drives_on'), d.drives_on ? t('o.' + d.drives_on) : '', 'drives_on');
      R('calling_code'); R('iso_code'); R('cctld'); R('patron_saint');
      if (d.former) b.row(L('today'), W.lines(d.today).join('\n'), 'today');
    },
    article(d) {
      const out = [];
      const demo = (d.demographics || []).filter((s) => !blank(s.items));
      if (demo.length) out.push({ title: t('art.demographics'), html: demo.map((s) => `<h3><span>${W.esc(ny(s.title, s.year))}</span></h3>${W.demoChart(s)}`).join('') });
      const ind = (d.indicators || []).filter((x) => !blank(x.label));
      if (ind.length) out.push({ title: t('art.economy'), html: `<table class="wp-table">${ind.map((x) => `<tr><th>${W.markup(ny(x.label, x.year))}</th><td>${W.markup(x.value)}</td></tr>`).join('')}</table>` });
      const orgs = W.lines(d.int_orgs);
      if (orgs.length) out.push({ title: t('art.int_orgs'), html: `<table class="wp-navbox"><tr><th class="ttl"><span class="vte">v · t · e</span>${W.esc(t('f.int_orgs'))}</th></tr><tr><td><span class="wp-hlist">${orgs.map((o) => `<span>${W.markup(o)}</span>`).join('')}</span></td></tr></table>` });
      return out;
    },
    wiki(d) {
      const pe = W.num(d.pop_est);
      const p = [
        ['conventional_long_name', d.long_name], ['common_name', d.common_name], ['native_name', d.native_name],
        ['status', d.status === 'custom' ? d.status_text : d.status ? t('o.' + d.status) : ''], ['empire', d.empire], ['era', d.era],
        ...(d.former ? [['year_start', d.year_start], ['year_end', d.year_end], ['event_start', d.event_start], ['date_start', d.date_start], ['event_end', d.event_end], ['date_end', d.date_end]] : []),
        ...(d.former ? (d.predecessors || []).flatMap((x, i) => [[`p${i + 1}`, x.name], [`flag_p${i + 1}`, W.isFlag(x.flag) ? '' : (W.flagRes(x.flag) || {}).file || W.wikiImg({ src: x.flag })]]) : []),
        ...(d.former ? (d.successors || []).flatMap((x, i) => [[`s${i + 1}`, x.name], [`flag_s${i + 1}`, W.isFlag(x.flag) ? '' : (W.flagRes(x.flag) || {}).file || W.wikiImg({ src: x.flag })]]) : []),
        ['flag_type', d.flag_type], ['symbol_type', d.symbol_type === 'custom' ? d.symbol_text : d.symbol_type && d.symbol_type !== 'coat_of_arms' ? L('sym_' + d.symbol_type) : ''], ['englishmotto', d.motto_en], ['royal_anthem', d.royal_anthem], ['other_symbol_type', d.other_symbol_type], ['other_symbol', d.other_symbol], ['image_map2', W.wikiImg(d.map2)], ['map_caption2', d.map2.cap], ['largest_settlement_type', d.largest_settlement_type],
        ['recognized_regional_languages', W.wikiList(W.lines(d.regional_languages))], ['languages_type', d.languages_type], ['languages', W.wikiList(W.lines(d.languages))], ['religion_year', d.religion_year], ['sovereignty_note', d.sovereignty_note], ['area_land_km2', d.area_land_km2],
        ['image_flag', W.wikiImg(d.flag)], ['image_coat', W.wikiImg(d.coa)], ['national_motto', d.motto], ['national_anthem', d.anthem],
        ['image_map', W.wikiImg(d.map)], ['map_caption', d.map.cap],
        ['capital', d.capital], ['coordinates', d.coordinates], ['largest_city', d.capital_largest ? 'capital' : d.largest_city],
        ['official_languages', W.wikiList(W.lines(d.official_languages))], ['recognized_languages', W.wikiList(W.lines(d.recognized_languages))],
        ['national_languages', d.national_language]
      ];
      const eth = (d.demographics || []).find((s) => s.inbox);
      if (eth) { p.push(['ethnic_groups', W.wikiList(W.parseItems(eth.items).map((x) => (isFinite(x.value) ? x.value + '% ' : '') + x.label))], ['ethnic_groups_year', eth.year]); }
      p.push(['religion', W.wikiList(W.lines(d.religion))], ['demonym', d.demonym], ['government_type', d.government]);
      (d.leaders || []).forEach((l, i) => p.push([`leader_title${i + 1}`, l.title], [`leader_name${i + 1}`, l.name]));
      p.push(['legislature', d.legislature], ['upper_house', d.upper_house], ['lower_house', d.lower_house], ['sovereignty_type', d.sovereignty_type]);
      (d.events || []).forEach((e, i) => p.push([`established_event${i + 1}`, e.event], [`established_date${i + 1}`, e.date]));
      p.push(['area_km2', d.area_km2], ['area_rank', d.area_rank], ['percent_water', d.water_pct],
        ['population_estimate', isFinite(pe) ? `{{formatnum:${pe}}}` : d.pop_est], ['population_estimate_year', d.pop_est_year], ['population_estimate_rank', d.pop_rank],
        ['population_census', d.pop_census], ['population_census_year', d.census_year],
        ['GDP_PPP', d.gdp_ppp], ['GDP_PPP_year', d.gdp_ppp_year], ['GDP_PPP_rank', d.gdp_ppp_rank], ['GDP_PPP_per_capita', d.gdp_ppp_pc], ['GDP_PPP_per_capita_rank', d.gdp_ppp_pc_rank],
        ['GDP_nominal', d.gdp_nom], ['GDP_nominal_year', d.gdp_nom_year], ['GDP_nominal_rank', d.gdp_nom_rank], ['GDP_nominal_per_capita', d.gdp_nom_pc], ['GDP_nominal_per_capita_rank', d.gdp_nom_pc_rank], ['Gini_change', d.gini_change], ['Gini_rank', d.gini_rank], ['HDI_change', d.hdi_change],
        ['Gini', d.gini], ['Gini_year', d.gini_year], ['HDI', d.hdi], ['HDI_year', d.hdi_year], ['HDI_rank', d.hdi_rank],
        ['currency', d.currency], ['currency_code', d.currency_code], ['time_zone', d.timezone], ['utc_offset', d.utc_offset], ['DST', d.dst],
        ['utc_offset_DST', d.utc_offset_dst], ['date_format', d.date_format], ['electricity', d.electricity], ['patron_saint', d.patron_saint], ['today', d.former ? W.wikiList(W.lines(d.today)) : ''], ['drives_on', d.drives_on], ['calling_code', d.calling_code], ['iso3166code', d.iso_code], ['cctld', d.cctld]);
      return W.wikiTpl('Infobox country', p);
    },
    examples: [{
      id: 'aurelia',
      data: () => ({
        long_name: T('República Federativa de Aurélia', 'Federative Republic of Aurelia', 'República Federativa de Aurelia', 'République fédérative d\'Aurélie', 'Федеративная Республика Аурелия', 'جمهورية أوريليا الاتحادية'),
        common_name: T('Aurélia', 'Aurelia', 'Aurelia', 'Aurélie', 'Аурелия', 'أوريليا'), native_name: 'República Federativa de Aurélia', status: 'sovereign',
        flag: { src: W.stripesFlag(['#0b4ea2', '#ffffff', '#0b4ea2'], 'h', `<path d="${W.starPath(300, 200, 62)}" fill="#f2b01e"/>`) },
        coa: { src: W.emblemSVG('AURELIA', '#0b4ea2', '#fdf6e3') },
        motto: T('Ordem, Trabalho e Liberdade', 'Order, Work and Freedom', 'Orden, Trabajo y Libertad', 'Ordre, Travail et Liberté', 'Порядок, труд и свобода', 'النظام والعمل والحرية'),
        anthem: T('[[Hino da Aurora]]', '[[Hymn of the Dawn]]', '[[Himno de la Aurora]]', '[[Hymne de l\'Aurore]]', '[[Гимн Зари]]', '[[نشيد الفجر]]'),
        capital: T('[[Porto Celeste]]', '[[Porto Celeste]]', '[[Porto Celeste]]', '[[Porto Celeste]]', '[[Порту-Селести]]', '[[بورتو سيليستي]]'), coordinates: '12°03′S 44°17′W', capital_largest: true,
        official_languages: T('[[Língua portuguesa|Português]]', '[[Portuguese language|Portuguese]]', '[[Idioma portugués|Portugués]]', '[[Portugais]]', '[[Португальский язык|Португальский]]', '[[اللغة البرتغالية|البرتغالية]]'),
        demonym: T('Aureliano', 'Aurelian', 'Aureliano', 'Aurélien', 'аурелиец', 'أوريلي'),
        government: T('[[República federal]] [[Sistema presidencialista|presidencialista]]', '[[Federal republic|Federal]] [[Presidential system|presidential republic]]', '[[República federal]] [[Sistema presidencialista|presidencialista]]', '[[République fédérale]] [[Régime présidentiel|présidentielle]]', '[[Федеративная республика|Федеративная]] [[Президентская республика|президентская республика]]', '[[جمهورية اتحادية]] [[نظام رئاسي|رئاسية]]'),
        leaders: [{ title: T('Presidente', 'President', 'Presidente', 'Président', 'Президент', 'الرئيس'), name: '[[Marcos Albuquerque]]' }, { title: T('Vice-presidente', 'Vice President', 'Vicepresidente', 'Vice-président', 'Вице-президент', 'نائب الرئيس'), name: '[[Lúcia Fontes]]' }],
        legislature: T('[[Congresso Nacional (Aurélia)|Congresso Nacional]]', '[[National Congress (Aurelia)|National Congress]]', '[[Congreso Nacional]]', '[[Congrès national]]', '[[Национальный конгресс]]', '[[المؤتمر الوطني]]'),
        upper_house: T('[[Senado]]', '[[Senate]]', '[[Senado]]', '[[Sénat]]', '[[Сенат]]', '[[مجلس الشيوخ]]'), lower_house: T('[[Câmara dos Deputados]]', '[[Chamber of Deputies]]', '[[Cámara de Diputados]]', '[[Chambre des députés]]', '[[Палата депутатов]]', '[[مجلس النواب]]'),
        sovereignty_type: T('Independência', 'Independence', 'Independencia', 'Indépendance', 'Независимость', 'الاستقلال'),
        events: [{ event: T('Declaração', 'Declared', 'Declaración', 'Déclaration', 'Провозглашение', 'الإعلان'), date: '7 IX 1824' }, { event: T('Constituição atual', 'Current constitution', 'Constitución actual', 'Constitution actuelle', 'Действующая конституция', 'الدستور الحالي'), date: '5 X 1988' }],
        area_km2: '412880', area_rank: '67', water_pct: '2.1', pop_est: '28452000', pop_est_year: '2025', pop_rank: '49', pop_census: '27104311', census_year: '2020',
        gdp_ppp: '$1.12 trillion', gdp_ppp_year: '2025', gdp_ppp_rank: '31', gdp_ppp_pc: '39360', gdp_nom: '$498 billion', gdp_nom_year: '2025', gdp_nom_pc: '17500',
        gini: '38.4', gini_year: '2023', hdi: '0.812', hdi_year: '2024', hdi_rank: '58', currency: T('Áureo', 'Aureo', 'Áureo', 'Auréo', 'Ауреу', 'أوريو'), currency_code: 'AUR',
        demographics: [{ title: T('Grupos étnicos', 'Ethnic groups', 'Grupos étnicos', 'Groupes ethniques', 'Этнический состав', 'المجموعات العرقية'), year: '2020', chart: 'pie', inbox: true, items: T('Pardos = 46.2\nBrancos = 38.5\nPretos = 12.1\nOutros = 3.2', 'Mixed = 46.2\nWhite = 38.5\nBlack = 12.1\nOther = 3.2', 'Mestizos = 46.2\nBlancos = 38.5\nNegros = 12.1\nOtros = 3.2', 'Métis = 46.2\nBlancs = 38.5\nNoirs = 12.1\nAutres = 3.2', 'Метисы = 46.2\nБелые = 38.5\nЧёрные = 12.1\nДругие = 3.2', 'مختلطون = 46.2\nبيض = 38.5\nسود = 12.1\nآخرون = 3.2') }],
        timezone: 'AST', utc_offset: '−3', drives_on: 'right', calling_code: '+59', iso_code: 'AU', cctld: '.au',
        int_orgs: T('[[Nações Unidas|ONU]]\n[[Mercosul]]\n[[G20]]', '[[United Nations|UN]]\n[[Mercosur]]\n[[G20]]', '[[Naciones Unidas|ONU]]\n[[Mercosur]]\n[[G20]]', '[[Nations unies|ONU]]\n[[Mercosur]]\n[[G20]]', '[[ООН]]\n[[Меркосур]]\n[[G20]]', '[[الأمم المتحدة]]\n[[ميركوسور]]\n[[مجموعة العشرين]]'),
        indicators: [{ label: T('Inflação', 'Inflation', 'Inflación', 'Inflation', 'Инфляция', 'التضخم'), value: '4.1%', year: '2025', inbox: false }, { label: T('Dívida pública', 'Public debt', 'Deuda pública', 'Dette publique', 'Госдолг', 'الدين العام'), value: '61% GDP', year: '2025', inbox: false }]
      })
    }, {
      id: 'kingdom',
      data: () => ({
        long_name: T('Reino de Aurélia', 'Kingdom of Aurelia', 'Reino de Aurelia', 'Royaume d\'Aurélie', 'Королевство Аурелия', 'مملكة أوريليا'), common_name: T('Aurélia', 'Aurelia', 'Aurelia', 'Aurélie', 'Аурелия', 'أوريليا'),
        status: 'sovereign', former: true, year_start: '1824', year_end: '1931', era: T('[[Idade Contemporânea]]', '[[Late modern period]]', '[[Edad Contemporánea]]', '[[Époque contemporaine]]', '[[Новейшее время]]', '[[التاريخ الحديث]]'),
        event_start: T('Independência', 'Independence', 'Independencia', 'Indépendance', 'Независимость', 'الاستقلال'), date_start: '7 IX 1824', event_end: T('Proclamação da República', 'Republic proclaimed', 'Proclamación de la República', 'Proclamation de la République', 'Провозглашение республики', 'إعلان الجمهورية'), date_end: '15 XI 1931',
        predecessors: [{ name: T('[[Vice-Reino do Prata]]', '[[Viceroyalty of the Plate]]', '[[Virreinato del Plata]]', '[[Vice-royauté de la Plata]]', '[[Вице-королевство Ла-Плата]]', '[[نيابة ملكية لابلاتا]]'), flag: 'es' }],
        successors: [{ name: T('[[República de Aurélia]]', '[[Republic of Aurelia]]', '[[República de Aurelia]]', '[[République d\'Aurélie]]', '[[Республика Аурелия]]', '[[جمهورية أوريليا]]'), flag: W.stripesFlag(['#0b4ea2', '#ffffff', '#0b4ea2'], 'h', `<path d="${W.starPath(300, 200, 62)}" fill="#f2b01e"/>`) }],
        today: T('[[Aurélia]]', '[[Aurelia]]', '[[Aurelia]]', '[[Aurélie]]', '[[Аурелия]]', '[[أوريليا]]'),
        flag: { src: W.stripesFlag(['#ffffff', '#0b4ea2'], 'v', `<path d="${W.starPath(150, 200, 70)}" fill="#f2b01e"/>`) }, coa: { src: W.emblemSVG('REX AURELIAE', '#8a6d1f', '#fffaf0') }, symbol_type: 'coat_of_arms',
        motto: 'Fides et Labor', motto_en: T('Fé e trabalho', 'Faith and work', 'Fe y trabajo', 'Foi et travail', 'Вера и труд', 'الإيمان والعمل'), anthem: T('[[Hino Real]]', '[[Royal Hymn]]', '[[Himno Real]]', '[[Hymne royal]]', '[[Королевский гимн]]', '[[النشيد الملكي]]'),
        capital: '[[Porto Celeste]]', capital_largest: true, official_languages: T('Português', 'Portuguese', 'Portugués', 'Portugais', 'Португальский', 'البرتغالية'), religion: T('[[Catolicismo]] (oficial)', '[[Catholicism]] (official)', '[[Catolicismo]] (oficial)', '[[Catholicisme]] (officiel)', '[[Католицизм]] (официальная)', '[[الكاثوليكية]] (رسمية)'),
        government: T('[[Monarquia constitucional]]', '[[Constitutional monarchy]]', '[[Monarquía constitucional]]', '[[Monarchie constitutionnelle]]', '[[Конституционная монархия]]', '[[ملكية دستورية]]'),
        leaders: [{ title: T('Rei', 'King', 'Rey', 'Roi', 'Король', 'الملك'), name: '[[Pedro I]] (1824–1851)' }, { title: '', name: '[[Afonso III]] (1889–1931)' }],
        legislature: T('[[Cortes Gerais]]', '[[General Cortes]]', '[[Cortes Generales]]', '[[Cortes générales]]', '[[Генеральные кортесы]]', '[[الكورتيس العامة]]'),
        area_km2: '412880', pop_census: '9418000', census_year: '1900', currency: T('Real aureliano', 'Aurelian real', 'Real aureliano', 'Réal aurélien', 'Аурелианский реал', 'الريال الأوريلي')
      })
    }]
  };
})();
