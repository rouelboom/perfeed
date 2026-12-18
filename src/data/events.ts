import type { ImageMetadata } from 'astro';
import { effectiveStatus, kalugaDate, type EventStatus } from '../lib/event-status';
export type { EventStatus } from '../lib/event-status';
import actor1 from '../../content/photos/actor1.jpg';
import actor2 from '../../content/photos/actor2.jpg';
import actor3 from '../../content/photos/actor3.jpg';
import movementPortrait from '../../content/photos/photo_2026-07-27 22.52.39.jpeg';
import fieldLogo from '../../content/photos/friend1-field.png';
import beaconLogo from '../../content/photos/friend2-beacon.png';
import wwLogo from '../../content/photos/friend3-ww.png';
import redstarLogo from '../../content/photos/friend4-redstar.png';
import chestnokLogo from '../../content/photos/friend5-chestnok.png';
import pnwLogo from '../../content/photos/friend6-pnw.png';
import sphereLogo from '../../content/photos/friend7-sphere.png';
import fruitsLogo from '../../content/photos/friend8-fruits.png';
import freyLogo from '../../content/photos/friend9-frey.png';
import kitaikaLogo from '../../content/photos/friend10-kitaika.png';
import plamenLogo from '../../content/photos/friend11-plamen.png';
import festLogo from '../../content/photos/friend12-fest.png';
import friend13Logo from '../../content/photos/friend13-1554.png';
import connection from '../assets/images/connection.jpg';
import foilWide from '../assets/images/foil-wide-selective-color.png';
import foilPortrait from '../assets/images/showcase-selective-color.png';
import hero from '../assets/images/hero.jpg';

export type EventType = 'regular_group' | 'open_class' | 'screening' | 'performance' | 'laboratory' | 'talk' | 'jam';

export const eventTypeLabels: Record<EventType, string> = {
  regular_group: 'регулярная группа',
  open_class: 'открытый класс',
  screening: 'просмотр',
  performance: 'показ',
  laboratory: 'лаборатория',
  talk: 'разговор',
  jam: 'джем',
};

export const eventStatusLabels: Record<EventStatus, string> = {
  upcoming: 'скоро',
  open: 'идёт запись',
  closed: 'запись закрыта',
  past: 'Мероприятие завершено',
};

interface EventSession {
  date: string;
  time?: string;
  note?: string;
}

/** Строка прайса: тариф, полная цена и цена для студентов. */
export interface EventPrice {
  label: string;
  amount: number;
  studentAmount?: number;
}

interface EventCommon {
  slug: string;
  title: string;
  type: EventType;
  status: EventStatus;
  /** ISO-дата начала; без неё событие показывается как «скоро». */
  startDate?: string;
  endDate?: string;
  dateLabel?: string;
  time?: string;
  location?: string;
  age?: string;
  capacity?: number;
  prices?: readonly EventPrice[];
  sessions?: readonly EventSession[];
  description: string;
  registrationUrl?: string;
  nextIntakeLabel?: string;
  report?: readonly string[];
  gallery?: readonly { image: ImageMetadata; alt: string }[];
}

/** Событие, страница которого сверстана шаблоном unlimited position. */
interface StandardEvent extends EventCommon {
  page?: undefined;
}

/** Прошедшие события perfeed: страницы сохраняют исходный дизайн и собственную структуру контента. */
interface PerfeedLaboratoryEvent extends EventCommon {
  page: 'perfeed-laboratory';
  perfeed: typeof zolotoLaboratoryContent;
}

interface PerfeedJamEvent extends EventCommon {
  page: 'perfeed-jam';
  perfeed: {
    announcement: {
      opening: string;
      intro: string;
      duration: string;
      roles: readonly (readonly [string, string])[];
      collaboration: string;
      artist: { name: string; bio: readonly string[] };
    };
    images: { hero: ImageMetadata; artist: ImageMetadata };
  };
}

export type SiteEvent = StandardEvent | PerfeedLaboratoryEvent | PerfeedJamEvent;

