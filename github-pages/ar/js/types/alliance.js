/* Tipo: Aliança / bloco (membros por grupo + mapa-múndi automático) */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank, esc, markup } = W; const L = W.lbl;

  /** "br", "br | Rótulo", "Rótulo | br" ou só "Rótulo" */
  W.parseMembers = function (txt) {
    return W.lines(txt).map((ln) => {
      const parts = ln.split('|').map((x) => x.trim()).filter(Boolean);
      let code = '', label = '';
      parts.forEach((p) => { if (!code && /^[a-z]{2}(-[a-z]{2,3})?$|^(eu|un|asean|arab|cefta|eac|pc)$/i.test(p) && (W.isFlag(p) || W.mapHas(p))) code = p.toLowerCase(); else if (!code && /^(fi|hs|w2|io|un|sr|tn|lib|ag|up):\S+$/i.test(p) && W.isAnyFlag(p)) code = /^fi:/i.test(p) ? p.slice(3).toLowerCase() : p; else if (!label) label = p; });
      if (!label) label = code ? (W.isFlag(code) || W.mapHas(code) ? W.countryName(code) : W.flagName(code) || code) : ln;
      return { code, label };
    });
  };
  W.memberList = function (ms) {
    return ms.map((m) => `<div>${m.code ? (W.flagImg(m.code, 12) || W.flagMini(m.code, 12)) + '&nbsp;' : ''}${/\[\[|''|\{\{/.test(m.label) ? markup(m.label) : `<a class="wl">${esc(m.label)}</a>`}</div>`).join('');
  };
  W.memberMD = (ms) => ms.map((m) => `${W.flagEmoji(m.code) ? W.flagEmoji(m.code) + ' ' : ''}${W.markupMD(m.label)}`).join(', ');
  W.collapsible = (title, count, inner, collapsed) => collapsed
    ? `<details><summary class="wbx-collapse-h"><b>${title}${count != null ? ` (${count})` : ''}</b><span>[${esc(t('show'))}]</span></summary><div class="wbx-members">${inner}</div></details>`
    : `${title ? `<div style="font-weight:bold">${title}${count != null ? ` (${count})` : ''}</div>` : ''}<div class="wbx-members">${inner}</div>`;

  /** membros de um grupo: itens preenchidos, com o código ISO (para o mapa) tirado da bandeira */
  const msOf = (g) => W.Items.normList(g.items).filter((x) => !x.hr && W.Items.filled(x)).map((x) => Object.assign({}, x, { code: /^fi:/.test(x.flag) ? x.flag.slice(3) : W.isFlag(x.flag) ? x.flag : '' }));
  const groupHTML = (g) => `<div class="wbx-bel wbx-members-l">${W.Items.html(g.items)}</div>`;

  W.types.alliance = {
    icon: '🤝',
    sections: [
      { id: 'al_main', fields: [F.text('name'), F.text('native_name', { w: 'half' }), F.text('abbreviation', { w: 'half' }), F.text('formerly_called'), F.img('flag'), F.img('emblem'), F.text('motto'), F.text('atype', { w: 'half' }), F.text('purpose', { w: 'half' }),
          F.text('headquarters', { w: 'half' }), F.text('coordinates', { w: 'half', ph: 'ph.coords' }), F.text('region_served', { w: 'half' }), F.text('languages', { w: 'half' }), F.text('working_languages', { w: 'half' }), F.text('membership_type', { w: 'half', ph: 'ph.membership_type' })] },
      {
        id: 'al_members', fields: [F.note('members_hint2'), F.list('groups', [
          F.text('title', { w: 'half' }), F.color('color'), F.chk('collapsed'), F.chk('inmap', { def: true }),
          F.items('items', { lk: 'members' })
        ], { sum: (it) => it.title, color: 'color', def: [{ _id: 'g1', title: '', color: '#3366cc', collapsed: false, inmap: true, items: [] }] })]
      },
      { id: 'al_map', fields: [F.chk('map_on', { def: true }), F.sel('frame', ['auto', 'world', 'europe', 'americas', 'latam', 'africa', 'asia', 'mideast', 'oceania']), F.color('map_base', { def: '#d8d8d8' }), F.color('map_sea'), F.chk('legend', { def: true }), F.text('map_caption')] },
      { id: 'al_hist', fields: [F.text('formation', { w: 'half' }), F.text('dissolved', { w: 'half' }), F.list('events', [F.text('event', { w: 'half' }), F.text('date', { w: 'half' })], { sum: (it) => it.event })] },
      { id: 'al_leaders', fields: [F.list('leaders', [F.text('title', { w: 'half' }), F.text('name', { w: 'half' })], { sum: (it) => it.title + ' — ' + it.name }), F.text('main_organ', { w: 'half' }), F.text('parent_org', { w: 'half' }), F.area('subsidiaries', { ph: 'ph.lines' })] },
      { id: 'al_data', fields: [F.text('personnel', { w: 'half' }), F.text('budget', { w: 'half' }), F.text('staff', { w: 'half' }), F.text('combined_gdp', { w: 'half' }), F.text('combined_pop', { w: 'half' }), F.text('combined_area', { w: 'half' }), F.text('website')] }
    ],
    style: { headerBg: '#ccccff' },
    titleOf: (d) => d.name,
    /** membros em texto ("br | Nome") → itens com bandeira própria (v1.2.3) */
    upgrade(d) {
      (d.groups || []).forEach((g) => { if (g && !Array.isArray(g.items) && typeof g.members === 'string') g.items = W.Items.fromText(g.members, { codes: true }); if (g) delete g.members; });
      return d;
    },
    build(b, d) {
      b.title(d.name, 'name', null, d.abbreviation);
      if (!blank(d.native_name)) b.add({ k: 'full', value: `''${d.native_name}''`, f: 'native_name', cls: 'wbx-aka' });
      if (!blank(d.formerly_called)) b.add({ k: 'full', value: `${L('formerly_called')}: ${d.formerly_called}`, f: 'formerly_called', cls: 'wbx-aka' });
      b.imgs([Object.assign({ f: 'flag' }, d.flag, { cap: d.flag.cap || (d.flag.src ? L('flag_cap') : '') }), Object.assign({ f: 'emblem' }, d.emblem, { cap: d.emblem.cap || (d.emblem.src ? L('emblem_cap') : '') })], 'flag');
      if (!blank(d.motto)) b.full(`'''${L('motto')}:''' ''${d.motto}''`, 'motto');
      const groups = (d.groups || []).map((g) => Object.assign({}, g, { ms: msOf(g) }));
      if (d.map_on) {
        const mapGroups = groups.filter((g) => g.inmap).map((g) => ({ color: g.color, codes: g.ms.map((m) => m.code).filter(Boolean) }));
        const svg = W.worldMap(mapGroups, { frame: d.frame || 'auto', base: d.map_base, sea: d.map_sea, width: 260 });
        const leg = d.legend ? W.legend(groups.filter((g) => g.inmap && !blank(g.title)).map((g) => ({ label: g.title, color: g.color }))) : '';
        if (svg && mapGroups.some((g) => g.codes.length)) b.raw(svg + leg + (blank(d.map_caption) ? '' : `<div class="wbx-cap">${markup(d.map_caption)}</div>`), blank(d.map_caption) ? '' : `*${W.markupMD(d.map_caption)}*`, 'map_on');
      }
      b.row(L('atype'), d.atype, 'atype');
      b.row(L('purpose'), d.purpose, 'purpose');
      b.row(L('headquarters'), [d.headquarters, blank(d.coordinates) ? '' : `<small>${d.coordinates}</small>`].filter((x) => !blank(x)).join('\n'), 'headquarters');
      b.row(L('region_served'), d.region_served, 'region_served');
      b.row(L('languages'), d.languages, 'languages');
      b.row(L('working_languages'), d.working_languages, 'working_languages');
      b.group(d.membership_type || L('membership'), 'groups', () => {
        groups.forEach((g, i) => {
          if (!g.ms.length) return;
          const title = blank(g.title) ? '' : `<span class="wbx-sw" style="background:${W.safeColor(g.color) || '#3366cc'}"></span>${markup(g.title)}`;
          b.raw(W.collapsible(title, g.collapsed ? g.ms.length : null, groupHTML(g), g.collapsed), (blank(g.title) ? '' : `**${W.markupMD(g.title)}** (${g.ms.length}): `) + g.ms.map(W.Items.entryMD).filter(Boolean).join(', '), `groups.${i}`, (blank(g.title) ? '' : `'''${g.title}'''<br />`) + W.Items.wiki(g.items).replace(/\n/g, '<br />'));
        });
      });
      b.group(L('leaders'), 'leaders', () => (d.leaders || []).forEach((l, i) => { if (!blank(l.name)) b.sub(l.title, l.name, `leaders.${i}`); }));
      b.groupRow(L('formation'), d.formation, 'formation', () => (d.events || []).forEach((e, i) => { if (!blank(e.event)) b.sub(e.event, e.date || ' ', `events.${i}`); }));
      b.row(L('dissolved'), d.dissolved, 'dissolved');
      b.row(L('main_organ'), d.main_organ, 'main_organ');
      b.row(L('parent_org'), d.parent_org, 'parent_org');
      b.row(L('subsidiaries'), W.lines(d.subsidiaries).join('\n'), 'subsidiaries');
      ['personnel', 'combined_pop', 'combined_area', 'combined_gdp', 'budget', 'staff'].forEach((k) => b.row(L(k), d[k], k));
      if (!blank(d.website)) b.row(L('website'), `{{URL|${d.website}}}`, 'website');
    },
    article(d) {
      const groups = (d.groups || []).map((g) => Object.assign({}, g, { ms: msOf(g) })).filter((g) => g.ms.length);
      if (!groups.length) return [];
      return [{ title: t('art.members'), html: `<table class="wp-table"><tr><th>${esc(L('member'))}</th><th>${esc(L('status'))}</th></tr>${groups.map((g) => g.ms.map((m) => `<tr><td>${W.Items.entryHTML(m)}</td><td><span class="wbx-sw" style="background:${W.safeColor(g.color)}"></span>${markup(g.title || '')}</td></tr>`).join('')).join('')}</table>` }];
    },
    wiki(d) {
      const groups = (d.groups || []).map((g) => Object.assign({}, g, { ms: msOf(g) })).filter((g) => g.ms.length);
      const p = [['name', d.name], ['native_name', d.native_name], ['abbreviation', d.abbreviation], ['former_name', d.formerly_called], ['image', W.wikiImg(d.flag)], ['logo', W.wikiImg(d.emblem)], ['motto', d.motto], ['type', d.atype], ['purpose', d.purpose],
        ['formation', d.formation], ['dissolved', d.dissolved], ['headquarters', d.headquarters], ['coordinates', d.coordinates], ['region_served', d.region_served], ['official_language', d.languages], ['working_language', d.working_languages],
        ['membership', groups.map((g) => (blank(g.title) ? '' : `'''${g.title}''' (${g.ms.length})<br />`) + W.Items.wiki(g.items).replace(/\n/g, '<br />')).join('<br />')]];
      (d.leaders || []).forEach((l, i) => p.push([`leader_title${i ? i + 1 : ''}`, l.title], [`leader_name${i ? i + 1 : ''}`, l.name]));
      p.push(['main_organ', d.main_organ], ['parent_organization', d.parent_org], ['subsidiaries', W.wikiList(W.lines(d.subsidiaries))], ['budget', d.budget], ['staff', d.staff], ['website', blank(d.website) ? '' : `{{URL|${d.website}}}`]);
      return W.wikiTpl('Infobox organization', p);
    },
    examples: [{
      id: 'pacto',
      data: () => ({
        name: T('Pacto do Atlântico Sul', 'South Atlantic Pact', 'Pacto del Atlántico Sur', 'Pacte de l\'Atlantique Sud', 'Южноатлантический пакт', 'ميثاق جنوب الأطلسي'), abbreviation: 'PAS',
        flag: { src: W.stripesFlag(['#123c69', '#123c69'], 'h', `<circle cx="300" cy="200" r="110" fill="none" stroke="#fff" stroke-width="14"/><path d="${W.starPath(300, 200, 70)}" fill="#ffd23f"/>`) },
        emblem: { src: W.emblemSVG('PAS', '#123c69') },
        atype: T('[[Aliança militar]] [[Intergovernamentalismo|intergovernamental]]', '[[Military alliance|Intergovernmental military alliance]]', '[[Alianza militar]] [[intergubernamental]]', '[[Alliance militaire]] [[intergouvernementale]]', '[[Военный союз|Межправительственный военный союз]]', '[[تحالف عسكري]] [[حكومي دولي]]'),
        headquarters: T('[[Montevidéu]], Uruguai', '[[Montevideo]], Uruguay', '[[Montevideo]], Uruguay', '[[Montevideo]], Uruguay', '[[Монтевидео]], Уругвай', '[[مونتفيديو]]، الأوروغواي'),
        languages: T('Português, espanhol, inglês', 'Portuguese, Spanish, English', 'Portugués, español, inglés', 'Portugais, espagnol, anglais', 'Португальский, испанский, английский', 'البرتغالية، الإسبانية، الإنجليزية'),
        groups: [
          { title: T('Membros plenos', 'Full members', 'Miembros plenos', 'Membres de plein droit', 'Полноправные члены', 'الأعضاء الكاملون'), color: '#123c69', inmap: true, members: 'br\nar\nuy\nza\nao\nna' },
          { title: T('Observadores', 'Observers', 'Observadores', 'Observateurs', 'Наблюдатели', 'المراقبون'), color: '#8fb8de', inmap: true, members: 'cl\npy\nng\ncv' }
        ],
        map_on: true, frame: 'auto', legend: true,
        formation: T('3 de abril de 1987', '3 April 1987', '3 de abril de 1987', '3 avril 1987', '3 апреля 1987', '3 أبريل 1987'),
        events: [{ event: T('Tratado de Montevidéu', 'Treaty of Montevideo', 'Tratado de Montevideo', 'Traité de Montevideo', 'Договор Монтевидео', 'معاهدة مونتفيديو'), date: '1987' }],
        leaders: [{ title: T('Secretário-geral', 'Secretary General', 'Secretario general', 'Secrétaire général', 'Генеральный секретарь', 'الأمين العام'), name: '[[Javier Etcheverry]]' }],
        website: 'pas.example.int', purpose: T('[[Defesa coletiva]]', '[[Collective defence]]', '[[Defensa colectiva]]', '[[Défense collective]]', '[[Коллективная оборона]]', '[[الدفاع الجماعي]]'), personnel: '1,420,000', main_organ: T('Conselho do Atlântico Sul', 'South Atlantic Council', 'Consejo del Atlántico Sur', 'Conseil de l\'Atlantique Sud', 'Южноатлантический совет', 'مجلس جنوب الأطلسي'), membership_type: T('Estados-membros', 'Member states', 'Estados miembros', 'États membres', 'Государства-члены', 'الدول الأعضاء')
      })
    }]
  };
})();
