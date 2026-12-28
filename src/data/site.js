// src/data/site.js
//
// Сайттағы барлық мәтін мен дерек осы файлда.
// Мәтінді өзгерту үшін компоненттерді ашудың қажеті жоқ — тек осы жерді түзетіңіз.

export const KINDERGARTEN = {
  short: 'Али-тай',
  legal: '«Али-тай» бөбекжай балабақшасы ЖШС',
  city: 'Ынтымақ ауылы, Сарыағаш ауданы',
  address: 'Түркістан облысы, Сарыағаш ауданы, Жартытөбе ауылдық округі, Ынтымақ ауылы, Ж. Айысұлы көшесі, 26А үй',
  // «Күн тәртібі 2024–2025» құжатынан: балаларды 07:30-да қабылдайды, 18:00-ге дейін үйге тапсырады.
  hours: '07:30–18:00',
  phone: '+7 776 046 72 12',
  whatsapp: '+77760467212',
  instagram: '',
  mapUrl: 'https://2gis.kz/search/%D0%A2%D2%AF%D1%80%D0%BA%D1%96%D1%81%D1%82%D0%B0%D0%BD%20%D0%BE%D0%B1%D0%BB%D1%8B%D1%81%D1%8B%2C%20%D0%A1%D0%B0%D1%80%D1%8B%D0%B0%D2%93%D0%B0%D1%88%20%D0%B0%D1%83%D0%B4%D0%B0%D0%BD%D1%8B%2C%20%D0%AB%D0%BD%D1%82%D1%8B%D0%BC%D0%B0%D2%9B%20%D0%B0%D1%83%D1%8B%D0%BB%D1%8B%2C%20%D0%96.%20%D0%90%D0%B9%D1%8B%D1%81%D2%B1%D0%BB%D1%8B%20%D0%BA%D3%A9%D1%88%D0%B5%D1%81%D1%96%2026%D0%90',
};

export const PHOTOS = {
  hall: '/photos/hall-play.jpg',
  windows: '/photos/room-windows.jpg',
  corridor: '/photos/corridor-lockers.jpg',
  arch: '/photos/room-arch.jpg',
  gate: '/photos/gate.jpg',
  beds: '/photos/beds.jpg',
  tree: '/photos/hall-tree.jpg',
  foyer: '/photos/foyer.jpg',
  door: '/photos/entrance-door.jpg',
};

export const NAV = [
  ['#about', 'Балабақша туралы'],
  ['#groups', 'Топтар'],
  ['#day', 'Күн тәртібі'],
  ['#gallery', 'Суреттер'],
  ['#docs', 'Құжаттар'],
  ['#contact', 'Байланыс'],
];

export const VALUES = [
  { n: '01', title: 'Үйдегідей жылулық', text: 'Топтар шағын — тәрбиеші әр баланы есімімен, мінезімен таниды.' },
  { n: '02', title: 'Ойын арқылы білім', text: 'Сурет салу, ән, қимыл және сюжетті ойындар — сабақтар жалықтырмайды.' },
  { n: '03', title: 'Ана тілі мен дәстүр', text: 'Ана тілі, салт-дәстүр, ертегі мен өлең балаға кішкентайынан сіңеді.' },
  { n: '04', title: 'Тазалық пен тәртіп', text: 'Жарық бөлмелер, жеке жатын бөлмелер мен ойын аймақтары СЭС нормаларына сай жабдықталған.' },
];