const zolotoLaboratoryContent = {
  title: 'Золото, а не танец',
  city: 'Калуга',
  age: '18+',
  images: { hero, connection, foilPortrait, movementPortrait },
  about: [
    '[золото, а не танец] — это лаборатория на пересечении танца, перформативных практик и исследования восприятия, которая длится один месяц. Нас интересует внимание как способ обнаружения ценности: в пространстве, в движении, в других людях и в собственном опыте.',
    'Что становится видимым, если смотреть дольше? Может ли танец быть не только формой искусства, но и способом наблюдения, исследования и встречи с миром? Как движение меняет восприятие пространства, времени и самого себя?',
    'Через практики движения, импровизации, наблюдения, работы с пространством и коллективного исследования мы будем искать способы замечать больше, исследовать собственный способ воспринимать и обнаруживать ценность в том, что обычно остается за пределами внимания.',
    'Лаборатория — это не только пространство для индивидуального исследования, но и место встречи. Мы верим, что внимание рождается не только в одиночестве, но и во встрече с другим человеком. Многие открытия становятся возможными именно в совместном внимании: когда появляется возможность видеть не только себя, но и других, разделять время, движение и опыт, замечать различия и находить общее. В мире, где всё чаще не хватает времени на подлинную встречу, мы хотим создать пространство, в котором можно быть вместе, наблюдать, слушать, двигаться и исследовать.',
  ],
  audience: [
    'Лаборатория открыта для всех старше 18 лет — независимо от танцевального опыта, профессии и физической подготовки. Не нужно считать себя «творческим человеком», разбираться в современном танце или уметь двигаться определённым образом.',
    'Мы ждём людей с разными интересами и способами воспринимать мир: танцовщиков, художников, музыкантов, дизайнеров, преподавателей, программистов, предпринимателей, студентов — и всех, кому любопытны движение, музыка, тело, внимание и новый опыт. Эта разность становится частью материала, с которым мы работаем.',
  ],
  audienceBenefits: [
    ['Новый взгляд на тело', 'Исследуете собственные движения, привычки и возможности.'],
    ['Инструменты для творчества', 'Попробуете импровизировать, создавать композиции и выражать идеи через тело.'],
    ['Собственный художественный материал', 'Научитесь работать с личным опытом и наблюдениями.'],
    ['Общий результат', 'Вместе с группой пройдёте путь от исследования до итогового показа.'],
    ['Новые знакомства', 'Станете частью сообщества людей с разным опытом и интересами.'],
  ],
  process: [
    {
      date: '5 сентября — 3 октября',
      title: 'Лаборатория',
      text: 'Двенадцать встреч, в которых внимание, движение, композиция и взаимодействие становятся единым исследованием.',
    },
    {
      date: '3 октября',
      title: 'Открытый показ',
      text: 'Возможность разделить со зрителями путь, пройденный участниками за время лаборатории.',
    },
  ],
  outcomes: [
    'расширит понимание собственного тела, его возможностей, привычек и способов взаимодействия с окружающим миром.',
    'познакомится с практиками современного танца, импровизации, композиции и перформанса в доступном и исследовательском формате.',
    'получит инструменты для работы с вниманием, восприятием, движением и наблюдением, которые сможет использовать как в художественной практике, так и в повседневной жизни.',
    'приобретёт опыт создания художественного материала через движение, пространство, взаимодействие и личное исследование.',
    'познакомится с современными подходами к телу и танцу как способам исследования, мышления и взаимодействия с миром.',
    'сможет по-новому взглянуть на привычный опыт, обнаруживая ценность и потенциал там, где раньше видел лишь обыденность.',
    'получит опыт участия в длительном художественном процессе.',
    'получит опыт коллективного творчества и обратной связи.',
    'примет участие в создании итогового показа.',
    'обретёт новые профессиональные и личные связи внутри локального сообщества.',
  ],
  format: [
    ['5 сентября — 3 октября', 'период лаборатории'],
    ['12 занятий', '1,5–2,5 часа (24 часа практики)'],
    ['3 раза в неделю', 'среда · суббота · воскресенье'],
  ],
  weeks: [
    'Вход в восприятие',
    'Тело и движение',
    'Взаимодействие и композиция',
    'Сборка и перформанс',
  ],
  schedule: [
    ['5 сентября (сб)', '18:00', 'Болдина 87', 'Открытие лаборатории. Пробуждение движения и активация тела через игровые задачи.', 'Настя'],
    ['6 сентября (вс)', '14:00', 'Достоевского 34', 'Работа с восприятием: тело, танец, искусство', 'Саяна'],
    ['9 сентября (ср)', '20:00', 'Кирова 27', 'Партисипаторная лекция «Архитектура тела»', 'Саяна'],
    ['12 сентября (сб)', '18:00', 'Болдина 87', 'Техника современного танца: внимание, опора и качество движения', 'Настя'],
    ['13 сентября (вс)', '14:00', 'Кирова 36', 'Точка входа в танец: импровизация', 'Саяна'],
    ['16 сентября (ср)', '20:00', 'Кирова 27', 'Лекция «Кто смотрит, когда мы смотрим»', 'Настя'],
    ['19 сентября (сб)', '18:00', 'Болдина 87', 'Импровизация и свободное движение', 'Настя'],
    ['20 сентября (вс)', '14:00', 'Достоевского 34', 'Любимые паттерны', 'Саяна'],
    ['23 сентября (ср)', '20:00', 'Кирова 27', 'Работа с объектом и пространством', 'Настя'],
    ['26 сентября (сб)', '18:00', 'Болдина 87', 'Практики взаимодействия: внимание, доверие и совместное движение', 'Настя'],
    ['27 сентября (вс)', '', '', 'Композиция в пространстве (уличная практика)', 'Саяна'],
    ['30 сентября (ср)', '', '', 'Итоговая практика: композиция, сборка и совместное исследование', 'Саяна + Настя'],
    ['3 октября (сб)', '', '', 'Итоговый показ', 'Участники лаборатории'],
  ],
  hosts: [
    {
      name: 'Анастасия Сенокосова',
      image: actor2,
      alt: 'Анастасия Сенокосова',
      bio: [
        'Танц-художница, педагог современного танца, хореограф. Получила профессиональное танцевальное образование на Кипре, обучаясь в международной школе современного танца Pera School of Performing Arts при Girne American University, а также завершила профессиональную танцевальную программу PART Academy / Санкт-Петербургский институт кино и телевидения.',
        'Ранее получила высшее инженерное образование в МГТУ им. Н. Э. Баумана.',
        'В своей практике Анастасия соединяет contemporary dance, свободное движение и импровизацию, исследуя тело и состояния. Она создаёт пространство, где движение возникает из самого тела, а не из формы, где каждый человек может ощутить свободу, присутствие и подлинность движения.',
        'Анастасия работает как независимый педагог, перформер и автор. Участвовала в лабораториях, фестивалях и резиденциях современного танца, среди которых DialogLab, «Танец без ума от себя и от любви», «Художник современного танца на практике», а также международная программа с Raul Martinez (Коста-Рика / Сальвадор).',
        'Обучалась у педагогов и хореографов из Европы, США и Азии, знакомясь с актуальными подходами к современному танцу, импровизации и перформативным практикам.',
        'Вернувшись в Калугу, Анастасия продолжает делиться своей практикой, накопленным опытом и знаниями, развивая авторские проекты.',
      ],
    },
    {
      name: 'Саяна Кузичкина',
      image: actor1,
      alt: 'Саяна Кузичкина',
      bio: [
        'Инициатор современного танца и перформанса в Калуге, танц-художница, хореограф, перформер, создательница инициативной перформативной группы «Поверхностное_Натяжение».',
        'Получила высшее психологическое образование, прошла курс НИУ ВШЭ «Теория и история современного искусства» и обучение в Школе интегрального оздоровления и перцептивной эстетики по программе «Перцептивные техники в телесных практиках».',
        'Обучалась на Летних школах танца Международного центра танца и перформанса ЦЕХ у российских и зарубежных педагогов, среди которых Татьяна Гордеева, Евгений Панкратов, Александр Пепеляев, Jordan Fuchs, Birgit Günzl, Christina Briggs Winslow, Kira Maria Kirsch, Kayvon Pourazar, Mat Voorter и Martin Forsberg.',
        'Участница резиденций для танц-художников КЦ ЗИЛ (2021), резиденции современных художников «Переделкино» (2020) и лаборатории «ВЫВИХ» (2019). Общий танцевальный стаж — 26 лет.',
        'В своей практике исследует интеграцию механизмов игры в танец, использует научный и философский подход в телесной выразительности.',
      ],
    },
  ],
  partners: [
    { logo: beaconLogo, alt: 'Школа «Маяк» — Калуга и рисунок', className: 'partner-logo--mayak' },
    { logo: fieldLogo, alt: '«Простор» — гильдия искусств', className: '' },
    { logo: wwLogo, alt: 'Логотип WW', className: '' },
    { logo: redstarLogo, alt: 'Красная Звезда', className: '' },
    { logo: chestnokLogo, alt: 'Чеснок', className: 'partner-logo--chestnok' },
    { logo: pnwLogo, alt: 'PNW', className: '' },
    { logo: sphereLogo, alt: 'Сфера Практик', className: '' },
    { logo: fruitsLogo, alt: 'Станция Фруктовая', className: '' },
    { logo: freyLogo, alt: 'Из Калуги с любовью', className: '' },
    { logo: kitaikaLogo, alt: 'Китайка', className: '' },
    { logo: plamenLogo, alt: 'Plamen', className: 'partner-logo--plamen' },
    { logo: festLogo, alt: 'Fest Kaluga', className: '' },
    { logo: friend13Logo, alt: '1554', className: '' },
    { name: 'Партнёр 14 — скоро' },
    { name: 'Партнёр 15 — скоро' },
    { name: 'Партнёр 16 — скоро' },
  ],
} as const;

