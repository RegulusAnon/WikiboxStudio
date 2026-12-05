/* Tipo: Pessoa — {{Infobox person}}, {{Infobox officeholder}}, {{Infobox royalty}} e módulos embutidos
   (militar, científico, musical, escritor, religioso, esportivo) */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank } = W; const L = W.lbl;

  W.plural = function (base, n) {
    let r = 'other';
    try { r = new Intl.PluralRules(W.lang).select(n); } catch (e) { /* ignora */ }
    return W.has(base + '.' + r) ? t(base + '.' + r, { n }) : t(base + '.other', { n });
  };
  function ageText(b, e, dead) {
    const r = W.ageRange(b, e);
    if (!r || r[1] < 0) return '';
    const n = r[0] === r[1] ? r[0] : `${r[0]}–${r[1]}`;
    return W.plural(dead ? 'age_dead' : 'age_alive', r[1]).replace(String(r[1]), String(n));
  }
  const dateOf = (o, txt) => (!blank(txt) ? txt : W.fmtDate(o && o.y, o && o.m, o && o.d));
  const H = (k) => F.text(k, { w: 'half' });
  const A = (k) => F.area(k, { ph: 'ph.lines' });
  const mod = (k) => (d) => !!d[k];

  /* módulos embutidos: [chave do módulo, seção, campos] */
  const MODS = [
    ['mod_military', 'p_military', ['allegiance', 'branch', 'service_years', 'rank', 'service_number', 'unit', 'commands', 'battles', 'military_awards'], 'Infobox military person'],
    ['mod_science', 'p_science', ['fields', 'workplaces', 'thesis_title', 'thesis_year', 'doctoral_advisor', 'academic_advisors', 'doctoral_students', 'notable_students', 'influences', 'influenced'], 'Infobox scientist'],
    ['mod_arts', 'p_arts', ['genres', 'instruments', 'labels', 'associated_acts', 'artist_movement'], 'Infobox musical artist'],
    ['mod_writer', 'p_writer', ['pen_name', 'w_language', 'w_genres', 'w_subjects', 'w_movement'], 'Infobox writer'],
    ['mod_religious', 'p_religious', ['church', 'ordination', 'consecration', 'ordained_by', 'rel_rank'], 'Infobox Christian leader'],
    ['mod_sport', 'p_sport', ['sport', 'sport_position', 'current_team', 'shirt_number', 'national_team', 'sport_years'], 'Infobox sportsperson']
  ];
  const LONG = { commands: 1, battles: 1, military_awards: 1, workplaces: 1, doctoral_students: 1, notable_students: 1, influences: 1, influenced: 1, academic_advisors: 1, genres: 1, instruments: 1, labels: 1, associated_acts: 1, w_genres: 1, w_subjects: 1 };

  W.types.person = {
    icon: '👤',
    sections: [
      { id: 'p_main', fields: [H('honorific_prefix'), H('honorific_suffix'), F.text('name'), H('native_name'), F.text('native_lang', { w: 'half', ph: 'ph.langcode' }), F.img('image')] },
      { id: 'p_modules', fields: [F.note('mods_hint'), F.chk('mod_reign'), F.chk('mod_military'), F.chk('mod_science'), F.chk('mod_arts'), F.chk('mod_writer'), F.chk('mod_religious'), F.chk('mod_sport'), F.chk('mod_crime')] },
      {
        id: 'p_reigns', show: mod('mod_reign'), fields: [F.list('reigns', [
          F.text('succession'), H('reign'), H('coronation'), F.text('cor_type', { w: 'half', ph: 'ph.cor_type' }),
          H('predecessor'), H('successor'), H('regent'), H('heir'), F.text('heir_type', { w: 'half', ph: 'ph.heir_type' })
        ], { sum: (it) => it.succession }), H('house'), H('dynasty'), H('royal_title'), H('royal_anthem')]
      },
      {
        id: 'p_offices', fields: [F.list('offices', [
          F.text('order', { w: 'third', ph: 'ph.order' }), F.text('office', { w: '' }), F.sel('status', ['', 'incumbent', 'acting', 'designate', 'interim', 'elect']),
          H('term_start'), H('term_end'), F.text('term_label', { w: 'half', ph: 'ph.term_label' }),
          F.text('under_label', { w: 'half', ph: 'ph.under' }), H('under'),
          F.list('extras', [H('label'), H('name')], { sum: (it) => it.label + ' — ' + it.name }),
          H('constituency'), H('majority'), H('appointer'), H('nominator'), H('preceded'), H('succeeded')
        ], { sum: (it) => [it.order, it.office].filter(Boolean).join(' ') })]
      },
      { id: 'p_names', fields: [F.text('birth_name'), F.text('full_name'), A('other_names'), H('nickname'), H('pseudonym')] },
      { id: 'p_birth', fields: [F.ymd('birth'), F.text('birth_text', { ph: 'ph.datefree' }), F.text('birth_place'), H('baptised')] },
      {
        id: 'p_death', fields: [F.chk('dead', { w: '' }), F.ymd('death', { show: (d) => d.dead }), F.text('death_text', { ph: 'ph.datefree', show: (d) => d.dead }), F.text('death_place', { show: (d) => d.dead }),
          H('death_cause'), H('body_discovered'), H('resting_place'), F.text('resting_coords', { w: 'half', ph: 'ph.coords' }), A('monuments'),
          H('disappeared_date'), H('disappeared_place'), H('missing_status')]
      },
      { id: 'p_nat', fields: [H('nationality'), H('citizenship'), H('residence'), H('religion_p'), H('denomination')] },
      {
        id: 'p_career', fields: [A('occupation'), H('years_active'), H('era'), H('employer'), H('organization'), H('agent'), A('known_for'), A('notable_works'),
          H('party'), A('otherparty'), H('movement'), H('television'), A('boards'), H('title_p'), H('term_p'), H('predecessor_p'), H('successor_p'), H('height'), H('weight'), H('net_worth')]
      },
      { id: 'p_edu', fields: [F.list('education', [F.text('institution'), H('degree'), H('year')], { sum: (it) => it.institution }), F.text('alma_mater')] },
      {
        id: 'p_family', fields: [
          F.list('spouses', [F.text('name'), F.text('start', { w: 'third' }), F.text('end', { w: 'third' }), F.sel('reason', ['', 'div', 'died', 'sep', 'ann'], { w: 'third' })], { sum: (it) => it.name }),
          A('partners'), A('children'), A('issue'), A('parents'), H('father'), H('mother'),
          F.list('relatives', [H('name'), H('relation')], { sum: (it) => it.name }), H('family')
        ]
      },
      ...MODS.map(([m, id, keys]) => ({ id, show: mod(m), fields: keys.map((k) => (LONG[k] ? A(k) : H(k))) })),
      { id: 'p_crime', show: mod('mod_crime'), fields: [A('criminal_charges'), H('criminal_penalty'), H('criminal_status'), H('victims'), H('date_apprehended'), H('imprisoned')] },
      { id: 'p_awards', fields: [F.list('awards', [H('award'), H('year')], { sum: (it) => it.award }), A('honours')] },
      { id: 'p_sign', fields: [F.img('signature')] },
      { id: 'p_links', fields: [F.text('website'), F.list('social', [H('label'), H('url')], { sum: (it) => it.label })] },
      { id: 'p_opts', fields: [F.chk('auto_age', { def: true }), F.sel('list_style', ['lines', 'inline']), F.chk('personal_hdr', { def: true })] }
    ],
    titleOf: (d) => d.name,
    build(b, d) {
      const inline = d.list_style === 'inline';
      const lst = (s) => W.lines(s).join('\n');
      const R = (k, label) => b.row(label || L(k), d[k], k);
      const RL = (k, label) => b.row(label || L(k), lst(d[k]), k, { inline });
      b.title(d.name, 'name', d.honorific_prefix, d.honorific_suffix);
      if (!blank(d.native_name)) b.add({ k: 'full', value: `''${d.native_name}''`, f: 'native_name', cls: 'wbx-aka' });
      b.img(d.image, 'image');

      // reinados
      const reigns = d.mod_reign ? (d.reigns || []).filter((r) => !blank(r.succession) || !blank(r.reign)) : [];
      reigns.forEach((r, i) => {
        const f = `reigns.${i}`;
        b.office(r.succession, '', f);
        R2('reign', r.reign, f); b.row(r.cor_type || L('coronation'), r.coronation, f);
        b.row(L('predecessor'), r.predecessor, f); b.row(L('successor'), r.successor, f);
        b.row(L('regent'), r.regent, f); b.row(r.heir_type || L('heir'), r.heir, f);
      });
      function R2(k, v, f) { b.row(L(k), v, f); }

      // cargos
      const offs = (d.offices || []).filter((o) => !blank(o.office));
      offs.forEach((o, i) => {
        const f = `offices.${i}`;
        const st = o.status ? t('o.' + o.status) : '';
        b.office([o.order, o.office].filter((x) => !blank(x)).join(' '), st, f);
        if (!blank(o.term_start)) {
          const open = blank(o.term_end);
          const lbl = !blank(o.term_label) ? o.term_label : open ? (o.status === 'elect' || o.status === 'designate' ? L('assuming') : L('assumed')) : L('in_office');
          b.full(`'''${lbl}'''<br>${o.term_start}${open ? '' : ' – ' + o.term_end}`, f);
        }
        b.row(o.under_label || L('under'), o.under, f);
        (o.extras || []).forEach((x, j) => b.row(x.label, x.name, `${f}.extras.${j}`));
        b.row(L('constituency'), o.constituency, f);
        b.row(L('majority'), o.majority, f);
        b.row(L('appointer'), o.appointer, f);
        b.row(L('nominator'), o.nominator, f);
        b.row(L('preceded'), o.preceded, f);
        b.row(L('succeeded'), o.succeeded, f);
      });
      if ((offs.length || reigns.length) && d.personal_hdr !== false) b.hdr(L('personal'), 'name');

      // dados pessoais
      const now = W.today();
      const age = d.auto_age && d.birth && d.birth.y && blank(d.birth_text);
      let born = dateOf(d.birth, d.birth_text);
      if (born && age && !d.dead) born += ' ' + ageText(d.birth, now, false);
      b.row(L('born'), [d.birth_name, born, d.birth_place].filter((x) => !blank(x)).join('\n'), 'birth');
      R('baptised');
      b.row(L('disappeared'), [d.disappeared_date, d.disappeared_place].filter((x) => !blank(x)).join('\n'), 'disappeared_date');
      R('missing_status');
      if (d.dead) {
        let died = dateOf(d.death, d.death_text);
        if (died && age && d.death && d.death.y && blank(d.death_text)) died += ' ' + ageText(d.birth, d.death, true);
        b.row(L('died'), [died, d.death_place].filter((x) => !blank(x)).join('\n'), 'death');
      }
      R('death_cause'); R('body_discovered');
      b.row(L('resting_place'), [d.resting_place, blank(d.resting_coords) ? '' : `<small>${d.resting_coords}</small>`].filter((x) => !blank(x)).join('\n'), 'resting_place');
      RL('monuments');
      R('full_name'); RL('other_names'); R('nickname');
      if (!d.mod_writer) R('pseudonym');
      R('citizenship'); R('nationality'); R('residence');
      if (reigns.length) { R('house'); R('dynasty'); R('royal_title'); R('royal_anthem'); }
      b.row(L('religion_p'), [d.religion_p, d.denomination].filter((x) => !blank(x)).join(' ('), 'religion_p');
      if (!blank(d.religion_p) && !blank(d.denomination)) b.items[b.items.length - 1].value += ')';
      R('party'); RL('otherparty');
      const sp = (d.spouses || []).filter((s) => !blank(s.name)).map((s) => {
        if (blank(s.start) && blank(s.end)) return s.name;
        let x = `${t('sp.m')} ${s.start || '?'}`;
        if (!blank(s.end)) x += s.reason ? `; ${t('sp.' + s.reason)} ${s.end}` : `–${s.end}`;
        return `${s.name} <small>(${x})</small>`;
      });
      b.row(W.plural('b.spouses', sp.length), sp.join('\n'), 'spouses', { inline });
      RL('partners'); RL('children'); RL('issue');
      if (!blank(d.father) || !blank(d.mother)) { R('father'); R('mother'); } else RL('parents');
      const rel = (d.relatives || []).filter((r) => !blank(r.name)).map((r) => r.name + (blank(r.relation) ? '' : ` (${r.relation})`));
      b.row(L('relatives'), rel.join('\n'), 'relatives', { inline });
      R('family');
      const edu = (d.education || []).filter((e) => !blank(e.institution)).map((e) => e.institution + (blank(e.degree) && blank(e.year) ? '' : ` (${[e.degree, e.year].filter((x) => !blank(x)).join(', ')})`));
      b.row(L('education'), edu.join('\n'), 'education', { inline });
      R('alma_mater'); RL('occupation'); R('years_active'); R('era'); R('employer'); R('organization'); R('agent');
      RL('known_for'); RL('notable_works'); R('movement'); R('television'); RL('boards');
      R('title_p'); R('term_p'); R('predecessor_p'); R('successor_p');
      R('height'); R('weight'); R('net_worth');
      if (d.mod_crime) { RL('criminal_charges'); R('criminal_penalty'); R('criminal_status'); R('victims'); R('date_apprehended'); R('imprisoned'); }
      const aw = (d.awards || []).filter((a) => !blank(a.award)).map((a) => a.award + (blank(a.year) ? '' : ` (${a.year})`));
      b.row(L('awards'), aw.join('\n'), 'awards', { inline });
      RL('honours');

      // módulos embutidos
      MODS.forEach(([m, id, keys]) => {
        if (!d[m]) return;
        b.group(L(id), keys[0], () => keys.forEach((k) => (LONG[k] ? RL(k) : R(k))));
      });

      if (d.signature && !blank(d.signature.src)) { b.hdr(L('signature'), 'signature'); b.img(Object.assign({}, d.signature, { w: d.signature.w || 150 }), 'signature'); }
      if (!blank(d.website)) b.row(L('website'), `{{URL|${d.website}}}`, 'website');
      (d.social || []).forEach((s, i) => { if (!blank(s.url)) b.row(s.label || s.url, `{{URL|${s.url}}}`, `social.${i}`); });
    },
    wiki(d) {
      const offs = (d.offices || []).filter((o) => !blank(o.office));
      const reigns = d.mod_reign ? (d.reigns || []).filter((r) => !blank(r.succession)) : [];
      const bd0 = d.birth || {}, e = d.death || {};
      let bd = d.birth_text || '', dd = d.death_text || '';
      if (!bd && bd0.y) bd = d.dead ? (bd0.m ? `{{birth date|${bd0.y}|${bd0.m}|${bd0.d || ''}}}` : bd0.y) : (bd0.m && bd0.d ? `{{birth date and age|${bd0.y}|${bd0.m}|${bd0.d}}}` : `{{birth year and age|${bd0.y}}}`);
      if (d.dead && !dd && e.y) dd = bd0.y && bd0.m && bd0.d && e.m && e.d ? `{{death date and age|${e.y}|${e.m}|${e.d}|${bd0.y}|${bd0.m}|${bd0.d}}}` : (bd0.y ? `{{death year and age|${e.y}|${bd0.y}}}` : e.y);
      const img = d.image || {};
      const ls = (s) => W.wikiList(W.lines(s), d.list_style === 'inline' ? 'hlist' : 'plainlist');
      const p = [['honorific_prefix', d.honorific_prefix], ['name', d.name], ['honorific_suffix', d.honorific_suffix], ['native_name', d.native_name], ['native_name_lang', d.native_lang],
        ['image', W.wikiImg(img)], ['image_size', img.w ? img.w + 'px' : ''], ['alt', img.alt], ['caption', img.cap]];
      reigns.forEach((r, i) => {
        const n = i ? String(i) : '';
        p.push([`succession${n}`, r.succession], [`reign${n}`, r.reign], [`cor-type${n}`, r.cor_type], [`coronation${n}`, r.coronation], [`predecessor${n}`, r.predecessor], [`successor${n}`, r.successor], [`regent${n}`, r.regent], [`heir${n}`, r.heir], [`reg-type${n}`, '']);
      });
      offs.forEach((o, i) => {
        const n = i + 1;
        p.push([`order${n}`, o.order], [`office${n}`, o.office], [`status${n}`, o.status ? t('o.' + o.status) : ''], [`term_start${n}`, o.term_start], [`term_end${n}`, o.term_end], [`term_label${n}`, o.term_label]);
        const key = /pres/i.test(o.under_label || '') ? 'president' : /prim|prem|minist/i.test(o.under_label || '') ? 'primeminister' : /mon|rei|king|queen|roi|rey|кор|ملك/i.test(o.under_label || '') ? 'monarch' : 'leader';
        if (!blank(o.under)) p.push([`${key}${n}`, o.under]);
        (o.extras || []).forEach((x, j) => { if (!blank(x.name)) p.push([`subterm${n}_${j + 1}`, `${x.label}: ${x.name}`]); });
        p.push([`constituency${n}`, o.constituency], [`majority${n}`, o.majority], [`appointer${n}`, o.appointer], [`nominator${n}`, o.nominator], [`predecessor${n}`, o.preceded], [`successor${n}`, o.succeeded]);
      });
      p.push(['birth_name', d.birth_name], ['birth_date', bd], ['birth_place', d.birth_place], ['baptised', d.baptised], ['disappeared_date', d.disappeared_date], ['disappeared_place', d.disappeared_place], ['disappeared_status', d.missing_status]);
      if (d.dead) p.push(['death_date', dd], ['death_place', d.death_place]);
      p.push(['death_cause', d.death_cause], ['body_discovered', d.body_discovered], ['resting_place', d.resting_place], ['resting_place_coordinates', d.resting_coords], ['monuments', ls(d.monuments)],
        ['other_names', ls(d.other_names)], ['nickname', d.nickname], ['citizenship', d.citizenship], ['nationality', d.nationality], ['residence', d.residence],
        ['house', d.house], ['dynasty', d.dynasty], ['religion', d.religion_p], ['denomination', d.denomination], ['party', d.party], ['otherparty', ls(d.otherparty)],
        ['spouse', W.wikiList((d.spouses || []).filter((s) => !blank(s.name)).map((s) => (blank(s.start) ? s.name : `{{marriage|${s.name}|${s.start}${blank(s.end) ? '' : '|' + s.end}${s.reason && s.reason !== 'died' ? '|end=' + s.reason + '.' : ''}}}`)))],
        ['partner', ls(d.partners)], ['children', ls(d.children)], ['issue', ls(d.issue)], ['parents', ls(d.parents)], ['father', d.father], ['mother', d.mother],
        ['relatives', W.wikiList((d.relatives || []).filter((r) => !blank(r.name)).map((r) => r.name + (blank(r.relation) ? '' : ` (${r.relation})`)))], ['family', d.family],
        ['education', W.wikiList((d.education || []).filter((x) => !blank(x.institution)).map((x) => x.institution + (blank(x.degree) && blank(x.year) ? '' : ` (${[x.degree, x.year].filter(Boolean).join(', ')})`)))],
        ['alma_mater', d.alma_mater], ['occupation', ls(d.occupation)], ['years_active', d.years_active], ['era', d.era], ['employer', d.employer], ['organization', d.organization], ['agent', d.agent],
        ['known_for', ls(d.known_for)], ['notable_works', ls(d.notable_works)], ['movement', d.movement], ['television', d.television], ['board_member_of', ls(d.boards)],
        ['title', d.title_p], ['term', d.term_p], ['predecessor', d.predecessor_p], ['successor', d.successor_p], ['height', d.height], ['weight', d.weight], ['net_worth', d.net_worth],
        ['criminal_charges', ls(d.criminal_charges)], ['criminal_penalty', d.criminal_penalty], ['criminal_status', d.criminal_status],
        ['awards', W.wikiList((d.awards || []).filter((a) => !blank(a.award)).map((a) => a.award + (blank(a.year) ? '' : ` (${a.year})`)))], ['honours', ls(d.honours)],
        ['signature', W.wikiImg(d.signature)], ['website', blank(d.website) ? '' : `{{URL|${d.website}}}`]);
      const mods = MODS.filter(([m]) => d[m]).map(([m, id, keys, tpl]) => `{{${tpl}\n| embed = yes\n${keys.filter((k) => !blank(d[k])).map((k) => `| ${k} = ${LONG[k] ? W.lines(d[k]).join('<br />') : d[k]}`).join('\n')}\n}}`);
      mods.forEach((m, i) => p.push([`module${i ? i + 1 : ''}`, m]));
      return W.wikiTpl(reigns.length ? 'Infobox royalty' : offs.length ? 'Infobox officeholder' : 'Infobox person', p);
    },
    examples: [
      {
        id: 'helena',
        data: () => ({
          name: 'Helena Vasconcelos', image: { src: W.avatar('#7a5c99', 'HV'), cap: T('Vasconcelos em 2019', 'Vasconcelos in 2019', 'Vasconcelos en 2019', 'Vasconcelos en 2019', 'Васконселос в 2019 году', 'فاسكونسيلوس عام 2019'), w: 220 },
          birth_name: 'Helena Maria Vasconcelos', birth: { y: 1961, m: 3, d: 14 }, birth_place: T('[[Ouro Preto]], [[Minas Gerais]], Brasil', '[[Ouro Preto]], [[Minas Gerais]], Brazil', '[[Ouro Preto]], [[Minas Gerais]], Brasil', '[[Ouro Preto]], [[Minas Gerais]], Brésil', '[[Ору-Прету]], [[Минас-Жерайс]], Бразилия', '[[أورو بريتو]]، [[ميناس جيرايس]]، البرازيل'),
          offices: [
            { order: T('12.ª', '12th', '12.ª', '12e', '12-й', 'الـ12'), office: T('Presidente da Academia Aureliana de Ciências', 'President of the Aurelian Academy of Sciences', 'Presidenta de la Academia Aureliana de Ciencias', 'Présidente de l\'Académie aurélienne des sciences', 'Президент Аурелианской академии наук', 'رئيسة الأكاديمية الأوريلية للعلوم'), status: 'incumbent', term_start: T('3 de março de 2021', '3 March 2021', '3 de marzo de 2021', '3 mars 2021', '3 марта 2021', '3 مارس 2021'), preceded: '[[Otávio Lessa]]' },
            { office: T('Ministra da Ciência e Tecnologia', 'Minister of Science and Technology', 'Ministra de Ciencia y Tecnología', 'Ministre de la Science et de la Technologie', 'Министр науки и технологий', 'وزيرة العلوم والتكنولوجيا'), term_start: T('1 de janeiro de 2011', '1 January 2011', '1 de enero de 2011', '1er janvier 2011', '1 января 2011', '1 يناير 2011'), term_end: T('31 de dezembro de 2014', '31 December 2014', '31 de diciembre de 2014', '31 décembre 2014', '31 декабря 2014', '31 ديسمبر 2014'), under_label: T('Presidente', 'President', 'Presidente', 'Président', 'Президент', 'الرئيس'), under: '[[Carlos Andrade]]', preceded: '[[Paulo Teixeira Lima]]', succeeded: '[[Rita Moraes]]' },
            { office: T('Deputada federal por Minas Gerais', 'Member of the Chamber of Deputies for Minas Gerais', 'Diputada federal por Minas Gerais', 'Députée fédérale du Minas Gerais', 'Депутат от Минас-Жерайса', 'نائبة اتحادية عن ميناس جيرايس'), term_start: '2003', term_end: '2011', constituency: 'Minas Gerais', majority: '182,404' }
          ],
          nationality: T('Brasileira', 'Brazilian', 'Brasileña', 'Brésilienne', 'Бразилия', 'برازيلية'), party: '[[Partido da Aurora Democrática|PAD]] (1998–)',
          occupation: T('Física\nProfessora\nEscritora', 'Physicist\nProfessor\nWriter', 'Física\nProfesora\nEscritora', 'Physicienne\nProfesseure\nÉcrivaine', 'Физик\nПрофессор\nПисатель', 'فيزيائية\nأستاذة جامعية\nكاتبة'),
          years_active: '1985–', known_for: T('Modelo Vasconcelos de supercondutividade', 'Vasconcelos model of superconductivity', 'Modelo Vasconcelos de superconductividad', 'Modèle de Vasconcelos de la supraconductivité', 'Модель сверхпроводимости Васконселос', 'نموذج فاسكونسيلوس للموصلية الفائقة'),
          education: [{ institution: '[[UFMG]]', degree: 'BSc', year: '1983' }, { institution: '[[MIT]]', degree: 'PhD', year: '1989' }],
          spouses: [{ name: 'Ricardo Lemos', start: '1990', end: '2004', reason: 'div' }, { name: 'Tomás Avelar', start: '2008' }], children: '2',
          mod_science: true, fields: T('[[Física da matéria condensada]]', '[[Condensed matter physics]]', '[[Física de la materia condensada]]', '[[Physique de la matière condensée]]', '[[Физика конденсированного состояния]]', '[[فيزياء المادة المكثفة]]'),
          workplaces: T('[[Universidade de São Paulo]]\n[[CERN]]', '[[University of São Paulo]]\n[[CERN]]', '[[Universidad de São Paulo]]\n[[CERN]]', '[[Université de São Paulo]]\n[[CERN]]', '[[Университет Сан-Паулу]]\n[[ЦЕРН]]', '[[جامعة ساو باولو]]\n[[سيرن]]'),
          thesis_title: "''Pairing in layered cuprates''", thesis_year: '1989', doctoral_advisor: '[[Arthur Kessler]]',
          awards: [{ award: T('[[Prêmio Almirante Álvaro Alberto]]', '[[Admiral Álvaro Alberto Prize]]', '[[Premio Almirante Álvaro Alberto]]', '[[Prix Amiral Álvaro Alberto]]', '[[Премия адмирала Алвару Алберту]]', '[[جائزة الأدميرال ألفارو ألبرتو]]'), year: '2007' }],
          website: 'helena-vasconcelos.example.org',
          article: {
            lead: T("'''Helena Maria Vasconcelos''' (nascida em 14 de março de 1961) é uma física e política brasileira fictícia, presidente da Academia Aureliana de Ciências desde 2021.[^1]\n\nFoi ministra da Ciência e Tecnologia entre 2011 e 2014.", "'''Helena Maria Vasconcelos''' (born 14 March 1961) is a fictional Brazilian physicist and politician who has been president of the Aurelian Academy of Sciences since 2021.[^1]\n\nShe served as Minister of Science and Technology from 2011 to 2014.", "'''Helena Maria Vasconcelos''' (nacida el 14 de marzo de 1961) es una física y política brasileña ficticia, presidenta de la Academia Aureliana de Ciencias desde 2021.[^1]\n\nFue ministra de Ciencia y Tecnología entre 2011 y 2014.", "'''Helena Maria Vasconcelos''' (née le 14 mars 1961) est une physicienne et femme politique brésilienne fictive, présidente de l'Académie aurélienne des sciences depuis 2021.[^1]\n\nElle a été ministre de la Science et de la Technologie de 2011 à 2014.", "'''Хелена Мария Васконселос''' (род. 14 марта 1961) — вымышленный бразильский физик и политик, президент Аурелианской академии наук с 2021 года.[^1]\n\nВ 2011—2014 годах — министр науки и технологий.", "'''هيلينا ماريا فاسكونسيلوس''' (مواليد 14 مارس 1961) فيزيائية وسياسية برازيلية خيالية، ترأس الأكاديمية الأوريلية للعلوم منذ 2021.[^1]\n\nشغلت منصب وزيرة العلوم والتكنولوجيا بين 2011 و2014."),
            sections: [{ level: 'h2', title: T('Biografia', 'Biography', 'Biografía', 'Biographie', 'Биография', 'السيرة'), text: T('Nascida em Ouro Preto, formou-se em física pela UFMG.', 'Born in Ouro Preto, she graduated in physics from UFMG.', 'Nacida en Ouro Preto, se graduó en física por la UFMG.', 'Née à Ouro Preto, elle est diplômée en physique de l\'UFMG.', 'Родилась в Ору-Прету, окончила физический факультет UFMG.', 'ولدت في أورو بريتو وتخرجت في الفيزياء من جامعة UFMG.') }, { level: 'h2', title: T('Carreira política', 'Political career', 'Carrera política', 'Carrière politique', 'Политическая карьера', 'المسيرة السياسية'), text: '…' }],
            categories: T('Físicos do Brasil\nPolíticos fictícios', 'Brazilian physicists\nFictional politicians', 'Físicos de Brasil\nPolíticos ficticios', 'Physicien brésilien\nPersonnalité politique de fiction', 'Физики Бразилии\nВымышленные политики', 'فيزيائيون برازيليون\nسياسيون خياليون'), langs: '14', short_desc: T('Física e política brasileira', 'Brazilian physicist and politician', 'Física y política brasileña', 'Physicienne et femme politique brésilienne', 'Бразильский физик и политик', 'فيزيائية وسياسية برازيلية')
          },
          notes: [{ text: T("Academia Aureliana de Ciências. ''Relatório anual 2021''.", "Aurelian Academy of Sciences. ''Annual report 2021''.", "Academia Aureliana de Ciencias. ''Informe anual 2021''.", "Académie aurélienne des sciences. ''Rapport annuel 2021''.", "Аурелианская академия наук. ''Годовой отчёт 2021''.", "الأكاديمية الأوريلية للعلوم. ''التقرير السنوي 2021''.") }]
        })
      },
      {
        id: 'king',
        data: () => ({
          honorific_prefix: T('Sua Majestade', 'His Majesty', 'Su Majestad', 'Sa Majesté', 'Его Величество', 'جلالة'), name: T('Afonso III', 'Afonso III', 'Alfonso III', 'Alphonse III', 'Афонсу III', 'ألفونسو الثالث'),
          image: { src: W.avatar('#8a6d1f', 'A III'), w: 220, cap: T('Retrato oficial, 1902', 'Official portrait, 1902', 'Retrato oficial, 1902', 'Portrait officiel, 1902', 'Официальный портрет, 1902', 'الصورة الرسمية، 1902') },
          mod_reign: true, mod_military: true,
          reigns: [{ succession: T('Rei de Aurélia', 'King of Aurelia', 'Rey de Aurelia', 'Roi d\'Aurélie', 'Король Аурелии', 'ملك أوريليا'), reign: '12 V 1889 – 3 X 1931', coronation: '20 VIII 1889', predecessor: T('[[Pedro II de Aurélia|Pedro II]]', '[[Pedro II of Aurelia|Pedro II]]', '[[Pedro II de Aurelia|Pedro II]]', '[[Pierre II d\'Aurélie|Pierre II]]', '[[Педру II]]', '[[بيدرو الثاني]]'), successor: T('[[Isabel II de Aurélia|Isabel II]]', '[[Isabel II of Aurelia|Isabel II]]', '[[Isabel II de Aurelia|Isabel II]]', '[[Isabelle II d\'Aurélie|Isabelle II]]', '[[Изабелла II]]', '[[إيزابيل الثانية]]') }],
          birth: { y: 1864, m: 2, d: 9 }, birth_place: T('Palácio Real, [[Porto Celeste]]', 'Royal Palace, [[Porto Celeste]]', 'Palacio Real, [[Porto Celeste]]', 'Palais royal, [[Porto Celeste]]', 'Королевский дворец, [[Порту-Селести]]', 'القصر الملكي، [[بورتو سيليستي]]'),
          dead: true, death: { y: 1931, m: 10, d: 3 }, death_place: '[[Porto Celeste]]', resting_place: T('Panteão Real de São Bento', 'Royal Pantheon of São Bento', 'Panteón Real de São Bento', 'Panthéon royal de São Bento', 'Королевский пантеон Сан-Бенту', 'المدفن الملكي في ساو بنتو'),
          house: T('[[Casa de Bragança-Celeste]]', '[[House of Bragança-Celeste]]', '[[Casa de Braganza-Celeste]]', '[[Maison de Bragance-Celeste]]', '[[Браганса-Селести]]', '[[آل براغانزا-سيليستي]]'),
          spouses: [{ name: T('Amélia de Sabóia', 'Amélia of Savoy', 'Amelia de Saboya', 'Amélie de Savoie', 'Амелия Савойская', 'أميليا من سافوي'), start: '1886', end: '1931', reason: 'died' }],
          issue: T('Isabel II\nInfante Duarte', 'Isabel II\nInfante Duarte', 'Isabel II\nInfante Duarte', 'Isabelle II\nInfant Duarte', 'Изабелла II\nИнфант Дуарте', 'إيزابيل الثانية\nالأمير دوارتي'),
          father: T('[[Pedro II de Aurélia]]', '[[Pedro II of Aurelia]]', '[[Pedro II de Aurelia]]', '[[Pierre II d\'Aurélie]]', '[[Педру II]]', '[[بيدرو الثاني]]'), mother: 'Leonor de Habsburgo',
          religion_p: T('[[Catolicismo]]', '[[Catholic Church|Catholicism]]', '[[Catolicismo]]', '[[Catholicisme]]', '[[Католицизм]]', '[[الكاثوليكية]]'),
          allegiance: T('Reino de Aurélia', 'Kingdom of Aurelia', 'Reino de Aurelia', 'Royaume d\'Aurélie', 'Королевство Аурелия', 'مملكة أوريليا'), branch: T('[[Exército Real Aureliano]]', '[[Royal Aurelian Army]]', '[[Ejército Real Aureliano]]', '[[Armée royale aurélienne]]', '[[Королевская армия Аурелии]]', '[[الجيش الملكي الأوريلي]]'),
          service_years: '1880–1889', rank: T('Marechal de campo', 'Field marshal', 'Mariscal de campo', 'Maréchal', 'Фельдмаршал', 'مشير'), battles: T('[[Batalha de Cerro Alto]]', '[[Battle of Cerro Alto]]', '[[Batalla de Cerro Alto]]', '[[Bataille de Cerro Alto]]', '[[Битва при Серро-Алто]]', '[[معركة سيرو ألتو]]'),
          signature: { src: W.svgURI('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="90" viewBox="0 0 300 90"><path d="M10 60c30-50 40 30 60-10s20 30 40 0 30-40 45 10 25-30 40-5 30 20 55-25 20 30 40 20" fill="none" stroke="#1a1a40" stroke-width="3" stroke-linecap="round"/></svg>'), w: 150 },
          article: { lead: T("'''Afonso III''' (1864–1931) foi rei fictício de Aurélia de 1889 até sua morte.", "'''Afonso III''' (1864–1931) was the fictional King of Aurelia from 1889 until his death.", "'''Alfonso III''' (1864–1931) fue rey ficticio de Aurelia desde 1889 hasta su muerte.", "'''Alphonse III''' (1864–1931) fut le roi fictif d'Aurélie de 1889 à sa mort.", "'''Афонсу III''' (1864—1931) — вымышленный король Аурелии с 1889 года до смерти.", "'''ألفونسو الثالث''' (1864–1931) ملك خيالي لأوريليا من 1889 حتى وفاته."), skin: 'vector2010' }
        })
      }
    ]
  };
})();
