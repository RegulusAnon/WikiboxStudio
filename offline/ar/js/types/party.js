/* Tipo: Partido político ({{Infobox political party}}) */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank, esc, markup } = W; const L = W.lbl;

  W.tint = function (hex, a) {
    const m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(String(hex || '').trim()); if (!m) return hex;
    let h = m[1]; if (h.length === 3) h = h.replace(/./g, '$&$&');
    const c = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)).map((v) => Math.round(v + (255 - v) * a));
    return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  };
  W.spectrum = function (pos) {
    const x = ((Math.max(-10, Math.min(10, +pos || 0)) + 10) / 20) * 100;
    return `<div style="margin:2px 0 4px"><div style="position:relative;height:12px;border:1px solid #72777d;background:linear-gradient(to right,#c62828,#ef9a9a 30%,#e0e0e0 50%,#90caf9 70%,#1565c0)" dir="ltr"><span style="position:absolute;top:-4px;left:calc(${x}% - 2px);width:4px;height:18px;background:#000"></span></div><div style="display:flex;justify-content:space-between;font-size:80%" dir="ltr"><span>${esc(t('spc.left'))}</span><span>${esc(t('spc.center'))}</span><span>${esc(t('spc.right'))}</span></div></div>`;
  };
  W.compass = function (x, y, color) {
    const S = 160, px = ((+x + 10) / 20) * S, py = ((10 - +y) / 20) * S;
    const grid = Array.from({ length: 19 }, (_, i) => (i + 1) * (S / 20)).map((v) => `<path d="M${v} 0V${S}M0 ${v}H${S}" stroke="#000" stroke-opacity=".08"/>`).join('');
    return `<svg class="wbx-svg" xmlns="http://www.w3.org/2000/svg" width="${S + 40}" height="${S + 30}" viewBox="-20 -15 ${S + 40} ${S + 30}" font-size="9" font-family="sans-serif"><rect width="${S / 2}" height="${S / 2}" fill="#ff9a9a"/><rect x="${S / 2}" width="${S / 2}" height="${S / 2}" fill="#9ac9ff"/><rect y="${S / 2}" width="${S / 2}" height="${S / 2}" fill="#b5e5a4"/><rect x="${S / 2}" y="${S / 2}" width="${S / 2}" height="${S / 2}" fill="#e3c4f5"/>${grid}<path d="M${S / 2} 0V${S}M0 ${S / 2}H${S}" stroke="#000" stroke-width="1.2"/><rect width="${S}" height="${S}" fill="none" stroke="#000"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="${W.safeColor(color) || '#000'}" stroke="#fff" stroke-width="2"/><text x="${S / 2}" y="-4" text-anchor="middle" fill="currentColor">${esc(t('cp.auth'))}</text><text x="${S / 2}" y="${S + 11}" text-anchor="middle" fill="currentColor">${esc(t('cp.lib'))}</text><text x="-3" y="${S / 2 + 3}" text-anchor="end" fill="currentColor">${esc(t('cp.l'))}</text><text x="${S + 3}" y="${S / 2 + 3}" fill="currentColor">${esc(t('cp.r'))}</text></svg>`;
  };
  W.simpleTable = function (cols, txt) {
    const head = String(cols || '').split('|').map((x) => x.trim());
    const rows = W.lines(txt).map((l) => l.split('|').map((x) => x.trim()));
    if (!rows.length) return null;
    const nc = Math.max(head.length, ...rows.map((r) => r.length));
    const H = Array.from({ length: nc }, (_, i) => head[i] || '');
    return {
      html: `<table class="wbx-mini">${H.some(Boolean) ? `<tr>${H.map((h) => `<th>${markup(h)}</th>`).join('')}</tr>` : ''}${rows.map((r) => `<tr>${H.map((_, i) => `<td>${markup(r[i] || '')}</td>`).join('')}</tr>`).join('')}</table>`,
      md: `| ${H.map(W.mdCell).join(' | ')} |\n|${H.map(() => '---').join('|')}|\n${rows.map((r) => `| ${H.map((_, i) => W.mdCell(r[i] || '')).join(' | ')} |`).join('\n')}`,
      wiki: `{| class="wikitable"\n! ${H.join(' !! ')}\n${rows.map((r) => '|-\n| ' + H.map((_, i) => r[i] || '').join(' || ')).join('\n')}\n|}`
    };
  };
  const mainColor = (d) => { const c = (d.colors || []).find((x) => x.official !== false && W.safeColor(x.color)) || (d.colors || [])[0]; return c ? W.safeColor(c.color) : ''; };

  W.types.party = {
    icon: '🎗️',
    sections: [
      { id: 'pa_main', fields: [F.text('name'), F.text('native_name', { w: 'half' }), F.text('abbreviation', { w: 'half' }), F.text('country', { w: 'half' }), F.sel('header_style', ['filled', 'strip', 'neutral']), F.img('logo'), F.text('ballot_number', { w: 'half' }), F.text('registration', { w: 'half' }), F.text('legal_status', { w: 'half' })] },
      { id: 'pa_leaders', fields: [F.list('leaders', [F.text('title', { w: 'half' }), F.text('name', { w: 'half' })], { sum: (it) => it.title + ' — ' + it.name }), F.area('founders', { ph: 'ph.lines' }), F.text('parliamentary_leader', { w: 'half' }), F.text('spokesperson', { w: 'half' })] },
      { id: 'pa_hist', fields: [F.text('founded', { w: 'half' }), F.text('legalised', { w: 'half' }), F.text('dissolved', { w: 'half' }), F.text('merged_into', { w: 'half' }), F.list('history', [F.sel('kind', ['split', 'merger', 'preceded', 'succeeded', 'custom']), F.text('label', { w: 'half', show: (d, it) => it.kind === 'custom' }), F.text('value')], { sum: (it) => it.value })] },
      { id: 'pa_org', fields: [F.text('headquarters'), F.text('newspaper', { w: 'half' }), F.text('think_tank', { w: 'half' }), F.list('wings', [F.sel('kind', ['youth', 'women', 'student', 'lgbt', 'labour', 'overseas', 'paramilitary', 'custom']), F.text('label', { w: 'half', show: (d, it) => it.kind === 'custom' }), F.text('value')], { sum: (it) => it.value }), F.text('membership', { w: 'half' }), F.text('membership_year', { w: 'half' }), F.text('religion'), F.area('factions', { ph: 'ph.lines' })] },
      {
        id: 'pa_ideo', fields: [
          F.area('ideology', { ph: 'ph.lines' }), F.text('position'), F.chk('spectrum'), F.range('spectrum_pos', -10, 10, { show: (d) => d.spectrum }),
          F.text('pos_social', { w: 'half' }), F.text('pos_fiscal', { w: 'half' }),
          F.chk('compass', { w: '' }), F.range('compass_x', -10, 10, { show: (d) => d.compass }), F.range('compass_y', -10, 10, { show: (d) => d.compass })
        ]
      },
      { id: 'pa_aff', fields: [F.list('affiliations', [F.sel('kind', ['national', 'regional', 'european', 'eu_group', 'international', 'custom']), F.text('label', { w: 'half', show: (d, it) => it.kind === 'custom' }), F.text('value')], { sum: (it) => it.value })] },
      { id: 'pa_colors', fields: [F.list('colors', [F.color('color'), F.text('name', { w: 'half' }), F.chk('official', { def: true })], { sum: (it) => it.name || it.color, color: 'color' }), F.text('colours_note'), F.text('slogan'), F.text('anthem')] },
      { id: 'pa_seats', fields: [F.note('seats_hint'), F.list('seats', [F.text('chamber', { w: 'half' }), F.num('seats'), F.num('total'), F.color('color')], { sum: (it) => it.chamber }), F.text('seats_date', { w: 'half', ph: 'ph.seats_date' })] },
      { id: 'pa_results', fields: [F.text('results_cols', { ph: 'ph.cols' }), F.area('results', { ph: 'ph.rows' })] },
      { id: 'pa_imgs', fields: [F.img('flag'), F.img('symbol'), F.text('website')] }
    ],
    defaults: { header_style: 'filled' },
    titleOf: (d) => d.name,
    styleFn(d, s) {
      const c = mainColor(d); const o = {};
      if (!c || d.header_style === 'neutral') return o;
      if (!d.style || blank(d.style.titleBg)) { if (d.header_style === 'filled') o.titleBg = c; }
      if (!d.style || blank(d.style.headerBg)) o.headerBg = d.header_style === 'filled' ? c : W.tint(c, 0.7);
      return o;
    },
    build(b, d) {
      b.title(d.name, 'name');
      if (d.header_style === 'strip' && mainColor(d)) b.raw(`<div style="height:6px;background:${mainColor(d)}"></div>`, '', 'colors');
      if (!blank(d.native_name)) b.full(`''${d.native_name}''`, 'native_name');
      b.img(d.logo, 'logo');
      b.row(L('abbreviation'), d.abbreviation, 'abbreviation');
      (d.leaders || []).forEach((l, i) => b.row(l.title, l.name, `leaders.${i}`));
      b.row(L('parliamentary_leader'), d.parliamentary_leader, 'parliamentary_leader');
      b.row(L('spokesperson'), d.spokesperson, 'spokesperson');
      b.row(L('founders'), W.lines(d.founders).join('\n'), 'founders');
      b.row(L('founded'), d.founded, 'founded');
      b.row(L('legalised'), d.legalised, 'legalised');
      b.row(L('dissolved'), d.dissolved, 'dissolved');
      b.row(L('merged_into'), d.merged_into, 'merged_into');
      (d.history || []).forEach((h, i) => b.row(h.kind === 'custom' ? h.label : L('h_' + h.kind), h.value, `history.${i}`));
      b.row(L('headquarters'), d.headquarters, 'headquarters');
      b.row(L('newspaper'), d.newspaper, 'newspaper');
      b.row(L('think_tank'), d.think_tank, 'think_tank');
      (d.wings || []).forEach((w, i) => b.row(w.kind === 'custom' ? w.label : L('w_' + w.kind), w.value, `wings.${i}`));
      b.row(blank(d.membership_year) ? L('membership') : `${L('membership')} (${d.membership_year})`, d.membership, 'membership');
      b.row(L('ideology'), W.lines(d.ideology).join('\n'), 'ideology');
      const pos = [d.position, d.spectrum ? W.spectrum(d.spectrum_pos) : ''].filter((x) => !blank(x));
      if (pos.length) b.add({ k: 'row', label: L('position'), value: d.position || ' ', f: 'position' });
      if (d.spectrum) b.raw(W.spectrum(d.spectrum_pos), `${t('f.spectrum_pos')}: ${d.spectrum_pos}`, 'spectrum');
      b.sub(L('pos_social'), d.pos_social, 'pos_social');
      b.sub(L('pos_fiscal'), d.pos_fiscal, 'pos_fiscal');
      b.row(L('religion'), d.religion, 'religion');
      b.row(L('factions'), W.lines(d.factions).join('\n'), 'factions');
      (d.affiliations || []).forEach((a, i) => b.row(a.kind === 'custom' ? a.label : L('a_' + a.kind), a.value, `affiliations.${i}`));
      const cols = (d.colors || []).filter((c) => W.safeColor(c.color));
      const colTxt = (arr) => arr.map((c) => `{{color box|${c.color}}} ${c.name || ''}`.trim()).join('\n');
      b.row(L('colours'), colTxt(cols.filter((c) => c.official !== false)), 'colors');
      b.row(L('colours_defacto'), colTxt(cols.filter((c) => c.official === false)), 'colors');
      if (!blank(d.colours_note) && cols.length) b.items[b.items.length - 1].value += `<br><small>${d.colours_note}</small>`;
      b.row(L('slogan'), blank(d.slogan) ? '' : `''${d.slogan}''`, 'slogan');
      b.row(L('anthem'), blank(d.anthem) ? '' : `''${d.anthem}''`, 'anthem');
      (d.seats || []).forEach((s, i) => {
        if (blank(s.chamber) || !isFinite(W.num(s.seats))) return;
        b.add({ k: 'full', value: `'''${s.chamber}'''`, f: `seats.${i}` });
        b.raw(W.compBar(s.seats, s.total, s.color || mainColor(d)), `${W.markupMD(s.chamber)}: ${s.seats}${blank(s.total) ? '' : ' / ' + s.total}`, `seats.${i}`, `{{Composition bar|${s.seats}|${s.total || 0}|hex=${s.color || mainColor(d) || '#3366cc'}}}`);
      });
      if ((d.seats || []).some((s) => !blank(s.chamber)) && !blank(d.seats_date)) b.add({ k: 'full', value: `<small>${d.seats_date}</small>`, f: 'seats_date' });
      if (d.compass) b.group(L('compass'), 'compass', () => b.raw(W.compass(d.compass_x, d.compass_y, mainColor(d)), `${t('cp.econ')}: ${d.compass_x} · ${t('cp.soc')}: ${d.compass_y}`, 'compass', `<!-- compass: ${d.compass_x}, ${d.compass_y} -->`));
      const rt = W.simpleTable(d.results_cols, d.results);
      if (rt) b.group(L('results_hdr'), 'results', () => b.raw(rt.html, rt.md, 'results'));
      b.img(d.flag, 'flag', blank(d.flag.cap) ? L('party_flag') : d.flag.cap);
      b.img(d.symbol, 'symbol');
      b.row(L('ballot_number'), d.ballot_number, 'ballot_number');
      b.row(L('registration'), d.registration, 'registration');
      b.row(L('legal_status'), d.legal_status, 'legal_status');
      if (!blank(d.website)) b.row(L('website'), `{{URL|${d.website}}}`, 'website');
      b.row(L('country'), d.country, 'country');
    },
    article(d) {
      const rt = W.simpleTable(d.results_cols, d.results);
      return rt ? [{ title: t('art.electoral'), html: rt.html.replace('wbx-mini', 'wp-table') }] : [];
    },
    wiki(d) {
      const p = [['name', d.name], ['native_name', d.native_name], ['logo', W.wikiImg(d.logo)], ['abbreviation', d.abbreviation], ['country', d.country], ['colorcode', mainColor(d)]];
      (d.leaders || []).forEach((l, i) => { if (i < 6) p.push([`leader${i + 1}_title`, l.title], [`leader${i + 1}_name`, l.name]); });
      p.push(['founder', W.wikiList(W.lines(d.founders))], ['parliamentary_leader', d.parliamentary_leader], ['spokesperson', d.spokesperson], ['founded', d.founded], ['legalised', d.legalised], ['dissolved', d.dissolved], ['merged_into', d.merged_into], ['position', ''], ['ballot_number', d.ballot_number], ['registration', d.registration]);
      const hk = { split: 'split', merger: 'merger', preceded: 'predecessor', succeeded: 'successor' };
      (d.history || []).forEach((h) => { if (hk[h.kind]) p.push([hk[h.kind], h.value]); });
      p.push(['headquarters', d.headquarters], ['newspaper', d.newspaper], ['think_tank', d.think_tank]);
      const wk = { youth: 'youth_wing', women: 'womens_wing', student: 'student_wing', lgbt: 'lgbt_wing', labour: 'labor_wing', overseas: 'overseas_wing', paramilitary: 'wing1' };
      (d.wings || []).forEach((w) => { if (wk[w.kind]) p.push([wk[w.kind], w.value]); });
      p.push(['membership', d.membership], ['membership_year', d.membership_year], ['ideology', W.wikiList(W.lines(d.ideology))], ['position', d.position], ['religion', d.religion]);
      const ak = { national: 'national', regional: 'regional', european: 'european', eu_group: 'europarl', international: 'international' };
      (d.affiliations || []).forEach((a) => { if (ak[a.kind]) p.push([ak[a.kind], a.value]); });
      p.push(['colours', (d.colors || []).filter((c) => c.official !== false && c.color).map((c) => `{{color box|${c.color}}} ${c.name || ''}`.trim()).join('<br />')]);
      p.push(['colours_note', d.colours_note], ['slogan', d.slogan], ['anthem', d.anthem], ['factions', W.wikiList(W.lines(d.factions))]);
      (d.seats || []).forEach((s, i) => { if (i < 4 && !blank(s.chamber)) p.push([`seat${i + 1}_title`, s.chamber], [`seat${i + 1}`, `{{Composition bar|${s.seats || 0}|${s.total || 0}|hex=${s.color || mainColor(d) || '#3366cc'}}}`]); });
      p.push(['party_flag', W.wikiImg(d.flag)], ['symbol', W.wikiImg(d.symbol)], ['website', blank(d.website) ? '' : `{{URL|${d.website}}}`]);
      const rt = W.simpleTable(d.results_cols, d.results);
      return W.wikiTpl('Infobox political party', p, rt ? '\n== Election results ==\n' + rt.wiki : '');
    },
    examples: [{
      id: 'pad',
      data: () => ({
        name: T('Partido da Aurora Democrática', 'Democratic Dawn Party', 'Partido de la Aurora Democrática', 'Parti de l\'Aurore démocratique', 'Партия демократической зари', 'حزب الفجر الديمقراطي'), abbreviation: 'PAD',
        country: T('Aurélia', 'Aurelia', 'Aurelia', 'Aurélie', 'Аурелия', 'أوريليا'),
        logo: { src: W.svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="160" viewBox="0 0 300 160"><circle cx="70" cy="110" r="52" fill="#f2b01e"/><rect y="110" width="300" height="50" fill="#fff"/><path d="M0 110H300" stroke="#d62728" stroke-width="8"/><text x="200" y="98" font-family="Georgia,serif" font-weight="bold" font-size="54" fill="#d62728" text-anchor="middle">PAD</text></svg>`), w: 180 },
        leaders: [{ title: T('Presidente', 'President', 'Presidente', 'Président', 'Председатель', 'الرئيس'), name: '[[Marcos Albuquerque]]' }, { title: T('Secretária-geral', 'Secretary-General', 'Secretaria general', 'Secrétaire générale', 'Генеральный секретарь', 'الأمينة العامة'), name: '[[Lúcia Fontes]]' }],
        founders: T('Marcos Albuquerque\nTeresa Vilar', 'Marcos Albuquerque\nTeresa Vilar', 'Marcos Albuquerque\nTeresa Vilar', 'Marcos Albuquerque\nTeresa Vilar', 'Маркус Албукерки\nТереза Вилар', 'ماركوس ألبوكيركي\nتيريزا فيلار'), ballot_number: '13', seats_date: '2026',
        founded: T('15 de maio de 1979', '15 May 1979', '15 de mayo de 1979', '15 mai 1979', '15 мая 1979', '15 مايو 1979'),
        history: [{ kind: 'split', value: T('[[Movimento Trabalhista]]', '[[Labour Movement]]', '[[Movimiento Laborista]]', '[[Mouvement travailliste]]', '[[Трудовое движение]]', '[[الحركة العمالية]]') }],
        headquarters: T('Av. da República, 1200, Porto Celeste', '1200 Republic Ave., Porto Celeste', 'Av. de la República 1200, Porto Celeste', '1200 av. de la République, Porto Celeste', 'пр. Республики, 1200, Порту-Селести', '1200 شارع الجمهورية، بورتو سيليستي'),
        newspaper: "''A Aurora''", wings: [{ kind: 'youth', value: T('[[Juventude da Aurora]]', '[[Dawn Youth]]', '[[Juventud de la Aurora]]', '[[Jeunesse de l\'Aurore]]', '[[Молодёжь Зари]]', '[[شباب الفجر]]') }],
        membership: '412,000', membership_year: '2025',
        ideology: T('[[Social-democracia]]\n[[Progressismo]]\n[[Pró-europeísmo|Integração regional]]', '[[Social democracy]]\n[[Progressivism]]\n[[Regionalism|Regional integration]]', '[[Socialdemocracia]]\n[[Progresismo]]\n[[Integración regional]]', '[[Social-démocratie]]\n[[Progressisme]]\n[[Intégration régionale]]', '[[Социал-демократия]]\n[[Прогрессивизм]]\n[[Региональная интеграция]]', '[[ديمقراطية اجتماعية]]\n[[تقدمية]]\n[[تكامل إقليمي]]'),
        position: T('[[Centro-esquerda]]', '[[Centre-left]]', '[[Centroizquierda]]', '[[Centre gauche]]', '[[Левоцентризм|Левый центр]]', '[[يسار الوسط]]'), spectrum: true, spectrum_pos: -4, compass: true, compass_x: -4, compass_y: -2,
        affiliations: [{ kind: 'international', value: T('[[Aliança Progressista]]', '[[Progressive Alliance]]', '[[Alianza Progresista]]', '[[Alliance progressiste]]', '[[Прогрессивный альянс]]', '[[التحالف التقدمي]]') }],
        colors: [{ color: '#d62728', name: T('Vermelho', 'Red', 'Rojo', 'Rouge', 'Красный', 'أحمر'), official: true }, { color: '#f2b01e', name: T('Dourado', 'Gold', 'Dorado', 'Or', 'Золотой', 'ذهبي'), official: true }],
        slogan: T('Um novo dia para todos', 'A new day for everyone', 'Un nuevo día para todos', 'Un nouveau jour pour tous', 'Новый день для всех', 'يوم جديد للجميع'),
        seats: [{ chamber: T('Câmara dos Deputados', 'Chamber of Deputies', 'Cámara de Diputados', 'Chambre des députés', 'Палата депутатов', 'مجلس النواب'), seats: '128', total: '300' }, { chamber: T('Senado', 'Senate', 'Senado', 'Sénat', 'Сенат', 'مجلس الشيوخ'), seats: '31', total: '81' }],
        results_cols: T('Eleição|Votos|%|Cadeiras|+/–', 'Election|Votes|%|Seats|+/–', 'Elección|Votos|%|Escaños|+/–', 'Élection|Voix|%|Sièges|+/–', 'Выборы|Голоса|%|Места|+/–', 'الانتخابات|الأصوات|%|المقاعد|+/–'),
        results: '2018|4,210,330|33.1|104|{{increase}} 12\n2022|4,402,118|34.0|104|{{steady}}\n2026|5,120,330|42.5|128|{{increase}} 24',
        website: 'pad.example.org'
      })
    }]
  };
})();