const bolduinaAddress = 'болдина, 87';
const bilibinaAddress = 'билибина, 33';
const bolduinaLocation = `калуга, ${bolduinaAddress}`;

export const events: readonly SiteEvent[] = [
  {
    slug: 'regular-group-2027-01',
    title: 'регулярная группа',
    type: 'regular_group',
    status: 'open',
    startDate: '2027-01-09',
    endDate: '2027-02-04',
    dateLabel: 'старт 9 января',
    location: `калуга, ${bilibinaAddress} (четверг) · ${bolduinaAddress} (суббота)`,
    age: '18+',
    capacity: 12,
    prices: [
      { label: '8 занятий', amount: 10000, studentAmount: 8500 },
      { label: '4 занятия', amount: 5500, studentAmount: 4700 },
      { label: 'разовое занятие', amount: 1500, studentAmount: 1300 },
    ],
    sessions: [
      { date: '2027-01-09', time: '18:00', note: 'первая встреча' },
      { date: '2027-01-14', time: '19:30' },
      { date: '2027-01-16', time: '18:00' },
      { date: '2027-01-21', time: '19:30' },
      { date: '2027-01-23', time: '18:00' },
      { date: '2027-01-28', time: '19:30' },
      { date: '2027-01-30', time: '18:00' },
      { date: '2027-02-04', time: '19:30', note: 'последняя встреча' },
    ],
    description: 'Последовательная работа одним составом. Мы возвращаемся к знакомым принципам, постепенно усложняем задачи и можем глубже работать с техникой, импровизацией, взаимодействием и композицией — тем, как движения складываются в танец.',
    registrationUrl: 'https://forms.yandex.ru/u/6ad9d6d44a052ddb4dc23271/',
  },
  {
    slug: 'open-class-2027-01-06',
    title: 'открытый класс',
    type: 'open_class',
    status: 'open',
    startDate: '2027-01-06',
    dateLabel: '6 января',
    time: '16:00–18:00',
    location: bolduinaLocation,
    age: '18+',
    prices: [{ label: 'за одно занятие', amount: 1500, studentAmount: 1300 }],
    registrationUrl: 'https://forms.yandex.ru/u/6adb9d125057b2465f18030d',
    description: 'Встреча для знакомства с практикой или продолжения работы в разовом формате. Через двигательные задачи будем работать с техникой современного танца и импровизацией.',
  },
  {
    slug: 'screenings',
    title: 'просмотры и разговоры',
    type: 'screening',
    status: 'upcoming',
    description: 'Будем смотреть танцевальные спектакли и перформансы, затем обсуждать увиденное. Дата ближайшей встречи пока не объявлена.',
  },
  {
    slug: 'zoloto-not-dance-2026',
    title: '[золото, а не танец]',
    type: 'laboratory',
    status: 'past',
    startDate: '2026-09-05',
    endDate: '2026-10-03',
    dateLabel: '5 сентября - 3 октября 2026',
    location: 'Калуга',
    age: '18+',
    description: 'Лаборатория современного танца и исследования восприятия в Калуге',
    page: 'perfeed-laboratory',
    perfeed: zolotoLaboratoryContent,
  },
  {
    slug: 'challenge-jam-2026-08-15',
    title: 'Челлендж-джем «Гнозис Текстур»',
    type: 'jam',
    status: 'past',
    startDate: '2026-08-15',
    dateLabel: '15 августа 2026',
    location: 'Билибина 33, 5 этаж',
    description: 'Открытая танцевальная встреча-знакомство с ведущими, атмосферой проекта и совместной практикой движения.',
    page: 'perfeed-jam',
    perfeed: {
      announcement: {
        opening: 'Это первое открывающее событие лаборатории.',
        intro: 'Умопомрачительная практика танца, перформанса и импровизации. Исследуем восприятие во всех его проявлениях.',
        duration: '2 сета × 40 минут',
        roles: [
          ['Исполнитель', 'Ты танцуешь. Для того, чтобы было любопытнее - тебе дадут задачи для импровизации и только ты решаешь, когда во время твоей практики их активировать.'],
          ['Наблюдатель', 'Твоя позиция наблюдения активная. Ты поддерживаешь вниманием то, что происходит в пространстве. После смены сета роли Исполнителя и Наблюдателя меняются.'],
          ['Зритель', 'Ты поддерживаешь участников эмоциями и присутствием, наслаждаешься процессом. Возможно, в другой раз ты будешь готов поделиться своим танцем.'],
        ],
        collaboration: 'Джем прошёл в коллаборации с музыкантом dub a yaga.',
        artist: {
          name: "Аля · dj 'dub a yaga'",
          bio: [
            '"dub a yaga" - Это классическая рейв-история о танцоре, ставшем диджеем. История погружения в атмосферу андеграундных вечеринок и постепенного перехода от танцпола к пульту. История, где человек, знающий толк в "качающем" звуке и ритме изнутри, начинает сам создавать эту магию для других.',
            'В этот вечер "dub a yaga" порадует нас двумя контрастными сетами — каждый со своей особой атмосферой.\nПервый сет — энергичная смесь современного техно и винтажных ритмов отечественной и зарубежной эстрады. Этот микс непременно зарядит энергией и заставит активно двигаться на танцполе.\nВторой сет в стиле псай‑чилл, напротив, создаст атмосферу спокойствия, умиротворения и ритуальной таинственности— в нём можно расслабиться и насладиться танцем.',
          ],
        },
      },
      images: { hero: foilWide, artist: actor3 },
    },
  },
];

const byStartDate = (first: SiteEvent, second: SiteEvent) =>
  (first.startDate ?? '9999').localeCompare(second.startDate ?? '9999');

/** Актуальная программа: всё, что ещё не прошло; события без даты — в конце. */
export const currentEvents = (today = kalugaDate()) => events.filter((event) => effectiveStatus(event, today) !== 'past').sort(byStartDate);

/** Прошедшие события, новые сверху. */
export const pastEvents = (today = kalugaDate()) => events.filter((event) => effectiveStatus(event, today) === 'past').sort((first, second) => byStartDate(second, first));

export const isClass = (event: SiteEvent) => event.type === 'regular_group' || event.type === 'open_class';

export const currentClasses = () => currentEvents().filter(isClass);

export function getEvent<P extends NonNullable<SiteEvent['page']>>(slug: string, page: P) {
  const event = events.find((item): item is Extract<SiteEvent, { page: P }> => item.slug === slug && item.page === page);

  if (!event) {
    throw new Error(`Событие ${slug} не найдено.`);
  }

  return event;
}