export const GROUPS = [
  {
    name: 'Кіші топ',
    level: 'Кіші топ · «Құлыншақ»',
    age: '2–3 жас',
    photo: PHOTOS.windows,
    color: 'sun',
    text: 'Балабақшамен алғашқы танысу. Бейімделу кезеңі тәрбиешімен бірге ақырын әрі асықпай өтеді.',
    points: ['Сенсорлық және саусақ ойындары', 'Өз бетінше тамақтану, киіну дағдылары', 'Әуен мен қимыл сабақтары'],
  },
  {
    name: 'Ортаңғы топ',
    level: 'Ортаңғы топ · «Балапан»',
    age: '3–4 жас',
    photo: PHOTOS.tree,
    color: 'leaf',
    text: 'Сөздік қор молаяды, алғашқы достық қалыптасады. Бала сұрақ қоюға, өз пікірін білдіруге үйренеді.',
    points: ['Тіл дамыту және көркем әдебиет', 'Сурет салу, мүсіндеу, жапсыру', 'Алғашқы математикалық ұғымдар'],
  },
  {
    name: 'Ересек топ',
    level: 'Ересек топ · «Көгершін» және «Тұлпар»',
    age: '4–5 жас',
    photo: PHOTOS.corridor,
    color: 'sun',
    text: 'Күрделірек тапсырмаларға дайындық: логика, санау, сөйлеу және шығармашылық дағдыларын дамыту, бірлескен ойындар.',
    points: ['Санау мен логика негіздері', 'Сөйлеу мен көркем әдебиет', 'Бірлескен ойындар мен жобалар'],
  },
  {
    name: 'Мектепалды даярлық тобы',
    level: 'Мектепалды топ · «Қарлығаш»',
    age: '5–6 жас',
    photo: PHOTOS.foyer,
    color: 'leaf',
    text: 'Мектепке дейінгі соңғы кезең: жазу, санау және өз бетінше жұмыс істеу дағдылары бекітіледі.',
    points: ['Қолды жазуға дайындау', 'Санау және математика негіздері', 'Дербестік пен тәртіпті дамыту'],
  },
];

// «Күн тәртібі 2024–2025 ж.» құжатынан алынды (барлық топқа бірдей кесте)
export const DAY = [
  ['07:30', 'Қабылдау', 'Қабылдау, қарау, ойындар, таңғы жаттығу'],
  ['08:00', 'Таңғы ас', 'Таңғы ас, содан кейін ойындар мен оқу қызметіне дайындық'],
  ['09:15', 'Оқу қызметі', 'Ұйымдастырылған оқу қызметтері (үзілістерімен бірге)'],
  ['11:10', 'Серуен', 'Серуенге дайындық және таза ауада серуен'],
  ['12:40', 'Түскі ас', 'Серуеннен оралғаннан кейін түскі ас'],
  ['13:10', 'Ұйқы', 'Күндізгі ұйқы'],
  ['15:10', 'Ояну', 'Біртіндеп ояту, ауа және су шаралары'],
  ['15:40', 'Бесін ас', 'Бесін ас, содан кейін ойындар мен дербес әрекет'],
  ['16:50', 'Кешкі серуен', 'Серуенге дайындық және кешкі серуен'],
  ['17:50', 'Үйге қайту', 'Балалардың үйге қайтуы'],
];

export const FACTS = [
  { big: '4', label: 'жас тобы' },
  { big: '2018', label: 'осы жылдан бастап жұмыс істейміз' },
  { big: '3', label: 'жылдық жоспар ашық қолжетімді' },
  { big: 'Ынтымақ', label: 'осы ауылда орналасқанбыз' },
];

export const GALLERY = [
  { src: PHOTOS.gate, caption: 'Балабақша қақпасы' },
  { src: PHOTOS.door, caption: 'Қош келдіңіздер' },
  { src: PHOTOS.foyer, caption: 'Мерекелік безендірілген дәліз' },
  { src: PHOTOS.hall, caption: 'Кең ойын залы' },
  { src: PHOTOS.tree, caption: 'Ағаш суреті бар зал' },
  { src: PHOTOS.corridor, caption: 'Шкафшалары бар дәліз' },
  { src: PHOTOS.windows, caption: 'Жарық топ бөлмесі' },
  { src: PHOTOS.arch, caption: 'Топ бөлмесі' },
  { src: PHOTOS.beds, caption: 'Жиналмалы төсектер' },
];

