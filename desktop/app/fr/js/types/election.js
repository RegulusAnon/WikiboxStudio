/* Tipo: Eleição — candidatos, parlamentar (tabela de partidos) e referendo */
(function () {
  'use strict';
  const W = window.WBS; const { F, T, t, blank, esc, markup } = W; const L = W.lbl;
  const isC = (d) => d.layout === 'candidates', isP = (d) => d.layout === 'parties', isR = (d) => d.layout === 'referendum';
  const n = (v) => W.num(v);
  const fmtN = (v) => { const x = n(v); return isFinite(x) ? W.fmt(x) : (v || ''); };
  const PH = () => W.svgURI('<svg xmlns="http://www.w3.org/2000/svg" width="150" height="200" viewBox="0 0 150 200"><rect width="150" height="200" fill="#eaecf0"/><circle cx="75" cy="75" r="34" fill="#a2a9b1"/><path d="M15 200c0-48 27-78 60-78s60 30 60 78z" fill="#a2a9b1"/></svg>');

  /** percentuais automáticos */
  function pcts(list, vk, pk) {
    const tot = list.reduce((a, c) => a + (n(c[vk]) > 0 ? n(c[vk]) : 0), 0);
    return list.map((c) => {
      if (!blank(c[pk])) return String(c[pk]).replace(/%$/, '') + '%';
      const v = n(c[vk]);
      return tot > 0 && isFinite(v) ? W.pct((v / tot) * 100) : '';
    });
  }
  const change = (now, before) => {
    const a = n(now), b = n(before);
    if (!isFinite(a) || !isFinite(b)) return '';
    const dlt = a - b;
    return dlt > 0 ? `{{increase}} ${W.fmt(dlt)}` : dlt < 0 ? `{{decrease}} ${W.fmt(-dlt)}` : '{{steady}}';
  };

  function candGrid(d) {
    const cs = (d.candidates || []).filter((c) => !blank(c.name));
    if (!cs.length) return { html: '', md: '' };
    const per = Math.max(1, +d.per_row || 3);
    const p1 = pcts(cs, 'votes', 'pct'), p2 = pcts(cs, 'votes2', 'pct2');
    const two = d.rounds === '2';
    const nl = d.name_label ? (d.name_label === 'custom' ? d.name_label_text : L('nl_' + d.name_label)) : L('nominee');
    const sw = (c) => { const v = W.num(String(c.swing || '').replace(/pp|p\.p\.|%/gi, '')); return blank(c.swing) ? '' : isFinite(v) ? `${v > 0 ? '{{increase}} ' : v < 0 ? '{{decrease}} ' : '{{steady}} '}${W.fmt(Math.abs(v))} pp` : c.swing; };
    const rows = [
      ['nominee', (c) => c.name, true, nl],
      ['party', (c) => c.party, d.show_party],
      ['alliance', (c) => c.alliance, d.show_alliance],
      ['leader_since', (c) => c.leader_since, d.show_leader_since],
      ['leaders_seat', (c) => c.leaders_seat, d.show_leaders_seat],
      ['home_state', (c) => c.home_state, d.show_home],
      ['running_mate', (c) => c.running_mate, d.show_rm],
      ['last_election', (c) => c.last_election, d.show_last],
      ['seats_before', (c) => fmtN(c.seats_before), d.show_seats_before],
      ['seats_needed', (c) => c.seats_needed, d.show_seats_needed],
      ['delegates', (c) => c.delegates, d.show_delegates],
      ['electoral_votes', (c) => c.electoral_votes, d.show_ev],
      ['states_carried', (c) => c.states_carried, d.show_states],
      ['seats', (c) => fmtN(c.seats), d.show_seats],
      ['seat_change', (c) => change(c.seats, c.seats_before), d.show_seats],
      [two ? 'votes_r1' : 'popular_vote', (c) => fmtN(c.votes), d.show_votes],
      [two ? 'pct_r1' : 'percentage', (c, i) => p1[i], d.show_pct],
      ['swing', sw, d.show_swing],
      ['votes_r2', (c) => fmtN(c.votes2), two && d.show_votes],
      ['pct_r2', (c, i) => p2[i], two && d.show_pct]
    ].filter((r) => r[2]);
    let html = '';
    for (let s = 0; s < cs.length; s += per) {
      const grp = cs.slice(s, s + per); const idx = grp.map((c, j) => s + j);
      const tr = (cells) => cells.join('');
      html += '<table class="wbx-cand"><tbody>';
      if (d.show_images !== false) html += `<tr><th></th>${tr(grp.map((c, j) => `<td data-f="candidates.${idx[j]}.image"><img src="${esc(W.imgURL(c.image && c.image.src) || PH())}" alt=""></td>`))}</tr>`;
      html += `<tr class="cbar"><th></th>${tr(grp.map((c) => `<td style="background:${W.safeColor(c.color) || '#a2a9b1'}"></td>`))}</tr>`;
      rows.forEach(([k, fn, , lab]) => {
        const vals = grp.map((c, j) => fn(c, idx[j]));
        if (k !== 'nominee' && vals.every((v) => blank(v))) return;
        html += `<tr><th>${esc(lab || L(k))}</th>${tr(grp.map((c, j) => `<td class="${c.elected ? 'win' : ''}" data-f="candidates.${idx[j]}">${markup(vals[j] || '')}</td>`))}</tr>`;
      });
      html += '</tbody></table>';
    }
    const md = [`| | ${cs.map((c) => W.mdCell(c.name) + (c.elected ? ' ✔' : '')).join(' | ')} |`, `|---|${cs.map(() => '---').join('|')}|`]
      .concat(rows.slice(1).map(([k, fn, , lab]) => `| **${lab || L(k)}** | ${cs.map((c, i) => W.mdCell(fn(c, i) || '')).join(' | ')} |`)).join('\n');
    return { html, md };
  }

  function partyTable(ch, ci, full) {
    const ps = (ch.parties || []).filter((p) => !blank(p.name));
    if (!ps.length) return { html: '', md: '' };
    const pc = pcts(ps, 'votes', 'pct');
    const has = (k) => ps.some((p) => !blank(p[k]));
    const cols = [['party', (p) => `<span class="wbx-sw" style="background:${W.safeColor(p.color) || '#a2a9b1'}"></span>${markup(p.name)}`, true, 'l']];
    if (has('leader')) cols.push(['leader', (p) => markup(p.leader), true, 'l']);
    if (has('votes') && full) cols.push(['votes', (p) => fmtN(p.votes), true]);
    if (has('votes') || has('pct')) cols.push(['%', (p, i) => pc[i], true]);
    cols.push(['seats_col', (p) => fmtN(p.seats), true]);
    if (has('before')) cols.push(['+/–', (p) => markup(change(p.seats, p.before)), true]);
    const lab = (k) => (k === '%' || k === '+/–' ? k : k === 'seats_col' ? t('f.seats') : L(k));
    let html = `<table class="wbx-mini"><tr>${cols.map((c) => `<th>${esc(lab(c[0]))}</th>`).join('')}</tr>${ps.map((p, i) => `<tr data-f="chambers.${ci}.parties.${(ch.parties || []).indexOf(p)}">${cols.map((c) => `<td class="${c[3] || 'n'}">${c[1](p, i)}</td>`).join('')}</tr>`).join('')}</table>`;
    if (ch.parliament) html = `<div style="margin:4px 0">${W.parliament(ps.map((p) => ({ seats: p.seats, color: p.color })), 230)}</div>` + html;
    const md = `| ${cols.map((c) => lab(c[0])).join(' | ')} |\n|${cols.map(() => '---').join('|')}|\n` + ps.map((p, i) => `| ${cols.map((c) => W.mdCell(W.plainHTML(c[1](p, i)))).join(' | ')} |`).join('\n');
    return { html, md };
  }
  W.plainHTML = (h) => String(h || '').replace(/<span class="wb-up">▲<\/span>/g, '▲').replace(/<span class="wb-down">▼<\/span>/g, '▼').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

  function refTable(d) {
    const os = (d.options || []).filter((o) => !blank(o.label));
    if (!os.length) return { html: '', md: '' };
    const pc = pcts(os, 'votes', 'pct');
    let html = `<table class="wbx-mini"><tr><th>${esc(L('choice'))}</th><th>${esc(L('votes'))}</th><th>%</th></tr>${os.map((o, i) => `<tr data-f="options.${i}"><td class="l">${o.winner ? '<span class="wb-up">✔</span> ' : d.show_icons !== false ? '<span class="wb-down">✘</span> ' : ''}${o.winner ? '<b>' + markup(o.label) + '</b>' : markup(o.label)}</td><td>${fmtN(o.votes)}</td><td>${pc[i]}</td></tr>`).join('')}</table>`;
    if (d.show_bar) {
      const th = isFinite(n(d.threshold)) ? n(d.threshold) : 50;
      html += `<div class="wbx-bar">${os.map((o, i) => `<span title="${esc(W.plain(o.label))}" style="width:${parseFloat(String(pc[i]).replace(/[^\d.,-]/g, '').replace(',', '.')) || 0}%;background:${W.safeColor(o.color) || W.PALETTE[i]}"></span>`).join('')}<i style="inset-inline-start:${th}%"></i></div>`;
    }
    const md = `| ${L('choice')} | ${L('votes')} | % |\n|---|---|---|\n` + os.map((o, i) => `| ${o.winner ? '✔ **' + W.mdCell(o.label) + '**' : W.mdCell(o.label)} | ${fmtN(o.votes)} | ${pc[i]} |`).join('\n');
    return { html, md };
  }

  const candFields = [
    F.text('name', { w: 'half' }), F.text('party', { w: 'half' }), F.color('color'), F.chk('elected'), F.img('image'),
    F.text('running_mate', { w: 'half' }), F.text('alliance', { w: 'half' }), F.text('home_state', { w: 'half' }),
    F.text('delegates', { w: 'half' }), F.text('electoral_votes', { w: 'half' }), F.text('states_carried', { w: 'half' }),
    F.text('leader_since', { w: 'half' }), F.text('leaders_seat', { w: 'half' }), F.text('last_election', { w: 'half', ph: 'ph.last_election' }), F.text('seats_needed', { w: 'half' }),
    F.num('seats'), F.num('seats_before'), F.num('votes'), F.text('pct', { w: 'half', ph: 'ph.auto' }), F.text('swing', { w: 'half', ph: 'ph.swing' }),
    F.num('votes2', { show: (d) => d.rounds === '2' }), F.text('pct2', { w: 'half', ph: 'ph.auto', show: (d) => d.rounds === '2' })
  ];
  const partyFields = [F.text('name', { w: 'half' }), F.color('color'), F.text('leader', { w: 'half' }), F.num('votes'), F.text('pct', { w: 'half', ph: 'ph.auto' }), F.num('seats'), F.num('before')];

  W.types.election = {
    icon: '🗳️',
    sections: [
      {
        id: 'e_general', fields: [
          F.sel('layout', ['candidates', 'parties', 'referendum'], { w: '' }),
          F.text('name'), F.text('country', { w: 'half' }), F.text('etype', { w: 'half' }), F.img('flag_img'),
          F.sel('rounds', [['1', 'o.r1'], ['2', 'o.r2']], { show: isC }), F.text('date', { w: 'half' }), F.text('date2', { w: 'half', show: (d) => isC(d) && d.rounds === '2' }),
          F.text('previous', { w: 'half' }), F.text('next', { w: 'half' }), F.chk('ongoing'), F.text('opinion_polls', { w: 'half' }),
          F.text('seats_for_election', { w: 'half', show: isC }), F.text('majority_seats', { w: 'half', show: isC }),
          F.num('registered'), F.text('turnout', { w: 'half', ph: 'ph.auto' }), F.text('turnout2', { w: 'half', ph: 'ph.auto', show: (d) => isC(d) && d.rounds === '2' }), F.text('turnout_change', { w: 'half' })
        ]
      },
      {
        id: 'e_cands', show: isC, fields: [
          F.sel('per_row', [['2', '2'], ['3', '3'], ['4', '4']], { def: '3' }), F.chk('show_images', { def: true }),
          F.sel('name_label', ['', 'leader', 'candidate', 'custom']), F.text('name_label_text', { w: 'half', show: (d) => d.name_label === 'custom' }),
          F.chk('show_party', { def: true }), F.chk('show_alliance'), F.chk('show_leader_since'), F.chk('show_leaders_seat'), F.chk('show_home'), F.chk('show_rm'), F.chk('show_last'), F.chk('show_seats_before'), F.chk('show_seats_needed'),
          F.chk('show_delegates'), F.chk('show_ev'), F.chk('show_states'), F.chk('show_seats'), F.chk('show_votes', { def: true }), F.chk('show_pct', { def: true }), F.chk('show_swing'),
          F.list('candidates', candFields, { sum: (it) => it.name, color: 'color' })
        ]
      },
      {
        id: 'e_chambers', show: isP, fields: [
          F.list('chambers', [F.text('name', { w: 'half' }), F.num('seats'), F.text('majority', { w: 'half', ph: 'ph.auto' }), F.text('turnout', { w: 'half' }), F.chk('parliament', { def: true }), F.list('parties', partyFields, { sum: (it) => it.name, color: 'color' })], { sum: (it) => it.name })
        ]
      },
      {
        id: 'e_ref', show: isR, fields: [
          F.area('question'), F.list('options', [F.text('label', { w: 'half' }), F.color('color'), F.num('votes'), F.text('pct', { w: 'half', ph: 'ph.auto' }), F.chk('winner')], { sum: (it) => it.label, color: 'color' }),
          F.num('threshold', { ph: '50' }), F.chk('show_bar', { def: true }), F.chk('show_icons', { def: true })
        ]
      },
      { id: 'e_totals', show: (d) => !isP(d), fields: [F.num('valid', { ph: 'ph.auto' }), F.num('blank_votes'), F.num('null_votes'), F.num('total_votes', { ph: 'ph.auto' }), F.text('results_source')] },
      { id: 'e_ba', show: (d) => !isR(d), fields: [F.chk('ba_on', { w: '' }), F.text('office', { show: (d) => d.ba_on }), F.text('before_name', { w: 'half', show: (d) => d.ba_on }), F.text('before_party', { w: 'half', show: (d) => d.ba_on }), F.color('before_color', { show: (d) => d.ba_on }), F.text('posttitle', { w: 'half', show: (d) => d.ba_on, ph: 'ph.posttitle' }), F.text('after_name', { w: 'half', show: (d) => d.ba_on }), F.text('after_party', { w: 'half', show: (d) => d.ba_on }), F.color('after_color', { show: (d) => d.ba_on })] },
      { id: 'e_maps', fields: [F.list('maps', [F.img('image')], { sum: (it) => it.image && it.image.cap })] }
    ],
    defaults: {},
    titleOf: (d) => d.name,
    /** como no emulador original: a caixa alarga com os candidatos por linha */
    autoWidth(d) {
      const n = Math.min(Math.max(1, +d.per_row || 3), (d.candidates || []).filter((c) => !blank(c.name)).length);
      return n <= 1 ? '22em' : (9 + n * 8.8).toFixed(1) + 'em';
    },
    build(b, d) {
      b.title(d.name, 'name');
      if (d.ongoing) b.above(`''${L('ongoing')}''`, 'ongoing');
      const flag = d.flag_img && d.flag_img.src ? `<img src="${esc(W.imgURL(d.flag_img.src))}" alt="" style="height:16px;border:1px solid #c8ccd1;vertical-align:-3px"> ` : '';
      const dates = [d.date, isC(d) && d.rounds === '2' ? d.date2 : ''].filter((x) => !blank(x)).map((x) => markup(x)).join('<br>');
      if (!blank(d.previous) || !blank(d.next) || dates || !blank(d.country) || !blank(d.etype)) {
        b.raw(`<div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span>${blank(d.previous) ? '' : (W.rtl ? '→ ' : '← ') + markup(d.previous)}</span><span style="text-align:center">${flag}${[d.country, d.etype].filter((x) => !blank(x)).map((x) => markup(x)).join(' · ')}${dates ? '<br>' + dates : ''}</span><span>${blank(d.next) ? '' : markup(d.next) + (W.rtl ? ' ←' : ' →')}</span></div>`,
          [d.previous && '← ' + W.markupMD(d.previous), [d.country, d.etype, d.date, d.rounds === '2' && isC(d) ? d.date2 : ''].filter((x) => !blank(x)).map(W.markupMD).join(' · '), d.next && W.markupMD(d.next) + ' →'].filter(Boolean).join(' | '), 'date');
      }
      const reg = n(d.registered);
      const sumVotes = (k) => { const a = (isR(d) ? d.options : d.candidates) || []; return a.reduce((s, c) => s + (n(c[k]) > 0 ? n(c[k]) : 0), 0); };
      const valid = isFinite(n(d.valid)) ? n(d.valid) : sumVotes('votes');
      const total = isFinite(n(d.total_votes)) ? n(d.total_votes) : valid + (n(d.blank_votes) || 0) + (n(d.null_votes) || 0);
      if (isC(d) && !blank(d.seats_for_election)) b.full(`${d.seats_for_election}${blank(d.majority_seats) ? '' : '<br>' + t('el.majority', { n: d.majority_seats })}`, 'seats_for_election');
      b.row(L('opinion_polls'), d.opinion_polls, 'opinion_polls');
      b.row(L('registered'), isFinite(reg) ? W.fmt(reg) : d.registered, 'registered');
      if (!isP(d)) {
        let to = !blank(d.turnout) ? (isFinite(n(String(d.turnout).replace(/%$/, ''))) ? W.pct(n(String(d.turnout).replace(/%$/, ''))) : d.turnout) : reg > 0 && total > 0 ? W.pct((total / reg) * 100) : '';
        if (to && !blank(d.turnout_change)) { const c = n(d.turnout_change); to += ` (${c > 0 ? '{{increase}} ' : c < 0 ? '{{decrease}} ' : ''}${isFinite(c) ? W.fmt(Math.abs(c)) + ' pp' : d.turnout_change})`; }
        if (isC(d) && d.rounds === '2') {
          const v2 = sumVotes('votes2');
          b.row(L('turnout'), [to && `${to} (${t('el.round', { n: 1 })})`, !blank(d.turnout2) ? `${String(d.turnout2).replace(/%$/, '')}% (${t('el.round', { n: 2 })})` : reg > 0 && v2 > 0 ? `${W.pct((v2 / reg) * 100)} (${t('el.round', { n: 2 })})` : ''].filter(Boolean).join('\n'), 'turnout');
        } else b.row(L('turnout'), to, 'turnout');
      }
      if (isC(d)) { const g = candGrid(d); b.raw(g.html, g.md, 'candidates'); }
      if (isP(d)) {
        (d.chambers || []).forEach((ch, i) => {
          const f = `chambers.${i}`;
          if (!blank(ch.name)) b.hdr(ch.name, f);
          const s = n(ch.seats);
          if (isFinite(s)) {
            const maj = !blank(ch.majority) ? ch.majority : W.fmt(Math.floor(s / 2) + 1);
            b.full(`${t('el.all_seats', { n: W.fmt(s), name: ch.name || '' }).trim()}<br>${t('el.majority', { n: maj })}`, f);
          }
          b.row(L('turnout'), blank(ch.turnout) ? '' : isFinite(n(String(ch.turnout).replace(/%$/, ''))) ? W.pct(n(String(ch.turnout).replace(/%$/, ''))) : ch.turnout, f);
          const tb = partyTable(ch, i); b.raw(tb.html, tb.md, f);
        });
      }
      if (isR(d)) {
        if (!blank(d.question)) b.full(`''${d.question}''`, 'question');
        const r = refTable(d); b.raw(r.html, r.md, 'options');
      }
      if (!isP(d)) {
        b.group(L('results'), 'valid', () => {
          if (valid > 0 && (!blank(d.blank_votes) || !blank(d.null_votes) || !blank(d.valid))) b.sub(L('valid'), W.fmt(valid) + (total > 0 ? ` (${W.pct((valid / total) * 100)})` : ''), 'valid');
          if (!blank(d.blank_votes)) b.sub(L('blank_votes'), fmtN(d.blank_votes) + (total > 0 ? ` (${W.pct((n(d.blank_votes) / total) * 100)})` : ''), 'blank_votes');
          if (!blank(d.null_votes)) b.sub(L('null_votes'), fmtN(d.null_votes) + (total > 0 ? ` (${W.pct((n(d.null_votes) / total) * 100)})` : ''), 'null_votes');
          if (!blank(d.blank_votes) || !blank(d.null_votes) || !blank(d.total_votes)) b.sub(L('total_votes'), W.fmt(total), 'total_votes');
        });
      }
      (d.maps || []).forEach((m, i) => b.img(m.image, `maps.${i}`));
      if (d.ba_on && !isR(d)) {
        const cell = (nm, pt, c) => `<td style="border-top:5px solid ${W.safeColor(c) || '#a2a9b1'};width:50%">${markup(nm)}${blank(pt) ? '' : '<br>' + markup(pt)}</td>`;
        b.raw(`<table class="wbx-mini"><tr><th>${esc(t('el.before', { o: d.office || '' }))}</th><th>${esc(blank(d.posttitle) ? t('el.after', { o: d.office || '' }) : d.posttitle)}</th></tr><tr>${cell(d.before_name, d.before_party, d.before_color)}${cell(d.after_name, d.after_party, d.after_color)}</tr></table>`,
          `| ${t('el.before', { o: d.office || '' })} | ${t('el.after', { o: d.office || '' })} |\n|---|---|\n| ${W.mdCell(d.before_name)} (${W.mdCell(d.before_party)}) | ${W.mdCell(d.after_name)} (${W.mdCell(d.after_party)}) |`, 'ba_on');
      }
    },
    article(d) {
      const out = [];
      if (isC(d)) {
        const cs = (d.candidates || []).filter((c) => !blank(c.name));
        if (cs.length) {
          const p1 = pcts(cs, 'votes', 'pct'), two = d.rounds === '2', p2 = pcts(cs, 'votes2', 'pct2');
          const reg = n(d.registered), v1 = cs.reduce((a, c) => a + (n(c.votes) > 0 ? n(c.votes) : 0), 0);
          const valid = isFinite(n(d.valid)) ? n(d.valid) : v1;
          const tot = isFinite(n(d.total_votes)) ? n(d.total_votes) : valid + (n(d.blank_votes) || 0) + (n(d.null_votes) || 0);
          const pc = (x) => (tot > 0 && isFinite(x) ? W.pct((x / tot) * 100) : '');
          const hasSeats = cs.some((c) => !blank(c.seats));
          const cols = 4 + (two ? 2 : 0) + (hasSeats ? 1 : 0);
          const sumRow = (lbl, v, p) => `<tr class="tot"><td colspan="2">${esc(lbl)}</td><td class="n">${isFinite(v) ? W.fmt(v) : ''}</td><td class="n">${p || ''}</td>${'<td></td>'.repeat(cols - 4)}</tr>`;
          out.push({ title: t('art.results'), html: `<table class="wp-table"><tr><th>${esc(L('nominee'))}</th><th>${esc(L('party'))}</th><th>${esc(two ? L('votes_r1') : L('votes'))}</th><th>%</th>${two ? `<th>${esc(L('votes_r2'))}</th><th>%</th>` : ''}${hasSeats ? `<th>${esc(t('f.seats'))}</th>` : ''}</tr>${cs.map((c, i) => `<tr><td><span class="wbx-sw" style="background:${W.safeColor(c.color) || '#a2a9b1'}"></span>${markup(c.name)}${c.elected ? ' ✔' : ''}</td><td>${markup(c.party)}</td><td class="n">${fmtN(c.votes)}</td><td class="n">${p1[i]}</td>${two ? `<td class="n">${fmtN(c.votes2)}</td><td class="n">${p2[i]}</td>` : ''}${hasSeats ? `<td class="n">${fmtN(c.seats)}</td>` : ''}</tr>`).join('')}
            ${sumRow(L('valid'), valid, pc(valid))}${!blank(d.blank_votes) ? sumRow(L('blank_votes'), n(d.blank_votes), pc(n(d.blank_votes))) : ''}${!blank(d.null_votes) ? sumRow(L('null_votes'), n(d.null_votes), pc(n(d.null_votes))) : ''}${sumRow(L('total_votes'), tot, tot > 0 ? '100%' : '')}${reg > 0 ? sumRow(L('registered') + ' / ' + L('turnout'), reg, tot > 0 ? W.pct((tot / reg) * 100) : '') : ''}
            ${blank(d.results_source) ? '' : `<tr><td colspan="${cols}" style="font-size:90%">${esc(t('f.results_source'))}: ${markup(d.results_source)}</td></tr>`}</table>` });
        }
      }
      if (isP(d)) (d.chambers || []).forEach((ch, i) => { const tb = partyTable(ch, i, true); if (tb.html) out.push({ title: t('art.results') + (blank(ch.name) ? '' : ' — ' + W.plain(ch.name)), html: tb.html.replace('wbx-mini', 'wp-table') }); });
      if (isR(d)) { const r = refTable(d); if (r.html) out.push({ title: t('art.results'), html: r.html.replace('wbx-mini', 'wp-table') }); }
      return out;
    },
    wiki(d) {
      if (isR(d)) {
        const os = (d.options || []).filter((o) => !blank(o.label));
        const yes = os[0] || {}, no = os[1] || {};
        return W.wikiTpl('Infobox referendum', [['name', d.name], ['country', d.country], ['date', d.date], ['question', d.question], ['yes', yes.votes], ['no', no.votes], ['valid', d.valid], ['invalid', d.null_votes], ['total', d.total_votes], ['electorate', d.registered], ['map', W.wikiImg((d.maps[0] || {}).image)], ['map_caption', ((d.maps[0] || {}).image || {}).cap]]);
      }
      const p = [['election_name', d.name], ['country', d.country], ['opinion_polls', d.opinion_polls], ['seats_for_election', d.seats_for_election], ['majority_seats', d.majority_seats], ['type', d.etype], ['ongoing', d.ongoing ? 'yes' : 'no'], ['previous_election', d.previous], ['next_election', d.next], ['election_date', d.date], ['registered', d.registered], ['turnout', d.turnout]];
      if (isP(d)) {
        const ch = (d.chambers || [])[0] || { parties: [] };
        p.push(['seats_for_election', blank(ch.seats) ? '' : `All ${ch.seats} seats in the ${W.plain(ch.name)}`], ['majority_seats', ch.majority || (isFinite(n(ch.seats)) ? Math.floor(n(ch.seats) / 2) + 1 : '')]);
        (ch.parties || []).forEach((pt, i) => { const k = i + 1; p.push([`party${k}`, pt.name], [`leader${k}`, pt.leader], [`colour${k}`, (pt.color || '').replace('#', '')], [`popular_vote${k}`, pt.votes], [`percentage${k}`, pt.pct], [`seats${k}`, pt.seats], [`last_election${k}`, pt.before]); });
        return W.wikiTpl('Infobox legislative election', p);
      }
      (d.candidates || []).filter((c) => !blank(c.name)).slice(0, 9).forEach((c, i) => {
        const k = i + 1;
        p.push([`image${k}`, W.wikiImg(c.image)], [`nominee${k}`, c.name], [`party${k}`, c.party], [`colour${k}`, (c.color || '').replace('#', '')], [`running_mate${k}`, c.running_mate], [`alliance${k}`, c.alliance], [`home_state${k}`, c.home_state], [`delegate_count${k}`, c.delegates], [`electoral_vote${k}`, c.electoral_votes], [`states_carried${k}`, c.states_carried], [`seats${k}`, c.seats], [`last_election${k}`, c.seats_before], [`popular_vote${k}`, c.votes], [`percentage${k}`, c.pct], [`leader_since${k}`, c.leader_since], [`leaders_seat${k}`, c.leaders_seat], [`seats_needed${k}`, c.seats_needed], [`swing${k}`, c.swing]);
        if (d.rounds === '2') p.push([`1data${k}`, c.votes2], [`2data${k}`, c.pct2]);
      });
      if (d.ba_on) p.push(['title', d.office], ['before_election', d.before_name], ['before_party', d.before_party], ['after_election', d.after_name], ['after_party', d.after_party], ['posttitle', d.posttitle]);
      const m = (d.maps || [])[0]; if (m) p.push(['map_image', W.wikiImg(m.image)], ['map_caption', m.image.cap]);
      return W.wikiTpl('Infobox election', p);
    },
    examples: [
      {
        id: 'pres', data: () => ({
          layout: 'candidates', name: T('Eleição presidencial de Aurélia de 2026', '2026 Aurelian presidential election', 'Elección presidencial de Aurelia de 2026', 'Élection présidentielle aurélienne de 2026', 'Президентские выборы в Аурелии (2026)', 'الانتخابات الرئاسية الأوريلية 2026'),
          country: T('Aurélia', 'Aurelia', 'Aurelia', 'Aurélie', 'Аурелия', 'أوريليا'), rounds: '2', date: T('4 de outubro de 2026', '4 October 2026', '4 de octubre de 2026', '4 octobre 2026', '4 октября 2026', '4 أكتوبر 2026'), date2: T('25 de outubro de 2026', '25 October 2026', '25 de octubre de 2026', '25 octobre 2026', '25 октября 2026', '25 أكتوبر 2026'),
          previous: '[[2022]]', next: '[[2030]]', registered: '21480000', per_row: '2', show_rm: true, show_party: true, show_votes: true, show_pct: true,
          flag_img: { src: W.stripesFlag(['#0b4ea2', '#ffffff', '#0b4ea2'], 'h', `<path d="${W.starPath(300, 200, 62)}" fill="#f2b01e"/>`) },
          candidates: [
            { name: '[[Marcos Albuquerque]]', party: '[[Partido da Aurora Democrática|PAD]]', color: '#d62728', running_mate: 'Lúcia Fontes', votes: '7812440', votes2: '9204118', elected: true, image: { src: W.avatar('#d62728', 'MA') } },
            { name: '[[Beatriz Calado]]', party: '[[União Liberal Conservadora|ULC]]', color: '#1f4e9c', running_mate: 'Otávio Prado', votes: '6920115', votes2: '8611370', image: { src: W.avatar('#1f4e9c', 'BC') } },
            { name: '[[Rui Fagundes]]', party: '[[Aliança Verde Federal|AVF]]', color: '#2ca02c', running_mate: 'Ana Rocha', votes: '2311005', image: { src: W.avatar('#2ca02c', 'RF') } }
          ],
          blank_votes: '402115', null_votes: '518330',
          ba_on: true, office: T('Presidente', 'President', 'Presidente', 'Président', 'Президент', 'الرئيس'), before_name: 'Helena Prates', before_party: 'ULC', before_color: '#1f4e9c', after_name: 'Marcos Albuquerque', after_party: 'PAD', after_color: '#d62728'
        })
      },
      {
        id: 'leg', data: () => ({
          layout: 'parties', name: T('Eleições legislativas de Aurélia de 2026', '2026 Aurelian legislative election', 'Elecciones legislativas de Aurelia de 2026', 'Élections législatives auréliennes de 2026', 'Парламентские выборы в Аурелии (2026)', 'الانتخابات التشريعية الأوريلية 2026'),
          date: T('4 de outubro de 2026', '4 October 2026', '4 de octubre de 2026', '4 octobre 2026', '4 октября 2026', '4 أكتوبر 2026'), previous: '[[2022]]', next: '[[2030]]', registered: '21480000',
          chambers: [{
            name: T('Câmara dos Deputados', 'Chamber of Deputies', 'Cámara de Diputados', 'Chambre des députés', 'Палата депутатов', 'مجلس النواب'), seats: '300', turnout: '78.4', parliament: true, parties: [
              { name: 'PAD', color: '#d62728', leader: 'Marcos Albuquerque', votes: '5120330', seats: '128', before: '104' },
              { name: 'ULC', color: '#1f4e9c', leader: 'Beatriz Calado', votes: '4410220', seats: '109', before: '131' },
              { name: 'AVF', color: '#2ca02c', leader: 'Rui Fagundes', votes: '1710045', seats: '41', before: '38' },
              { name: T('Outros', 'Others', 'Otros', 'Autres', 'Другие', 'آخرون'), color: '#999999', votes: '880120', seats: '22', before: '27' }
            ]
          }]
        })
      },
      {
        id: 'ref', data: () => ({
          layout: 'referendum', name: T('Referendo constitucional de Aurélia de 2025', '2025 Aurelian constitutional referendum', 'Referéndum constitucional de Aurelia de 2025', 'Référendum constitutionnel aurélien de 2025', 'Конституционный референдум в Аурелии (2025)', 'الاستفتاء الدستوري الأوريلي 2025'),
          date: T('12 de março de 2025', '12 March 2025', '12 de marzo de 2025', '12 mars 2025', '12 марта 2025', '12 مارس 2025'), registered: '21000000',
          question: T('Você aprova a emenda que cria o Senado federal eleito?', 'Do you approve the amendment creating an elected federal Senate?', '¿Aprueba la enmienda que crea un Senado federal electo?', 'Approuvez-vous l\'amendement créant un Sénat fédéral élu ?', 'Одобряете ли вы поправку о создании выборного федерального Сената?', 'هل توافق على التعديل الذي ينشئ مجلس شيوخ اتحادي منتخب؟'),
          options: [{ label: T('Sim', 'Yes', 'Sí', 'Oui', 'Да', 'نعم'), color: '#2ca02c', votes: '8320114', winner: true }, { label: T('Não', 'No', 'No', 'Non', 'Нет', 'لا'), color: '#d62728', votes: '6110092' }],
          null_votes: '210440', show_bar: true
        })
      }
      ,{
        id: 'grid', data: () => ({
          layout: 'candidates', name_label: 'leader', name: T('Eleição geral de Valmora de 2024', '2024 Valmoran general election', 'Elecciones generales de Valmora de 2024', 'Élections générales valmoriennes de 2024', 'Всеобщие выборы в Валморе (2024)', 'الانتخابات العامة في فالمورا 2024'),
          seats_for_election: T('Todas as 450 cadeiras da [[Câmara dos Comuns de Valmora]]', 'All 450 seats in the [[Valmoran House of Commons]]', 'Los 450 escaños de la [[Cámara de los Comunes de Valmora]]', 'Les 450 sièges de la [[Chambre des communes valmorienne]]', 'Все 450 мест в [[Палата общин Валморы|Палате общин]]', 'جميع المقاعد الـ450 في [[مجلس العموم الفالموري]]'), majority_seats: '226',
          date: T('4 de julho de 2024', '4 July 2024', '4 de julio de 2024', '4 juillet 2024', '4 июля 2024', '4 يوليو 2024'), previous: '[[2019]]', next: '[[2029]]', registered: '31200000', turnout: '67.1', turnout_change: '-2.4', per_row: '2',
          show_party: true, show_leader_since: true, show_leaders_seat: true, show_last: true, show_seats_needed: false, show_seats: true, show_votes: true, show_pct: true, show_swing: true,
          candidates: [
            { name: '[[Margaret Holloway]]', party: '[[Partido Trabalhista (Valmora)|Trabalhista]]', color: '#e4003b', leader_since: '2020', leaders_seat: 'Northgate', last_election: '141', seats_before: '141', seats: '262', votes: '9708716', swing: '+1.6', elected: true, image: { src: W.avatar('#e4003b', 'MH') } },
            { name: '[[Edward Pryce]]', party: '[[Partido Conservador (Valmora)|Conservador]]', color: '#0087dc', leader_since: '2022', leaders_seat: 'Ashby Vale', last_election: '245', seats_before: '238', seats: '121', votes: '6828925', swing: '-19.9', image: { src: W.avatar('#0087dc', 'EP') } },
            { name: '[[Fiona Galbraith]]', party: '[[Liberais Democratas (Valmora)|Liberais]]', color: '#faa61a', leader_since: '2019', leaders_seat: 'Kingsmere', last_election: '11', seats_before: '15', seats: '52', votes: '3519163', swing: '+0.7', image: { src: W.avatar('#faa61a', 'FG') } }
          ],
          ba_on: true, office: T('Primeiro-ministro', 'Prime Minister', 'Primer ministro', 'Premier ministre', 'Премьер-министр', 'رئيس الوزراء'), before_name: 'Edward Pryce', before_party: T('Conservador', 'Conservative', 'Conservador', 'Conservateur', 'Консерваторы', 'المحافظون'), before_color: '#0087dc', after_name: 'Margaret Holloway', after_party: T('Trabalhista', 'Labour', 'Laborista', 'Travailliste', 'Лейбористы', 'العمال'), after_color: '#e4003b'
        })
      }
    ]
  };
})();
