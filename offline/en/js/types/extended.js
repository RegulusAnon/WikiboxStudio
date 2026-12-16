/* Additional native schemas for WikiBox Studio. Translation order follows W.T. */
(function (W, strings) {
  'use strict';
  const { F, T, t, lbl, blank } = W;
  function translate(key, line) {
    strings[key] = T(...line.split('|'));
  }
  const labels = {
    't.parliament': 'Parlamento|Parliament|Parlamento|Parlement|Парламент|البرلمان',
    'td.parliament': 'Câmaras, bancadas e distribuição de cadeiras|Chambers, groups and seat distribution|Cámaras, grupos y escaños|Chambres, groupes et sièges|Палаты, фракции и места|المجالس والكتل وتوزيع المقاعد',
    't.event': 'Eventos|Events|Eventos|Événements|События|الأحداث',
    'td.event': 'Do registro histórico à agenda futura|From historical records to upcoming events|Del registro histórico a la agenda futura|Des archives aux événements à venir|От хроники до будущих событий|من السجل التاريخي إلى الأحداث القادمة',
    't.language': 'Idiomas|Languages|Idiomas|Langues|Языки|اللغات',
    'td.language': 'Línguas, dialetos e famílias linguísticas|Languages, dialects and language families|Lenguas, dialectos y familias lingüísticas|Langues, dialectes et familles linguistiques|Языки, диалекты и языковые семьи|اللغات واللهجات والأسر اللغوية',
    't.theory': 'Teorias|Theories|Teorías|Théories|Теории|النظريات',
    'td.theory': 'Teorias científicas, hipóteses e leis|Scientific theories, hypotheses and laws|Teorías científicas, hipótesis y leyes|Théories scientifiques, hypothèses et lois|Научные теории, гипотезы и законы|النظريات العلمية والفرضيات والقوانين',
    't.equipment': 'Equipamentos|Equipment|Equipos|Équipements|Техника|المعدات',
    'td.equipment': 'Veículos, equipamentos e sua história|Vehicles, equipment and their history|Vehículos, equipos y su historia|Véhicules, équipements et histoire|Техника и история её создания|المركبات والمعدات وتاريخها',
    'f.evPhase': 'Situação|Status|Estado|Statut|Статус|الحالة',
    'o.evPast': 'Histórico|Historical|Histórico|Passé|Прошедшее|تاريخي',
    'o.evLive': 'Em andamento|Ongoing|En curso|En cours|Текущее|جارٍ',
    'o.evNext': 'Futuro|Upcoming|Futuro|À venir|Предстоящее|مرتقب',
    'f.evEnd': 'Término|End date|Fin|Fin|Окончание|تاريخ الانتهاء',
    'f.evPlan': 'Data prevista|Scheduled date|Fecha prevista|Date prévue|Плановая дата|الموعد المقرر',
    'f.evHosts': 'Organização|Organizers|Organizadores|Organisation|Организаторы|المنظمون',
    'f.evPeople': 'Participantes|Participants|Participantes|Participants|Участники|المشاركون',
    'f.evCause': 'Causas|Causes|Causas|Causes|Причины|الأسباب',
    'f.evGoal': 'Objetivos|Goals|Objetivos|Objectifs|Цели|الأهداف',
    'f.evAgenda': 'Programa|Programme|Programa|Programme|Программа|البرنامج',
    'f.evUpdates': 'Desdobramentos|Developments|Evolución|Déroulement|Ход событий|التطورات',
    'f.evAfter': 'Consequências|Aftermath|Consecuencias|Conséquences|Последствия|العواقب',
    'f.xKind': 'Tipo|Type|Tipo|Type|Тип|النوع',
    'f.xStart': 'Primeira sessão|First session|Primera sesión|Première séance|Первое заседание|الجلسة الأولى',
    'f.xTerm': 'Legislatura|Legislative term|Legislatura|Législature|Созыв|الدورة التشريعية',
    'f.xGroups': 'Bancadas|Political groups|Grupos políticos|Groupes politiques|Фракции|الكتل السياسية',
    'f.xBloc': 'Bloco|Bloc|Bloque|Bloc|Блок|الكتلة',
    'f.xSystem': 'Sistema eleitoral|Voting system|Sistema electoral|Mode de scrutin|Избирательная система|النظام الانتخابي',
    'f.xLast': 'Última eleição|Last election|Última elección|Dernière élection|Последние выборы|آخر انتخابات',
    'f.xNext': 'Próxima eleição|Next election|Próximas elecciones|Prochaine élection|Следующие выборы|الانتخابات المقبلة',
    'f.xPlace': 'Local de reunião|Meeting place|Sede|Lieu de réunion|Место заседаний|مقر الانعقاد',
    'f.xFamily': 'Família linguística|Language family|Familia lingüística|Famille de langues|Языковая семья|العائلة اللغوية',
    'f.xSpeakers': 'Falantes nativos|Native speakers|Hablantes nativos|Locuteurs natifs|Носители|الناطقون الأصليون',
    'f.xDialects': 'Dialetos|Dialects|Dialectos|Dialectes|Диалекты|اللهجات',
    'f.xScript': 'Escrita|Writing system|Escritura|Écriture|Письменность|نظام الكتابة',
    'f.xRegion': 'Região|Region|Región|Région|Регион|المنطقة',
    'f.xOfficial': 'Oficial em|Official in|Oficial en|Langue officielle en|Официальный язык в|رسمية في',
    'f.xRegulator': 'Regulação|Regulated by|Regulado por|Organisme de régulation|Регулятор|هيئة التنظيم',
    's.xCodes': 'Códigos linguísticos|Language codes|Códigos de idioma|Codes de langue|Коды языка|رموز اللغة',
    'f.xDiscipline': 'Área científica|Discipline|Disciplina|Discipline|Дисциплина|التخصص',
    'f.xAuthor': 'Proposta por|Proposed by|Propuesta por|Proposée par|Автор|صاحب النظرية',
    'f.xPaper': 'Publicação original|Original publication|Publicación original|Publication originale|Первая публикация|النشر الأول',
    'f.xLaw': 'Enunciado|Statement|Enunciado|Énoncé|Формулировка|النص',
    'f.xFormula': 'Equação|Equation|Ecuación|Équation|Уравнение|المعادلة',
    'f.xEvidence': 'Evidências|Evidence|Evidencias|Données probantes|Свидетельства|الأدلة',
    'f.xScope': 'Aplicações|Applications|Aplicaciones|Applications|Применение|التطبيقات',
    'f.xLimits': 'Limitações|Limitations|Limitaciones|Limites|Ограничения|القيود',
    'f.xMaker': 'Fabricante|Manufacturer|Fabricante|Fabricant|Производитель|الشركة المصنعة',
    'f.xDesign': 'Projetista|Designer|Diseñador|Concepteur|Конструктор|المصمم',
    'f.xBuilt': 'Unidades produzidas|Number built|Unidades fabricadas|Exemplaires produits|Выпущено|عدد الوحدات',
    'f.xProduction': 'Produção|Production|Producción|Production|Производство|الإنتاج',
    'f.xIntro': 'Introdução|Introduction|Introducción|Mise en service|Ввод в эксплуатацию|بدء الخدمة',
    'f.xRetired': 'Retirada|Retired|Retirada|Retrait|Снятие с эксплуатации|نهاية الخدمة',
    'f.xVariants': 'Variantes|Variants|Variantes|Variantes|Варианты|الطرازات',
    's.xHistory': 'Histórico|History|Historia|Historique|История|التاريخ',
    's.xLeadership': 'Presidência e mesa|Leadership|Presidencia y mesa|Présidence et bureau|Руководство|الرئاسة',
    's.xStructure': 'Composição|Structure|Composición|Composition|Структура|التركيبة',
    's.xDetails': 'Detalhes|Details|Detalles|Détails|Сведения|التفاصيل'
  };
  Object.entries(labels).forEach(([key, value]) => translate(key, value));
  Object.assign(strings, { 'f.iso1': 'ISO 639-1', 'f.iso2': 'ISO 639-2', 'f.iso3': 'ISO 639-3', 'f.glotto': 'Glottolog' });

  const section = (id, ...fields) => ({ id, fields });
  const texts = (...keys) => keys.map(k => F.text(k));
  const areas = (...keys) => keys.map(k => F.area(k));
  const example = (id, data) => ({ id, data: () => W.clone(data) });
  const phase = state => ({ show: d => d.evPhase === state });
  const identity = (...fields) => section('xDetails', F.text('name'), ...fields, F.img('image'));

  // Use the same IR for preview, article, PNG, Markdown and universal wikitext.
  function register(id, icon, sections, examples, build, style = {}) {
    strings['s.' + id] = t('t.' + id);
    W.types[id] = { icon, sections, examples, build, style, titleOf: d => d.name };
    W.order.push(id);
  }
  function rows(b, d, keys, heading) {
    const present = keys.filter(k => !blank(d[k]));
    if (heading && present.length) b.hdr(t('s.' + heading), present[0]);
    for (const k of present) b.row(lbl(k), d[k], k);
  }
  function heading(b, d) {
    b.title(d.name, 'name');
    if (d.native_name) b.full("''" + d.native_name + "''", 'native_name');
    b.img(d.image, 'image');
  }
  function website(b, d) {
    if (d.website) b.row(lbl('website'), '{{URL|' + d.website + '}}', 'website');
  }

  register('event', '📅', [
    identity(F.sel('evPhase', ['evPast', 'evLive', 'evNext']), ...texts('xKind', 'partof', 'date'),
      F.text('evEnd', { show: d => d.evPhase !== 'evLive' }), ...texts('place', 'coordinates')),
    section('event', ...areas('evHosts', 'evPeople', 'evCause', 'evGoal'),
      F.area('evAgenda', phase('evNext')), F.area('evUpdates', phase('evLive')),
      F.area('result', phase('evPast')), F.area('evAfter', phase('evPast')), F.img('map_img'), F.text('website'))
  ], [
    example('porto', { name: T('Tratado de Porto Azul','Treaty of Porto Azul','Tratado de Porto Azul','Traité de Porto Azul','Договор Порту-Азул','معاهدة بورتو أزول'), date: '1924', place: '[[Porto Azul]]', evPeople: 'Aurora · Valéria', result: T('Abertura do porto','Opening of the port','Apertura del puerto','Ouverture du port','Открытие порта','افتتاح الميناء') }),
    example('forum', { name: 'Forum Aurora', evPhase: 'evLive', date: '2026', place: '[[Aurora]]', evHosts: 'Instituto Aurora' }),
    example('expo', { name: 'Expo Valéria 2032', evPhase: 'evNext', date: '2032', place: '[[Valéria]]' })
  ], (b, d) => {
    heading(b, d);
    rows(b, d, ['partof', 'xKind']);
    b.row(lbl('evPhase'), t('o.' + d.evPhase), 'evPhase');
    b.row(lbl(d.evPhase === 'evNext' ? 'evPlan' : 'date'), d.date, 'date');
    if (d.evPhase !== 'evLive') rows(b, d, ['evEnd']);
    rows(b, d, ['place', 'coordinates', 'evHosts', 'evPeople', 'evCause', 'evGoal']);
    rows(b, d, d.evPhase === 'evNext' ? ['evAgenda'] : d.evPhase === 'evLive' ? ['evUpdates'] : ['result', 'evAfter']);
    b.img(d.map_img, 'map_img');
    website(b, d);
  });

  const groupFields = [...texts('chamber', 'xBloc', 'name'), F.num('seats'), F.color('color')];
  register('parliament', '🏟️', [
    identity(...texts('native_name', 'xTerm', 'country', 'xKind', 'founded', 'xStart')),
    section('xLeadership', F.list('xLeadership', texts('title', 'name'), { sum: it => it.name })),
    section('xStructure', F.list('xGroups', groupFields, { sum: it => [it.chamber, it.name, it.seats].filter(Boolean).join(' · '), color: 'color' })),
    section('election', ...texts('xSystem', 'xLast', 'xNext', 'xPlace'), F.img('map_img'), F.text('website'))
  ], [example('aurora', {
    name: T('Assembleia de Aurora','Aurora Assembly','Asamblea de Aurora','Assemblée d’Aurora','Собрание Авроры','جمعية أورورا'),
    country: '[[Aurora]]', founded: '1892', xTerm: '2024–2028',
    xLeadership: [{ title: T('Presidente','Speaker','Presidencia','Présidence','Председатель','الرئيسة'), name: '[[Ana Vidal]]' }],
    xGroups: ['Aurora', 'Verde', 'União', 'Nova'].map((name, i) => ({
      name, seats: [44, 18, 32, 6][i], color: ['#cc3333','#398453','#3567ac','#e5a92b'][i],
      xBloc: i < 2 ? T('Governo','Government','Gobierno','Gouvernement','Правительство','الحكومة') : T('Oposição','Opposition','Oposición','Opposition','Оппозиция','المعارضة')
    })), xLast: '2024', xNext: '2028', xPlace: 'Palácio Aurora'
  })], (b, d) => {
    heading(b, d);
    rows(b, d, ['xTerm', 'country', 'xKind', 'founded', 'xStart']);
    const leaders = d.xLeadership.filter(it => it.name);
    if (leaders.length) b.hdr(t('s.xLeadership'), 'xLeadership');
    leaders.forEach(it => b.row(it.title || lbl('leader'), it.name, 'xLeadership'));
    const houses = new Map();
    for (const item of d.xGroups) {
      const seats = Number(item.seats);
      if (!Number.isSafeInteger(seats) || seats < 0 || (!item.name && !seats)) continue;
      const key = String(item.chamber || '').trim();
      if (!houses.has(key)) houses.set(key, []);
      houses.get(key).push({ ...item, seats, label: item.name || '—', extra: String(seats) });
    }
    for (const [house, groups] of houses) {
      const count = list => list.reduce((n, g) => n + g.seats, 0);
      const total = count(groups);
      b.hdr(house || t('s.xStructure'), 'xGroups');
      b.row(T('Cadeiras','Seats','Escaños','Sièges','Места','المقاعد'), String(total), 'xGroups');
      const blocs = new Map();
      groups.forEach(g => {
        const key = String(g.xBloc || '').trim();
        if (!blocs.has(key)) blocs.set(key, []);
        blocs.get(key).push(g);
      });
      const ordered = [...blocs.values()].flat();
      ordered.forEach((g, i) => { g.color = W.safeColor(g.color) || ['#3465a4','#c33','#278652','#d59020','#8354a2'][i % 5]; });
      if (total && total <= 5000) b.raw(W.parliament(ordered, 240), '', 'xGroups', '<!-- Hemicycle -->');
      for (const [bloc, list] of blocs) {
        if (bloc) b.full("'''" + bloc + ' (' + count(list) + ")'''", 'xGroups');
        const lines = list.map(g => g.label + ' (' + g.seats + ')');
        b.raw(W.legend(list), lines.join('\n'), 'xGroups', W.wikiList(lines));
      }
    }
    rows(b, d, ['xSystem', 'xLast', 'xNext'], 'election');
    b.img(d.map_img, 'map_img');
    rows(b, d, ['xPlace']);
    website(b, d);
  }, { headerBg: '#e6e6fa' });
  strings['s.election'] = strings['s.election'] || t('t.election');
  strings['f.xLeadership'] = t('s.xLeadership');

  register('language', '💬', [
    identity(...texts('native_name', 'xRegion', 'xSpeakers', 'xFamily'), ...areas('xDialects', 'xScript')),
    section('language', ...texts('xOfficial', 'xRegulator', 'status')),
    section('xCodes', ...texts('iso1', 'iso2', 'iso3', 'glotto'), F.img('map_img'))
  ], [example('latin', { name: T('Latim','Latin','Latín','Latin','Латинский язык','اللاتينية'), native_name: 'Lingua Latīna',
    xRegion: '[[Latium]]', xFamily: T('Indo-europeia → Itálica','Indo-European → Italic','Indoeuropea → Itálica','Indo-européenne → Italique','Индоевропейская → Италийская','الهندية الأوروبية ← الإيطاليقية'),
    iso1: 'la', iso2: 'lat', iso3: 'lat', glotto: 'lati1261' })], (b, d) => {
    heading(b, d);
    rows(b, d, ['xRegion', 'xSpeakers', 'xFamily', 'xDialects', 'xScript']);
    rows(b, d, ['xOfficial', 'xRegulator', 'status'], 'xOfficialStatus');
    rows(b, d, ['iso1', 'iso2', 'iso3', 'glotto'], 'xCodes');
    b.img(d.map_img, 'map_img');
  }, { titleBg: '#f5deb3', headerBg: '#f5deb3' });
  strings['s.xOfficialStatus'] = lbl('status');

  register('theory', '🔬', [
    identity(...texts('xKind', 'xDiscipline', 'xAuthor', 'year', 'xPaper', 'status')),
    section('theory', ...areas('xLaw', 'xFormula', 'xEvidence', 'xScope', 'xLimits'))
  ], [example('pythagoras', { name: T('Teorema de Pitágoras','Pythagorean theorem','Teorema de Pitágoras','Théorème de Pythagore','Теорема Пифагора','نظرية فيثاغورس'),
    xDiscipline: T('Geometria','Geometry','Geometría','Géométrie','Геометрия','الهندسة'), xFormula: 'a² + b² = c²',
    xScope: T('Triângulos retângulos','Right triangles','Triángulos rectángulos','Triangles rectangles','Прямоугольные треугольники','المثلثات القائمة') })], (b, d) => {
    heading(b, d);
    rows(b, d, ['xKind', 'xDiscipline', 'xAuthor', 'year', 'xPaper', 'status', 'xLaw', 'xFormula', 'xEvidence', 'xScope', 'xLimits']);
  });

  register('equipment', '✈️', [
    identity(...texts('xKind', 'country', 'xMaker', 'xDesign', 'status')),
    section('xHistory', ...texts('xProduction', 'xBuilt', 'xIntro', 'xRetired', 'predecessor', 'successor'), F.area('xVariants'))
  ], [example('aurora', { name: 'A-17 Aurora', country: '[[Valéria]]', xMaker: 'Aurora Aero', xProduction: '1973–1984', xBuilt: '124', xIntro: '1975', xVariants: 'A-17A · A-17B' })], (b, d) => {
    heading(b, d);
    rows(b, d, ['xKind', 'country', 'xMaker', 'xDesign', 'status']);
    rows(b, d, ['xProduction', 'xBuilt', 'xIntro', 'xRetired', 'predecessor', 'successor', 'xVariants'], 'xHistory');
  }, { titleBg: '#b0c4de', headerBg: '#b0c4de' });
})(window.WBS, window.WBS_I18N);
