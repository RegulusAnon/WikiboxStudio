/* Tipo: Político & Liderança — integra o Wikibox Political & Leadership Emulator (RegulusAnon / Patheon Team, MIT).
   272 cargos, situações do mandato, duração automática, sucessão, blocos livres, histórico eleitoral,
   importação de projetos .json do emulador original e os 20 exemplos de demonstração. */
(function (W, strings) {
  'use strict';
  const { F, T, t, blank } = W;
  const POL = window.WBS_POL;
  const PL = W.polLang(W.lang);
  const dict = POL.L[PL] || POL.L.en;
  const D = (k) => (dict[k] != null ? dict[k] : POL.L.en[k] != null ? POL.L.en[k] : '');
  const put = (k, v) => { if (strings[k] == null) strings[k] = v; };

  const UI = {
    't.political': 'Político & Liderança|Political & Leadership|Político y liderazgo|Politique et dirigeants|Политики и лидеры|السياسة والقيادة',
    'td.political': 'Chefes de Estado, monarcas, ministros, parlamentares, líderes partidários e religiosos — 272 cargos prontos|Heads of state, monarchs, ministers, legislators, party and religious leaders — 272 ready-made offices|Jefes de Estado, monarcas, ministros, legisladores, líderes de partido y religiosos — 272 cargos listos|Chefs d’État, monarques, ministres, parlementaires, dirigeants de parti et religieux — 272 fonctions prêtes|Главы государств, монархи, министры, депутаты, партийные и религиозные лидеры — 272 готовые должности|رؤساء الدول والملوك والوزراء والنواب وقادة الأحزاب والأديان — 272 منصبًا جاهزًا',
    's.pol_main': 'Cabeçalho|Infobox head|Encabezado|En-tête|Заголовок|الترويسة',
    's.pol_offices': 'Mandatos e cargos|Offices and mandates|Cargos y mandatos|Fonctions et mandats|Должности и мандаты|المناصب والولايات',
    's.pol_blocks': 'Seções da caixa|Infobox sections|Secciones de la ficha|Sections de l’infobox|Разделы карточки|أقسام صندوق المعلومات',
    's.pol_elections': 'Histórico eleitoral|Electoral history|Historial electoral|Historique électoral|Электоральная история|السجل الانتخابي',
    'f.polPos': 'Cargo (biblioteca)|Office (library)|Cargo (biblioteca)|Fonction (bibliothèque)|Должность (библиотека)|المنصب (المكتبة)',
    'f.polOffice': 'Título personalizado|Custom title|Título personalizado|Titre personnalisé|Своё название|عنوان مخصص',
    'f.polOrdinal': 'Ordinal (ex.: 42.º)|Ordinal (e.g. 42nd)|Ordinal (p. ej. 42.º)|Ordinal (ex. 42e)|Порядковый номер|الترتيب',
    'f.polNative': 'Título nativo|Native title|Título nativo|Titre natif|Название на языке оригинала|اللقب الأصلي',
    'f.polTrans': 'Tradução|Translation|Traducción|Traduction|Перевод|الترجمة',
    'f.polFlag': 'Bandeira|Flag|Bandera|Drapeau|Флаг|العلم',
    'f.polCrest': 'Brasão / selo|Coat of arms / seal|Escudo / sello|Armoiries / sceau|Герб / печать|الشعار / الختم',
    'f.polStart': 'Início (AAAA-MM-DD ou livre)|Start (YYYY-MM-DD or free text)|Inicio (AAAA-MM-DD o libre)|Début (AAAA-MM-JJ ou libre)|Начало (ГГГГ-ММ-ДД или текст)|البداية (YYYY-MM-DD أو نص)',
    'f.polEnd': 'Fim (vazio = atual)|End (empty = present)|Fin (vacío = actual)|Fin (vide = en cours)|Конец (пусто = по наст. время)|النهاية (فارغ = حتى الآن)',
    'f.polStatus': 'Situação|Status|Estado|Statut|Статус|الحالة',
    'f.polTerm': 'Rótulo do período|Term label|Etiqueta del periodo|Libellé de la période|Подпись срока|تسمية الفترة',
    'f.polRows': 'Linhas|Rows|Filas|Lignes|Строки|الصفوف',
    'f.polRowAuto': 'Data automática|Automatic date|Fecha automática|Date automatique|Автодата|تاريخ تلقائي',
    'f.polFull': 'Largura total|Full width|Ancho completo|Pleine largeur|Во всю ширину|عرض كامل',
    'f.polPred': 'Antecessor|Preceded by|Predecesor|Prédécesseur|Предшественник|سبقه',
    'f.polSucc': 'Sucessor|Succeeded by|Sucesor|Successeur|Преемник|خلفه',
    'f.polBlocks': 'Seções|Sections|Secciones|Sections|Разделы|الأقسام',
    'f.polBTitle': 'Título da seção|Section title|Título de la sección|Titre de la section|Заголовок раздела|عنوان القسم',
    'f.polBImg': 'Imagem da seção|Section image|Imagen de la sección|Image de la section|Изображение раздела|صورة القسم',
    'f.polElTitle': 'Título do bloco|Block title|Título del bloque|Titre du bloc|Заголовок блока|عنوان الكتلة',
    'f.polElections': 'Eleições|Elections|Elecciones|Élections|Выборы|الانتخابات',
    'f.polYear': 'Ano|Year|Año|Année|Год|السنة',
    'f.polSought': 'Cargo disputado|Office sought|Cargo|Fonction briguée|Должность|المنصب المنشود',
    'f.polResult': 'Resultado|Result|Resultado|Résultat|Результат|النتيجة',
    'f.polResText': 'Resultado (texto)|Result (text)|Resultado (texto)|Résultat (texte)|Результат (текст)|النتيجة (نص)',
    'f.polPct': 'Votos (%)|Share (%)|Votos (%)|Voix (%)|Доля (%)|النسبة (%)',
    'f.polLabel': 'Rótulo|Label|Etiqueta|Libellé|Подпись|التسمية',
    'f.polValue': 'Valor|Value|Valor|Valeur|Значение|القيمة',
    'gen.pol_now': "'''{name}'''{life} é um político que exerce o cargo de {office} desde {start}.|'''{name}'''{life} is a politician who has served as {office} since {start}.|'''{name}'''{life} es un político que ejerce como {office} desde {start}.|'''{name}'''{life} est une personnalité politique, {office} depuis {start}.|'''{name}'''{life} — политический деятель, занимающий должность «{office}» с {start}.|'''{name}'''{life} سياسي يشغل منصب {office} منذ {start}.",
    'gen.pol_past': "'''{name}'''{life} é um político que foi {office} de {start} a {end}.|'''{name}'''{life} is a politician who served as {office} from {start} to {end}.|'''{name}'''{life} es un político que fue {office} de {start} a {end}.|'''{name}'''{life} est une personnalité politique, {office} de {start} à {end}.|'''{name}'''{life} — политический деятель, занимавший должность «{office}» с {start} по {end}.|'''{name}'''{life} سياسي شغل منصب {office} من {start} إلى {end}.",
    'gen.pol_plain': "'''{name}'''{life} é uma figura política.|'''{name}'''{life} is a political figure.|'''{name}'''{life} es una figura política.|'''{name}'''{life} est une personnalité politique.|'''{name}'''{life} — политический деятель.|'''{name}'''{life} شخصية سياسية.",
    'o.pauto_birth': 'Nascimento (calcula idade)|Birth (computes age)|Nacimiento (calcula edad)|Naissance (calcule l’âge)|Рождение (возраст)|الولادة (يحسب العمر)',
    'o.pauto_death': 'Morte (idade ao morrer)|Death (age at death)|Muerte (edad al morir)|Décès (âge au décès)|Смерть (возраст)|الوفاة (العمر عند الوفاة)',
    'o.pauto_date': 'Formatar datas ISO|Format ISO dates|Formatear fechas ISO|Formater les dates ISO|Форматировать даты ISO|تنسيق تواريخ ISO',
    'h.pol_hint': 'Escolha um dos 272 cargos da biblioteca (o título é traduzido automaticamente) ou escreva um título próprio. Datas no formato AAAA-MM-DD são formatadas e a duração é calculada; deixe o fim vazio para mandato em curso. Para importar um projeto .json do Wikibox Political & Leadership Emulator, use Importar no topo.|Pick one of the 272 library offices (the title is translated automatically) or type your own title. Dates in YYYY-MM-DD form are formatted and the duration is computed; leave the end empty for an ongoing term. To import a .json project from the Wikibox Political & Leadership Emulator, use Import at the top.|Elige uno de los 272 cargos de la biblioteca (el título se traduce solo) o escribe un título propio. Las fechas AAAA-MM-DD se formatean y se calcula la duración; deja el fin vacío si el mandato sigue. Para importar un proyecto .json del Wikibox Political & Leadership Emulator, usa Importar arriba.|Choisissez une des 272 fonctions de la bibliothèque (titre traduit automatiquement) ou saisissez un titre. Les dates AAAA-MM-JJ sont formatées et la durée calculée ; laissez la fin vide pour un mandat en cours. Pour importer un projet .json du Wikibox Political & Leadership Emulator, utilisez Importer en haut.|Выберите одну из 272 должностей (название переводится автоматически) или введите своё. Даты ГГГГ-ММ-ДД форматируются, срок считается сам; оставьте конец пустым для текущего мандата. Проект .json из Wikibox Political & Leadership Emulator можно открыть кнопкой «Импорт» вверху.|اختر أحد المناصب الـ272 من المكتبة (يُترجم العنوان تلقائيًا) أو اكتب عنوانًا خاصًا. تُنسَّق التواريخ بصيغة YYYY-MM-DD وتُحسب المدة؛ اترك النهاية فارغة للولاية الجارية. لاستيراد مشروع ‎.json من Wikibox Political & Leadership Emulator استخدم «استيراد» في الأعلى.'
  };
  Object.entries(UI).forEach(([k, v]) => put(k, T(...v.split('|'))));
  put('s.political', t('t.political'));

  /* opções traduzidas a partir dos dicionários do emulador original */
  const POS = POL.pos;
  const posLabel = (id) => D('p.' + id) || id.replace(/_/g, ' ');
  POS.forEach(([id]) => put('o.pp_' + id, posLabel(id)));
  const posOpts = [['', 'o.pp_none']].concat(POL.cats.flatMap((c) => POS.filter((p) => p[1] === c).map(([id]) => {
    put('o.ppc_' + id, D('cat.' + c) + ' › ' + posLabel(id)); return [id, 'o.ppc_' + id];
  })));
  put('o.pp_none', '— ' + t('f.polOffice') + ' —');
  const STATUSES = ['in_office', 'elected', 'designated', 'acting', 'provisional', 'on_leave', 'suspended', 'resigned', 'deposed', 'removed', 'abdicated', 'died_in_office', 'ended', 'exile', 'de_facto', 'de_jure', 'titular', 'honorary', 'vacant', 'contested'];
  const RESULTS = ['elected', 'reelected', 'defeated', 'withdrew', 'gave_up', 'disqualified', 'annulled', 'contested', 'appointed', 'indirect', 'acclamation', 'by_parliament', 'electoral_college', 'custom'];
  const TERMS = ['inoffice', 'reign', 'tenure', 'served', 'term'];
  STATUSES.forEach((s) => put('o.pst_' + s, D('st.' + s)));
  RESULTS.forEach((s) => put('o.pres_' + s, D('r.' + s)));
  TERMS.forEach((s) => put('o.pterm_' + s, D('o.' + s)));
  const opts = (list, pre, blankFirst) => (blankFirst ? [['', 'o.pp_dash']] : []).concat(list.map((s) => [s, pre + s]));
  put('o.pp_dash', '—');

  /* ---------- datas ---------- */
  const ISO = /^(-?\d{1,4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/;
  const parse = (s) => { const m = ISO.exec(String(s || '').trim()); return m ? { y: +m[1], m: +m[2] || 0, d: +m[3] || 0 } : null; };
  const fmt = (s) => { const p = parse(s); return p ? (p.y < 0 ? W.fmtDate(-p.y, p.m, p.d) + ' BC' : W.fmtDate(p.y, p.m, p.d)) : String(s || ''); };
  const fmtIn = (s) => String(s || '').replace(/(^|[^\d-])(-?\d{3,4}-\d{2}(?:-\d{2})?)(?![\d-])/g, (m, a, iso) => a + fmt(iso));
  const unit = (n, u) => { try { return new Intl.NumberFormat(W.locale, { style: 'unit', unit: u, unitDisplay: 'long' }).format(n); } catch (e) { return n + ' ' + u + (n === 1 ? '' : 's'); } };
  function duration(a, b) {
    a = parse(a); if (!a || !a.m) return '';
    if (b) { b = parse(b); if (!b) return ''; } else { const n = new Date(); b = { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }; }
    const hasD = !!(a.d && b.d);
    let y = b.y - a.y, m = (b.m || 1) - a.m, d = hasD ? b.d - a.d : 0;
    if (d < 0) { m--; d += new Date(Date.UTC(b.y, (b.m || 1) - 1, 0)).getUTCDate(); }
    if (m < 0) { y--; m += 12; }
    if (y < 0) return '';
    const parts = [];
    if (y) parts.push(unit(y, 'year'));
    if (m && b.m) parts.push(unit(m, 'month'));
    if (d && hasD) parts.push(unit(d, 'day'));
    return parts.length ? parts.join(', ') : unit(0, 'day');
  }
  function age(birth, death) {
    const b = parse(birth); if (!b) return '';
    const e = death ? parse(death) : W.today(); if (!e) return '';
    const r = W.ageRange(b, e); if (!r || r[1] < 0) return '';
    const n = r[0] === r[1] ? r[0] : r[0] + '–' + r[1];
    return W.plural(death ? 'age_dead' : 'age_alive', r[1]).replace(String(r[1]), String(n));
  }
  const ONGOING = { in_office: 1, acting: 1, provisional: 1, titular: 1, de_facto: 1, de_jure: 1, elected: 0 };

  const officeTitle = (o) => (!blank(o.office) ? o.office : o.pos ? posLabel(o.pos) : '');
  const rowFields = () => [F.text('label', { lk: 'polLabel', w: 'half' }), F.sel('auto', [['', 'o.pp_dash'], ['birth', 'o.pauto_birth'], ['death', 'o.pauto_death'], ['date', 'o.pauto_date']], { lk: 'polRowAuto' }),
    F.area('value', { lk: 'polValue', rows: 2 }), F.chk('full', { lk: 'polFull' })];
  const rowSum = (it) => [it.label, W.plain(it.value || '').slice(0, 40)].filter(Boolean).join(' — ');

  W.types.political = {
    icon: '🎩',
    sections: [
      { id: 'pol_main', fields: [F.text('honorific_prefix', { w: 'half' }), F.text('honorific_suffix', { w: 'half' }), F.text('name'), F.text('native_name'), F.img('image')] },
      {
        id: 'pol_offices', fields: [F.note('pol_hint'), F.list('offices', [
          F.sel('pos', posOpts, { lk: 'polPos', w: '' }), F.text('office', { lk: 'polOffice', w: 'half' }), F.text('ordinal', { lk: 'polOrdinal', w: 'half' }),
          F.text('native_title', { lk: 'polNative', w: 'half' }), F.text('translation', { lk: 'polTrans', w: 'half' }),
          F.flag('flag', { lk: 'polFlag', w: 'half' }), F.img('crest', { lk: 'polCrest' }),
          F.text('term_start', { lk: 'polStart', w: 'half', ph: '2026-03-15' }), F.text('term_end', { lk: 'polEnd', w: 'half' }),
          F.sel('status', opts(STATUSES, 'o.pst_', true), { lk: 'polStatus' }), F.sel('term_label', opts(TERMS, 'o.pterm_'), { lk: 'polTerm' }),
          F.list('rows', rowFields(), { lk: 'polRows', sum: rowSum }),
          F.text('predecessor', { lk: 'polPred', w: 'half' }), F.text('successor', { lk: 'polSucc', w: 'half' })
        ], { sum: (it) => [it.ordinal, officeTitle(it)].filter(Boolean).join(' ') + (it.term_start ? ' (' + String(it.term_start).slice(0, 4) + ')' : '') })]
      },
      {
        id: 'pol_blocks', fields: [F.list('blocks', [F.text('title', { lk: 'polBTitle' }), F.img('image', { lk: 'polBImg' }), F.list('rows', rowFields(), { lk: 'polRows', sum: rowSum })],
          { lk: 'polBlocks', sum: (it) => it.title || '—' })]
      },
      {
        id: 'pol_elections', fields: [F.text('elections_title', { lk: 'polElTitle', ph: D('sec.elections') }), F.list('elections', [
          F.text('year', { lk: 'polYear', w: 'half' }), F.text('office', { lk: 'polSought', w: 'half' }),
          F.sel('result', opts(RESULTS, 'o.pres_', true), { lk: 'polResult' }), F.text('pct', { lk: 'polPct', w: 'half' }),
          F.text('result_text', { lk: 'polResText', show: (d, it) => it.result === 'custom' })
        ], { lk: 'polElections', sum: (it) => [it.year, it.office, it.result ? t('o.pres_' + it.result) : ''].filter(Boolean).join(' · ') })]
      }
    ],
    titleOf: (d) => d.name,
    draft(d) {
      if (this._busy) return null;
      this._busy = true;
      let r; try { r = W.draftArticle({ type: 'political', data: d }); } finally { this._busy = false; }
      const rows = [].concat(...(d.offices || []).map((o) => o.rows || []), ...(d.blocks || []).map((x) => x.rows || []));
      const bi = rows.find((x) => x.auto === 'birth' && parse(x.value)), de = rows.find((x) => x.auto === 'death' && parse(x.value));
      const life = bi || de ? ' (' + (bi ? fmt(bi.value) : '?') + (de ? ' – ' + fmt(de.value) : '') + ')' : '';
      const o = (d.offices || []).find((x) => !blank(officeTitle(x)));
      const name = W.plain(d.name) || t('t.political');
      if (o && !blank(o.term_start)) {
        const office = [o.ordinal, officeTitle(o)].filter((x) => !blank(x)).join(' ');
        r.lead = blank(o.term_end) ? t('gen.pol_now', { name, life, office, start: fmt(o.term_start) }) : t('gen.pol_past', { name, life, office, start: fmt(o.term_start), end: fmt(o.term_end) });
      } else r.lead = t('gen.pol_plain', { name, life });
      return r;
    },
    boxClass: () => 'wbx-political',

    build(b, d) {
      const top = (blank(d.honorific_prefix) ? '' : `<small>${d.honorific_prefix}</small><br>`) + (d.name || '');
      const below = [d.honorific_suffix, blank(d.native_name) ? '' : `''${d.native_name}''`].filter((x) => !blank(x)).join('<br>');
      b.title(top, 'name', '', below);
      b.img(d.image, 'image');
      const all = [].concat(...(d.offices || []).map((o) => o.rows || []), ...(d.blocks || []).map((x) => x.rows || []));
      const death = all.find((r) => r.auto === 'death' && parse(r.value));
      const value = (r) => {
        let v = r.auto ? fmtIn(r.value) : r.value;
        if (r.auto === 'birth' && parse(r.value) && !death) v += ' ' + age(r.value, '');
        if (r.auto === 'death' && parse(r.value)) { const bi = all.find((x) => x.auto === 'birth' && parse(x.value)); if (bi) v += ' ' + age(bi.value, r.value); }
        return v;
      };
      const emit = (rows, f) => (rows || []).forEach((r) => {
        if (blank(r.value)) return;
        if (r.full || blank(r.label)) { if (!blank(r.label)) b.add({ k: 'full', value: `'''${r.label}'''`, f, cls: 'wbx-pstack' }); b.full(value(r), f); } else b.row(r.label, value(r), f);
      });
      (d.offices || []).forEach((o, i) => {
        const f = 'offices.' + i; const title = officeTitle(o);
        if (blank(title) && blank(o.term_start)) return;
        const flag = o.flag ? W.flagIcon(o.flag) : '';
        const crest = o.crest && o.crest.src ? `<img class="wbx-pcrest" src="${W.esc(W.imgURL(o.crest.src))}" alt="">` : '';
        const sub = [o.native_title ? `<i>${W.markup(o.native_title, { inline: true })}</i>` : '', o.translation ? '(' + W.markup(o.translation, { inline: true }) + ')' : ''].filter(Boolean).map((x) => `<small>${x}</small>`).join('');
        const text = [o.ordinal, title].filter((x) => !blank(x)).join(' ');
        b.add({ k: 'office', text, sub: [o.native_title, o.translation ? '(' + o.translation + ')' : ''].filter(Boolean).join(' '), f, html: `<div class="wbx-phrow">${flag ? `<span class="wbx-pflag">${flag}</span>` : ''}<div>${W.markup(text)}${sub}</div>${crest}</div>` });
        const open = blank(o.term_end) && (ONGOING[o.status] || !o.status);
        if (!blank(o.term_start) || !blank(o.term_end)) {
          const a = blank(o.term_start) ? '?' : fmt(o.term_start), z = blank(o.term_end) ? (open ? D('o.present') : '?') : fmt(o.term_end);
          const du = duration(o.term_start, blank(o.term_end) ? (open ? '' : null) : o.term_end);
          const txt = a + ' – ' + z;
          b.row(D('o.' + (o.term_label || 'inoffice')), txt, f, du && (open || !blank(o.term_end)) ? { html: W.esc(txt) + `<div class="wbx-pdur">(${W.esc(du)})</div>` } : null);
        }
        if (o.status && o.status !== 'in_office' && o.status !== 'ended') b.row(D('o.status'), t('o.pst_' + o.status), f);
        emit(o.rows, f);
        if (!blank(o.predecessor) || !blank(o.successor)) {
          const cell = (v, k) => `<div>${blank(v) ? '' : `<small>${W.esc(D(k))}</small>${W.markup(v)}`}</div>`;
          b.raw(`<div class="wbx-psucc">${cell(o.predecessor, 'o.preceded')}${cell(o.successor, 'o.succeeded')}</div>`,
            [blank(o.predecessor) ? '' : `${D('o.preceded')}: ${W.markupMD(o.predecessor)}`, blank(o.successor) ? '' : `${D('o.succeeded')}: ${W.markupMD(o.successor)}`].filter(Boolean).join(' · '), f);
        }
      });
      (d.blocks || []).forEach((x, i) => {
        const f = 'blocks.' + i;
        b.group(x.title, f, () => { b.img(x.image, f); emit(x.rows, f); });
      });
      const el = (d.elections || []).filter((e) => !blank(e.year) || !blank(e.office));
      if (el.length) {
        b.hdr(blank(d.elections_title) ? D('sec.elections') : d.elections_title, 'elections');
        const res = (e) => (e.result === 'custom' ? e.result_text || D('r.custom') : e.result ? D('r.' + e.result) : '');
        const pct = (s) => { s = String(s || '').trim(); return /^[\d.,]+$/.test(s) ? s + '%' : s; };
        const hd = ['e.year', 'e.office', 'e.result', 'e.pct'].map(D);
        const html = `<table class="wbx-petable"><tr>${hd.map((h) => `<th>${W.esc(h)}</th>`).join('')}</tr>${el.map((e) => `<tr><td>${W.esc(e.year)}</td><td>${W.markup(e.office, { inline: true })}</td><td>${W.esc(res(e))}</td><td>${W.esc(pct(e.pct))}</td></tr>`).join('')}</table>`;
        const md = `| ${hd.join(' | ')} |\n|---|---|---|---|\n` + el.map((e) => `| ${e.year} | ${W.markupMD(e.office)} | ${res(e)} | ${pct(e.pct)} |`).join('\n');
        const wiki = '{| class="wikitable" style="font-size:85%"\n! ' + hd.join(' !! ') + '\n' + el.map((e) => `|-\n| ${e.year} || ${e.office} || ${res(e)} || ${pct(e.pct)}`).join('\n') + '\n|}';
        b.raw(html, md, 'elections', wiki);
      }
    },

    /* {{Infobox officeholder}} com os blocos livres num módulo {{Infobox}} */
    wiki(d) {
      const p = [['honorific_prefix', d.honorific_prefix], ['name', d.name], ['honorific_suffix', d.honorific_suffix], ['native_name', d.native_name],
        ['image', W.wikiImg(d.image)], ['caption', d.image && d.image.cap]];
      const plainVal = (r) => (r.auto ? fmtIn(r.value) : r.value);
      (d.offices || []).forEach((o, i) => {
        const n = i + 1; const title = officeTitle(o);
        if (blank(title)) return;
        const fl = o.flag ? W.flagWiki(o.flag) : '';
        p.push([`order${n}`, o.ordinal], [`office${n}`, (fl || '') + title + (o.native_title ? `<br /><small>''${o.native_title}''</small>` : '')],
          [`term_label${n}`, o.term_label && o.term_label !== 'inoffice' ? D('o.' + o.term_label) : ''],
          [`term_start${n}`, blank(o.term_start) ? '' : fmt(o.term_start)], [`term_end${n}`, blank(o.term_end) ? '' : fmt(o.term_end)],
          [`status${n}`, o.status && o.status !== 'in_office' && o.status !== 'ended' ? t('o.pst_' + o.status) : '']);
        (o.rows || []).forEach((r, j) => { if (!blank(r.value) && j < 4) p.push([`subterm${n}_${j + 1}`, (r.label ? r.label + ': ' : '') + plainVal(r)]); });
        p.push([`predecessor${n}`, o.predecessor], [`successor${n}`, o.successor]);
      });
      const mp = []; let k = 1;
      (d.blocks || []).forEach((x) => {
        const rows = (x.rows || []).filter((r) => !blank(r.value)); if (!rows.length) return;
        if (!blank(x.title)) mp.push([`header${k++}`, x.title]);
        rows.forEach((r) => { if (!blank(r.label) && !r.full) mp.push([`label${k}`, r.label]); mp.push([`data${k++}`, plainVal(r)]); });
      });
      const MOD = '\u0001MODULE\u0001';
      if (mp.length) p.push(['module', MOD]);
      const el = (d.elections || []).filter((e) => !blank(e.year) || !blank(e.office));
      const extra = el.length ? '\n== ' + (d.elections_title || D('sec.elections')) + ' ==\n{| class="wikitable"\n! ' + ['e.year', 'e.office', 'e.result', 'e.pct'].map(D).join(' !! ') + '\n' +
        el.map((e) => `|-\n| ${e.year} || ${e.office} || ${e.result === 'custom' ? e.result_text : e.result ? D('r.' + e.result) : ''} || ${e.pct}`).join('\n') + '\n|}' : '';
      const out = W.wikiTpl('Infobox officeholder', p, extra);
      return mp.length ? out.replace(MOD, W.wikiTpl('Infobox', [['child', 'yes']].concat(mp))) : out;
    },
    examples: []
  };
  const at = W.order.indexOf('person');
  W.order.splice(at < 0 ? W.order.length : at + 1, 0, 'political');
})(window.WBS, window.WBS_I18N);