// Құжаттар: PDF файлдар public/docs қалтасында жатыр (аттары латын әріптерімен —
// кез келген хостингте дұрыс ашылу үшін)
const d = (file) => `/docs/${file}`;

export const DOC_YEARS = ['2026–2027', '2025–2026', '2024–2025', '2023–2024'];
// Ашылғанда көрсетілетін жыл: ең толық жинақ 2025–2026-да
export const DOC_DEFAULT_YEAR = '2025–2026';

// Санаттар: құжаттың `kind` өрісі бойынша топтастырылады
export const DOC_CATEGORIES = [
  { key: 'groups', title: 'Топ жоспарлары', kinds: ['Жаз жоспары', 'Циклограмма'] },
  { key: 'plans', title: 'Жылдық жоспар, күн тәртібі', kinds: ['Жоспар', 'Тәртіп'] },
  { key: 'councils', title: 'Кеңестер мен хаттамалар', kinds: ['Хаттама', 'Әдеп', 'Кеңес'] },
  { key: 'diagnostics', title: 'Диагностика', kinds: ['Excel'] },
  { key: 'official', title: 'Ресми құжаттар', kinds: ['Лицензия', 'Тіркеу', 'СЭС'] },
];

export const DOCS = [
  {
    title: 'Кіші топ — жазғы сауықтыру жоспары',
    kind: 'Жаз жоспары',
    files: {
      '2025–2026': d('groups/kishi/kishi-jaz-2025-2026.pdf'),
      '2024–2025': d('groups/kishi/kishi-jaz-2024-2025.pdf'),
      '2023–2024': d('groups/kishi/kishi-jaz-2023-2024.pdf'),
    },
  },
  {
    title: 'Кіші топ — перспективалық жоспар (циклограмма)',
    kind: 'Циклограмма',
    files: {
      '2025–2026': d('groups/kishi/kishi-cycl-2025-2026.pdf'),
      '2024–2025': d('groups/kishi/kishi-cycl-2024-2025.pdf'),
      '2023–2024': d('groups/kishi/kishi-cycl-2023-2024.pdf'),
    },
  },
  {
    title: 'Ортаңғы топ — жазғы сауықтыру жоспары',
    kind: 'Жаз жоспары',
    files: {
      '2025–2026': d('groups/ortangy/ortangy-jaz-2025-2026.pdf'),
      '2023–2024': d('groups/ortangy/ortangy-jaz-2023-2024-balbobek2.pdf'),
    },
  },
  {
    title: 'Ортаңғы топ «Балдырған-2» — жаз жоспары (2023–2024)',
    kind: 'Жаз жоспары',
    files: { '2023–2024': d('groups/ortangy/ortangy-jaz-2023-2024-baldyrgan2.pdf') },
  },
  {
    title: 'Ортаңғы топ — перспективалық жоспар (циклограмма)',
    kind: 'Циклограмма',
    files: {
      '2025–2026': d('groups/ortangy/ortangy-cycl-2025-2026.pdf'),
      '2023–2024': d('groups/ortangy/ortangy-cycl-2023-2024-balbobek2.pdf'),
    },
  },
  {
    title: 'Ортаңғы топ «Балдырған-2» — циклограмма (2023–2024)',
    kind: 'Циклограмма',
    files: { '2023–2024': d('groups/ortangy/ortangy-cycl-2023-2024-baldyrgan2.pdf') },
  },
  {
    title: 'Ересек топ — жазғы сауықтыру жоспары',
    kind: 'Жаз жоспары',
    files: {
      '2025–2026': d('groups/eresek/eresek-jaz-2025-2026.pdf'),
      '2023–2024': d('groups/eresek/eresek-jaz-2023-2024.pdf'),
    },
  },
  {
    title: 'Ересек топ «Көгершін» — жаз жоспары (2024–2025)',
    kind: 'Жаз жоспары',
    files: { '2024–2025': d('groups/eresek/eresek-jaz-2024-2025-kogershin.pdf') },
  },
  {
    title: 'Ересек топ «Тұлпар» — жаз жоспары (2024–2025)',
    kind: 'Жаз жоспары',
    files: { '2024–2025': d('groups/eresek/eresek-jaz-2024-2025-tulpar.pdf') },
  },
  {
    title: 'Ересек топ — перспективалық жоспар (циклограмма)',
    kind: 'Циклограмма',
    files: {
      '2025–2026': d('groups/eresek/eresek-cycl-2025-2026.pdf'),
      '2023–2024': d('groups/eresek/eresek-cycl-2023-2024.pdf'),
    },
  },
  {
    title: 'Ересек топ «Көгершін» — циклограмма (2024–2025)',
    kind: 'Циклограмма',
    files: { '2024–2025': d('groups/eresek/eresek-cycl-2024-2025-kogershin.pdf') },
  },
  {
    title: 'Ересек топ «Тұлпар» — циклограмма (2024–2025)',
    kind: 'Циклограмма',
    files: { '2024–2025': d('groups/eresek/eresek-cycl-2024-2025-tulpar.pdf') },
  },
  {
    title: 'Мектепалды даярлық тобы — жазғы сауықтыру жоспары',
    kind: 'Жаз жоспары',
    files: {
      '2025–2026': d('groups/ma/ma-jaz-2025-2026.pdf'),
      '2024–2025': d('groups/ma/ma-jaz-2024-2025.pdf'),
      '2023–2024': d('groups/ma/ma-jaz-2023-2024.pdf'),
    },
  },
  {
    title: 'Мектепалды даярлық тобы — перспективалық жоспар (циклограмма)',
    kind: 'Циклограмма',
    files: {
      '2025–2026': d('groups/ma/ma-cycl-2025-2026.pdf'),
      '2024–2025': d('groups/ma/ma-cycl-2024-2025.pdf'),
      '2023–2024': d('groups/ma/ma-cycl-2023-2024.pdf'),
    },
  },
  {
    title: 'Балабақшаның жылдық жұмыс жоспары',
    kind: 'Жоспар',
    files: {
      '2025–2026': d('admin/annual-plan-2025-2026.pdf'),
      '2024–2025': d('admin/annual-plan-2024-2025.pdf'),
      '2023–2024': d('admin/annual-plan-2023-2024.pdf'),
    },
  },
  {
    title: 'Оқу жұмыс жоспары және оқу қызметінің кестесі',
    kind: 'Жоспар',
    files: {
      '2025–2026': d('admin/study-plan-2025-2026.pdf'),
      '2024–2025': d('admin/study-plan-2024-2025.pdf'),
      '2023–2024': d('admin/study-plan-2023-2024.pdf'),
    },
  },
  {
    title: 'Күн тәртібі',
    kind: 'Тәртіп',
    files: {
      '2024–2025': d('admin/daily-routine-2024-2025.pdf'),
      '2023–2024': d('admin/daily-routine-2023-2024.pdf'),
    },
  },
  {
    title: 'Әдіскердің айлық жоспары',
    kind: 'Жоспар',
    files: {
      '2024–2025': d('admin/methodist-monthly-2024-2025.pdf'),
      '2023–2024': d('admin/methodist-monthly-2023-2024.pdf'),
    },
  },
  {
    title: 'Педагогикалық кеңес хаттамалары',
    kind: 'Хаттама',
    files: {
      '2025–2026': d('admin/ped-council-2025-2026.pdf'),
      '2024–2025': d('admin/ped-council-2024-2025.pdf'),
      '2023–2024': d('admin/ped-council-2023-2024.pdf'),
    },
  },
  {
    title: 'Меңгеруші жанындағы кеңес хаттамалары',
    kind: 'Хаттама',
    files: {
      '2025–2026': d('admin/head-council-2025-2026.pdf'),
      '2024–2025': d('admin/head-council-2024-2025.pdf'),
      '2023–2024': d('admin/head-council-2023-2024.pdf'),
    },
  },
  {
    title: 'Педагогикалық әдеп жөніндегі кеңес: жоспар',
    kind: 'Әдеп',
    files: { '2024–2025': d('admin/ethics-plan-2024-2025.pdf') },
  },
  {
    title: 'Педагогикалық әдеп жөніндегі кеңес: жұмыс жоспары',
    kind: 'Әдеп',
    files: { always: d('admin/ethics-plan.pdf') },
  },
  {
    title: 'Педагогикалық әдеп жөніндегі кеңес: хаттамалар',
    kind: 'Әдеп',
    files: { '2024–2025': d('admin/ethics-protocols-2024-2025.pdf') },
  },
  {
    title: 'Қамқоршылық кеңестің құрамы',
    kind: 'Кеңес',
    files: { always: d('admin/trustee-council.pdf') },
  },
  {
    title: 'Педагогикалық кеңес хаттамалары (мөр басылған нұсқа)',
    kind: 'Хаттама',
    files: {
      '2025–2026': d('councils/ped-council-stamped-2025-2026.pdf'),
      '2024–2025': d('councils/ped-council-stamped-2024-2025.pdf'),
      '2023–2024': d('councils/ped-council-stamped-2023-2024.pdf'),
    },
  },
  {
    title: 'Меңгеруші жанындағы кеңес хаттамалары (мөр басылған нұсқа)',
    kind: 'Хаттама',
    files: {
      '2024–2025': d('councils/head-council-stamped-2024-2025.pdf'),
      '2023–2024': d('councils/head-council-stamped-2023-2024.pdf'),
    },
  },
  {
    title: 'Педагогикалық кеңес: жоспар, бұйрықтар мен хаттамалар (қол қойылған нұсқа)',
    kind: 'Хаттама',
    files: {
      '2024–2025': d('councils/ped-council-signed-2024-2025.pdf'),
      '2023–2024': d('councils/ped-council-signed-2023-2024.pdf'),
    },
  },
  {
    title: 'Әдістемелік кеңес: жоспар, сценарий және хаттамалар',
    kind: 'Кеңес',
    files: {
      '2026–2027': d('councils/method-council-2026-2027.pdf'),
      '2025–2026': d('councils/method-council-2025-2026.pdf'),
      '2024–2025': d('councils/method-council-2024-2025.pdf'),
    },
  },
  {
    title: 'Өндірістік кеңес: сценарий және хаттамалар',
    kind: 'Кеңес',
    files: { '2026–2027': d('councils/production-council-2026-2027.pdf') },
  },
  {
    title: 'Қамқоршылық кеңестің жылдық жұмыс жоспары және хаттамалары',
    kind: 'Кеңес',
    files: { '2025–2026': d('councils/trustee-council-plan-2025-2026.pdf') },
  },
  {
    title: 'Педагогикалық әдеп кеңесі: №1 отырыс баяндамасы',
    kind: 'Әдеп',
    files: { '2026–2027': d('councils/ethics-council-2026-2027.pdf') },
  },
  {
    title: 'Балалардың даму диагностикасы: бастапқы (жиынтық)',
    kind: 'Excel',
    files: { always: d('diagnostics/diagnostics-initial.xlsx') },
  },
  {
    title: 'Балалардың даму диагностикасы: 2026–2027 оқу жылы (балалардың аты-жөнінсіз)',
    kind: 'Excel',
    files: { always: d('diagnostics/diagnostics-2026-2027.xlsx') },
  },
  {
    title: 'Медициналық қызметке лицензия',
    kind: 'Лицензия',
    files: { always: d('official/license-medical.pdf') },
  },
  {
    title: 'Заңды тұлғаны мемлекеттік тіркеу туралы анықтама',
    kind: 'Тіркеу',
    files: { always: d('official/registration-certificate.pdf') },
  },
  {
    title: 'Санитариялық-эпидемиологиялық қорытынды',
    kind: 'СЭС',
    files: { always: d('official/ses-conclusion.pdf') },
  },
];
