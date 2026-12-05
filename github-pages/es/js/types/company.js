/* Tipo: Empresa / corporação — {{Infobox company}} (integra o Wikibox Corporate Emulator) */
(function () {
  'use strict';
  const W = window.WBS; const { F, t, blank } = W; const L = W.lbl;
  const H = (k, o) => F.text(k, Object.assign({ w: 'half' }, o));
  const A = (k) => F.area(k, { ph: 'ph.lines' });
  const TYPES = ['public', 'private', 'holding', 'subsidiary', 'conglomerate', 'startup', 'state_owned', 'mixed', 'cooperative', 'joint_venture', 'partnership', 'division', 'nonprofit', 'ngo', 'custom'];
  const MONEY = ['revenue', 'operating_income', 'ebitda', 'net_income', 'market_cap', 'net_worth', 'aum', 'assets', 'equity'];
  const TREND = [['', 'o.none_dash'], ['increase', 'o.increase'], ['decrease', 'o.decrease'], ['steady', 'o.steady']];
  const money = (k) => [F.text(k, { w: 'third' }), F.text(k + '_year', { w: 'third', lk: 'year' }), F.sel(k + '_trend', TREND, { w: 'third', lk: 'trend' })];
  /** rótulo no singular/plural conforme a quantidade de itens */
  const LP = (k, n) => (W.has('b.co_' + k + '.one') ? W.plural('b.co_' + k, n == null ? 1 : n) : W.has('b.co_' + k) ? t('b.co_' + k) : L(k));
  const lines = (s) => W.lines(s);

  W.companyFounded = function (o, txt, place, age) {
    let s = !blank(txt) ? txt : W.fmtDate(o && o.y, o && o.m, o && o.d);
    if (s && age && o && o.y && blank(txt)) {
      const r = W.ageRange(o, W.today());
      if (r && r[1] >= 0) s += '; ' + W.plural('co.ago', r[1]);
    }
    if (!blank(place)) s += (s ? ' ' + t('co.in') + ' ' : '') + place;
    return s;
  };
  const typeText = (d) => (d.ctype === 'custom' ? d.ctype_text : d.ctype ? t('ct.' + d.ctype) : '');

  W.types.company = {
    icon: '🏢',
    sections: [
      { id: 'co_names', fields: [F.text('name'), H('trade_name'), H('native_name'), H('native_lang', { ph: 'ph.langcode' }), H('romanized'), A('former_names')] },
      { id: 'co_media', fields: [F.note('logo_hint'), F.img('logo'), F.img('image')] },
      { id: 'co_class', fields: [F.sel('ctype', TYPES.map((x) => [x, 'ct.' + x])), H('ctype_text', { show: (d) => d.ctype === 'custom' }), F.chk('type_linked', { def: true }), A('traded_as'), H('isin'), A('industry'), H('predecessor'), H('successor')] },
      {
        id: 'co_hist', fields: [F.ymd('founded'), H('founded_text', { ph: 'ph.datefree' }), H('founded_place'), F.chk('founded_age', { def: true }), A('founders'),
          F.ymd('defunct'), H('defunct_text', { ph: 'ph.datefree' }), H('defunct_place'), H('fate')]
      },
      { id: 'co_reach', fields: [H('hq_city'), H('hq_country'), H('num_locations'), H('num_locations_year'), A('area_served')] },
      { id: 'co_people', fields: [F.list('key_people', [H('name'), H('role')], { sum: (it) => it.name + (it.role ? ' — ' + it.role : '') })] },
      { id: 'co_offer', fields: [A('products'), A('brands'), H('production'), A('services')] },
      { id: 'co_fin', fields: [F.note('fin_hint')].concat(...MONEY.map(money), [H('employees'), H('employees_year')]) },
      { id: 'co_struct', fields: [A('owner'), H('members'), H('parent'), A('divisions'), A('subsidiaries')] },
      { id: 'co_misc', fields: [H('slogan'), H('website'), F.area('footnotes_c')] }
    ],
    style: { headerBg: '#dde3f0' },
    defaults: { ctype: 'private' },
    titleOf: (d) => d.name,
    build(b, d) {
      const R = (k, v, label) => b.row(label || LP(k), v != null ? v : d[k], k);
      const RL = (k) => { const a = lines(d[k]); b.row(LP(k, a.length), a.join('\n'), k); };
      b.title(d.name, 'name');
      const aka = [blank(d.native_name) ? '' : d.native_name, blank(d.romanized) ? '' : `''${d.romanized}''`].filter(Boolean);
      if (aka.length) b.add({ k: 'full', value: aka.join('\n'), f: 'native_name', cls: 'wbx-aka' });
      b.img(d.logo, 'logo');
      b.img(d.image, 'image');
      RL('former_names');
      R('trade_name');
      const tt = typeText(d);
      R('ctype', tt && d.type_linked && d.ctype !== 'custom' ? `[[${tt}]]` : tt);
      RL('traded_as'); R('isin'); RL('industry');
      b.row(LP('predecessor', lines(d.predecessor).length), lines(d.predecessor).join('\n'), 'predecessor');
      R('founded', W.companyFounded(d.founded, d.founded_text, d.founded_place, d.founded_age));
      RL('founders');
      R('defunct', W.companyFounded(d.defunct, d.defunct_text, d.defunct_place, false));
      R('fate');
      b.row(LP('successor', lines(d.successor).length), lines(d.successor).join('\n'), 'successor');
      R('hq_city', [d.hq_city, d.hq_country].filter((x) => !blank(x)).join(', '), LP('headquarters'));
      R('num_locations', blank(d.num_locations) ? '' : d.num_locations + (blank(d.num_locations_year) ? '' : ` (${d.num_locations_year})`));
      RL('area_served');
      const kp = (d.key_people || []).filter((p) => !blank(p.name)).map((p) => p.name + (blank(p.role) ? '' : ` (${p.role})`));
      R('key_people', kp.join('\n'));
      RL('products'); RL('brands'); R('production'); RL('services');
      MONEY.forEach((k) => {
        if (blank(d[k])) return;
        R(k, `${d[k + '_trend'] ? `{{${d[k + '_trend']}}} ` : ''}${d[k]}${blank(d[k + '_year']) ? '' : ` (${d[k + '_year']})`}`);
      });
      const ow = lines(d.owner); b.row(LP('owner', ow.length), ow.join('\n'), 'owner');
      R('members');
      R('employees', blank(d.employees) ? '' : d.employees + (blank(d.employees_year) ? '' : ` (${d.employees_year})`));
      R('parent'); RL('divisions'); RL('subsidiaries');
      R('slogan', blank(d.slogan) ? '' : `''${d.slogan}''`);
      if (!blank(d.website)) R('website', `{{URL|${d.website}}}`);
      R('footnotes_c');
    },
    wiki(d) {
      const ls = (s) => W.wikiList(lines(s));
      const dt = (o, txt, start, age) => (!blank(txt) ? txt : o && o.y ? (start ? `{{start date${age ? ' and age' : ''}|${o.y}${o.m ? '|' + o.m : ''}${o.d ? '|' + o.d : ''}}}` : `{{end date|${o.y}${o.m ? '|' + o.m : ''}${o.d ? '|' + o.d : ''}}}`) : '');
      const mv = (k) => (blank(d[k]) ? '' : `${d[k + '_trend'] ? `{{${d[k + '_trend']}}} ` : ''}${d[k]}`);
      const lg = d.logo || {}, im = d.image || {};
      const p = [['name', d.name], ['logo', W.wikiImg(lg)], ['logo_size', lg.w ? lg.w + 'px' : ''], ['logo_alt', lg.alt], ['logo_caption', lg.cap],
        ['image', W.wikiImg(im)], ['image_size', im.w ? im.w + 'px' : ''], ['image_caption', im.cap], ['native_name', d.native_name], ['native_name_lang', d.native_lang], ['romanized_name', d.romanized],
        ['former_name', ls(d.former_names)], ['trade_name', d.trade_name], ['type', typeText(d) && d.type_linked && d.ctype !== 'custom' ? `[[${typeText(d)}]]` : typeText(d)],
        ['traded_as', ls(d.traded_as)], ['ISIN', d.isin], ['industry', ls(d.industry)], ['predecessor', ls(d.predecessor)], ['successor', ls(d.successor)],
        ['founded', [dt(d.founded, d.founded_text, true, d.founded_age), d.founded_place].filter((x) => !blank(x)).join(' in ')], ['founder', ls(d.founders)],
        ['defunct', [dt(d.defunct, d.defunct_text, false), d.defunct_place].filter((x) => !blank(x)).join(' in ')], ['fate', d.fate],
        ['hq_location_city', d.hq_city], ['hq_location_country', d.hq_country], ['num_locations', d.num_locations], ['num_locations_year', d.num_locations_year], ['area_served', ls(d.area_served)],
        ['key_people', W.wikiList((d.key_people || []).filter((x) => !blank(x.name)).map((x) => x.name + (blank(x.role) ? '' : ` (${x.role})`)))],
        ['products', ls(d.products)], ['brands', ls(d.brands)], ['production', d.production], ['services', ls(d.services)],
        ['revenue', mv('revenue')], ['revenue_year', d.revenue_year], ['operating_income', mv('operating_income')], ['income_year', d.operating_income_year],
        ['net_income', mv('net_income')], ['net_income_year', d.net_income_year], ['aum', mv('aum')], ['aum_year', d.aum_year], ['assets', mv('assets')], ['assets_year', d.assets_year],
        ['equity', mv('equity')], ['equity_year', d.equity_year], ['owner', ls(d.owner)], ['members', d.members], ['num_employees', d.employees], ['num_employees_year', d.employees_year],
        ['parent', d.parent], ['divisions', ls(d.divisions)], ['subsidiaries', ls(d.subsidiaries)], ['website', blank(d.website) ? '' : `{{URL|${d.website}}}`], ['footnotes', d.footnotes_c]];
      const extra = ['ebitda', 'market_cap', 'net_worth'].filter((k) => !blank(d[k])).map((k) => `${LP(k)}: ${mv(k)}${blank(d[k + '_year']) ? '' : ` (${d[k + '_year']})`}`);
      return W.wikiTpl('Infobox company', p, extra.length ? `<!-- ${t('co.not_in_tpl')}: ${extra.join(' · ')} -->` : '');
    },
    /** rascunho de artigo a partir dos dados (gerador do Corporate Emulator) */
    draft(d) {
      const G = window.WBS_GEN_COMPANY;
      if (!G) return null;
      const plain = (x) => W.plain(x || '');
      const join = (arr, lower) => {
        const a = arr.map((x) => (lower ? lowerDisplay(x) : x));
        if (!a.length) return '';
        return a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ' ' + G.conj + ' ' + a[a.length - 1];
      };
      function lc(x) { return /^[A-ZÀ-ÖØ-ÞА-ЯЁ][a-zà-öø-ÿа-яё]/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x; }
      function lowerDisplay(x) {
        if (/^[A-Z]{2,}/.test(plain(x))) return x;
        let m = /^\[\[([^\]|]+)\|([^\]]+)\]\]$/.exec(x); if (m) return `[[${m[1]}|${lc(m[2])}]]`;
        m = /^\[\[([^\]|]+)\]\]$/.exec(x); if (m) return `[[${m[1]}|${lc(m[1])}]]`;
        return lc(x);
      }
      const dd = (o, txt) => (!blank(txt) ? txt : W.fmtDate(o && o.y, o && o.m, o && o.d));
      const name = plain(d.name) || '—';
      const people = (d.key_people || []).filter((p) => !blank(p.name));
      const o = {
        name, trade: plain(d.trade_name), industry: join(lines(d.industry), true), hq: [d.hq_city, d.hq_country].filter((x) => !blank(x)).join(', '),
        when: dd(d.founded, d.founded_text), whenHasDay: blank(d.founded_text) && !!(d.founded && d.founded.d), whenY: blank(d.founded_text) && d.founded && d.founded.y && !d.founded.m ? d.founded.y : null, place: d.founded_place || '', founders: join(lines(d.founders)), employees: d.employees || '', employeesYear: d.employees_year || '',
        formerNames: join(lines(d.former_names)), predecessor: d.predecessor || '', successor: d.successor || '', defunct: dd(d.defunct, d.defunct_text), fate: d.fate || '',
        products: join(lines(d.products), true), services: join(lines(d.services), true), brands: join(lines(d.brands)), area: join(lines(d.area_served)),
        revenue: d.revenue || '', revenueYear: d.revenue_year || '', netIncome: d.net_income || '',
        marketCap: blank(d.market_cap) ? '' : d.market_cap + (blank(d.market_cap_year) ? '' : ` (${d.market_cap_year})`),
        netWorth: blank(d.net_worth) ? '' : d.net_worth + (blank(d.net_worth_year) ? '' : ` (${d.net_worth_year})`),
        parent: d.parent || '', owner: join(lines(d.owner)), hasSubs: lines(d.subsidiaries).length + lines(d.divisions).length > 0
      };
      const sections = [], blocks = [], notes = [];
      const hasFin = MONEY.some((k) => !blank(d[k])) || !blank(d.employees);
      if (hasFin) notes.push({ key: 'annual', kind: 'ref', text: G.refAnnual(name, o.revenueYear || o.employeesYear) });
      const hist = G.history(o); if (hist) sections.push({ level: 'h2', title: G.sec.history, text: hist });
      const ops = G.operations(o); if (ops) sections.push({ level: 'h2', title: G.sec.operations, text: ops });
      if (people.length) sections.push({ level: 'h2', title: G.sec.leadership, text: G.leadership + '\n' + people.map((p) => '* ' + p.name + (blank(p.role) ? '' : ' — ' + p.role)).join('\n') });
      if (hasFin) {
        const fin = G.finances(o);
        sections.push({ level: 'h2', title: G.sec.finances, text: fin ? fin + '{{ref|annual}}' : '' });
        const rows = [G.colIndicator + ' | ' + G.colValue + ' | ' + G.colYear];
        MONEY.forEach((k) => { if (!blank(d[k])) rows.push(LP(k) + ' | ' + d[k] + ' | ' + (d[k + '_year'] || '')); });
        if (!blank(d.employees)) rows.push(LP('employees') + ' | ' + d.employees + ' | ' + (d.employees_year || ''));
        if (rows.length > 1) blocks.push({ kind: 'table', place: 'section', section: String(sections.length), title: G.tableCaption, text: rows.join('\n') });
      }
      if (o.hasSubs || o.parent || o.owner) {
        const subs = lines(d.subsidiaries).concat(lines(d.divisions));
        sections.push({ level: 'h2', title: G.sec.structure, text: G.structure(o) + (subs.length ? '\n' + subs.map((x) => '* ' + x).join('\n') : '') });
      }
      const groups = [];
      ['subsidiaries', 'divisions', 'brands', 'products'].forEach((k) => { const a = lines(d[k]); if (a.length) groups.push(G.navGroups[k] + ': ' + a.join(' · ')); });
      const cats = [];
      if (d.founded && d.founded.y) cats.push(G.catFounded(d.founded.y));
      lines(d.industry).forEach((x) => cats.push(plain(x)));
      return { lead: G.lead(o), sections, blocks, notes, navboxes: groups.length ? [{ title: name, groups: groups.join('\n') }] : [], categories: cats.join('\n') };
    },
    examples: []
  };
})();
