export interface WebCase {
  id: string;
  name: string;
  niche: string;
  region: string;
  domain: string;
  href: string;
  image: string;
  width: number;
  height: number;
  summary: string;
  highlights: readonly string[];
  featured?: boolean;
}

export interface AutoProduct {
  id: string;
  name: string;
  format: string;
  href: string;
  cta: string;
  image: string;
  width: number;
  height: number;
  mobile: boolean;
  summary: string;
  metricaGoal: "web_demo_open" | "product_telegram_open";
}

export interface CatalogSource {
  id: string;
  region: string;
  sources: string;
  description: string;
}

export interface NicheProject {
  id: string;
  name: string;
  niche: string;
  kind: "web" | "telegram";
  formatLabel: string;
  domain: string;
  href: string;
  image: string;
  width: number;
  height: number;
  summary: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ClientReview {
  project: string;
  category: string;
  quote: string;
  href?: string;
  voice?: boolean;
}

export const CONTACT_PHONE = "0105779964";
export const CONTACT_PHONE_DISPLAY = "+82 10-5779-964";
export const WHATSAPP_NUMBER = "+77755215309";
export const WHATSAPP_CONTACT = "https://api.whatsapp.com/send/?phone=77755215309&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21+%D0%A5%D0%BE%D1%87%D1%83+%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C+%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82+%D0%B4%D0%BB%D1%8F+%D0%B1%D0%B8%D0%B7%D0%BD%D0%B5%D1%81%D0%B0+%D0%B8+%D0%BF%D0%BE%D0%BD%D1%8F%D1%82%D1%8C%2C+%D1%87%D1%82%D0%BE+%D0%BC%D0%BE%D0%B6%D0%BD%D0%BE+%D0%B7%D0%B0%D0%BF%D1%83%D1%81%D1%82%D0%B8%D1%82%D1%8C+%D1%87%D0%B5%D1%80%D0%B5%D0%B7+AI.&type=phone_number&app_absent=0";
export const TELEGRAM_CONTACT = "https://t.me/koreakim88";
export const TELEGRAM_CHANNEL = "https://t.me/koredigital";
export const INSTAGRAM_CONTACT = "https://www.instagram.com/koredigital88";
export const TIKTOK_CONTACT = "https://www.tiktok.com/@koredigital";
export const MAX_CONTACT = "https://max.ru/u/f9LHodD0cOKCnr10UyUbzIjNh2vRtojgG5SWpmlm8ZwK8PTMi1rUSrWhAq4";

export const automotiveWebCases: readonly WebCase[] = [
  {
    id: "chestnyprigon",
    name: "Честный пригон",
    niche: "Автобизнес · Сайт и каталоги",
    region: "Россия и Беларусь",
    domain: "chestnyprigon.com",
    href: "https://chestnyprigon.com",
    image: "/work/chestnyprigon.png",
    width: 1440,
    height: 900,
    summary:
      "Обширная платформа подбора и доставки автомобилей под ключ из Кореи, Европы и Китая с выбором страны доставки, валюты и сквозной подачей заявок.",
    highlights: ["Каталоги Кореи, Европы и Китая", "Выбор страны и валюты", "Заявки на подбор под ключ"],
    featured: true,
  },
  {
    id: "livitek",
    name: "Livitek Avto",
    niche: "Автобизнес · Платформа",
    region: "Южная Корея",
    domain: "livitek.co.kr",
    href: "https://www.livitek.co.kr",
    image: "/work/livitek.png",
    width: 1440,
    height: 900,
    summary:
      "Платформа автоподбора из Южной Кореи с каталогом более 10 000 автомобилей, детальной фильтрацией, личным кабинетом и условиями для партнёров.",
    highlights: ["10 000+ авто в каталоге", "Личный кабинет клиента", "Раздел для партнёров"],
  },
];

export const automotiveProducts: readonly AutoProduct[] = [
  {
    id: "autoexport-radar",
    name: "AutoExport Radar",
    format: "Telegram-приложение",
    href: "https://t.me/Autoexportradar_bot",
    cta: "Открыть в Telegram",
    image: "/mockups/telegram-clean/autoexport-radar.png",
    width: 354,
    height: 711,
    mobile: true,
    summary:
      "Мониторинг свежих объявлений на корейских площадках по заданным фильтрам: нужные автомобили попадают в поле зрения первыми.",
    metricaGoal: "product_telegram_open",
  },
  {
    id: "autoexport-calculate",
    name: "AutoExport Калькулятор",
    format: "Telegram-приложение",
    href: "https://t.me/autoexportcalculate_bot",
    cta: "Открыть в Telegram",
    image: "/mockups/telegram-clean/autoexport-calculate.png",
    width: 353,
    height: 709,
    mobile: true,
    summary:
      "Расчёт полной стоимости автомобиля и расходов на доставку до РФ в одном интерфейсе с сохранением истории расчётов.",
    metricaGoal: "product_telegram_open",
  },
  {
    id: "autoexport-platform",
    name: "Демо-каталог AutoExport",
    format: "Веб-платформа и Telegram App",
    href: "https://autoexport-showcase.vercel.app",
    cta: "Открыть веб-демо",
    image: "/mockups/autoexport-catalog-desktop.png",
    width: 2786,
    height: 1440,
    mobile: false,
    summary:
      "Готовая витрина каталога под вашим брендом: поиск, фильтры, карточки автомобилей и расчёт стоимости до Владивостока.",
    metricaGoal: "web_demo_open",
  },
];

export const catalogSources: readonly CatalogSource[] = [
  {
    id: "korea",
    region: "Южная Корея",
    sources: "Encar · HeyDealer",
    description: "Легковые автомобили с фотографиями, характеристиками, историей и диагностикой.",
  },
  {
    id: "europe",
    region: "Европа",
    sources: "mobile.de и площадки ЕС",
    description: "Европейские объявления в едином интерфейсе вашего сайта с пересчётом цены.",
  },
  {
    id: "china",
    region: "Китай",
    sources: "Autohome и локальные базы",
    description: "Адаптация китайских каталогов на русский язык: марки, комплектации и фильтры.",
  },
  {
    id: "moto-water",
    region: "Мото- и гидротехника из Кореи",
    sources: "Мотоциклы · Гидроциклы · Техника",
    description: "Подключение разделов мототехники и водной техники с корейских площадок.",
  },
  {
    id: "custom",
    region: "Другие источники по запросу",
    sources: "Аукционы · Поставщики · API",
    description: "Интегрирую дополнительные базы, формулы расчёта и сценарии заявок под ваш бизнес.",
  },
];

export const kimGlowShop = {
  id: "kimglowshop",
  name: "KimGlowShop",
  niche: "Интернет-магазин · Товары из Кореи",
  domain: "kimglowshop.com",
  href: "https://kimglowshop.com",
  image: "/work/kimglowshop.png",
  width: 1440,
  height: 900,
  summary: "Интернет-магазин корейской косметики, витаминов и товаров для дома. Покупатели выбирают товары по брендам и категориям, сохраняют избранное и собирают корзину. Цены указаны в тенге.",
};

export const nicheProjects: readonly NicheProject[] = [
  {
    id: "brils",
    name: "BRILS",
    niche: "Косметика",
    kind: "web",
    formatLabel: "Сайт",
    domain: "brils.kr",
    href: "https://brils.kr",
    image: "/work/brils.jpg",
    width: 1360,
    height: 850,
    summary:
      "Сайт премиального корейского K-Beauty бренда для презентации линейки продукции и привлечения международных оптовых партнёров.",
  },
  {
    id: "homefood",
    name: "HomeFood Korea",
    niche: "Доставка еды",
    kind: "telegram",
    formatLabel: "Telegram-приложение",
    domain: "@homefood_korea_bot",
    href: "https://t.me/homefood_korea_bot",
    image: "/mockups/telegram-clean/homefood.png",
    width: 350,
    height: 711,
    summary:
      "Telegram-приложение для заказа домашней еды: удобное меню с фото, корзина и быстрое оформление доставки прямо в мессенджере.",
  },
  {
    id: "shine-beauty",
    name: "Shine Beauty",
    niche: "Салоны красоты",
    kind: "telegram",
    formatLabel: "Telegram-приложение",
    domain: "@shine_beauty_bot",
    href: "https://t.me/shine_beauty_bot",
    image: "/mockups/telegram-clean/shine-beauty.png",
    width: 351,
    height: 711,
    summary:
      "Telegram-приложение для онлайн-записи в салон красоты: выбор услуги, мастера и свободного окна без звонков администратору.",
  },
  {
    id: "timtour",
    name: "TimTour",
    niche: "Туризм",
    kind: "telegram",
    formatLabel: "Telegram-приложение",
    domain: "@TimTourbot",
    href: "https://t.me/TimTourbot",
    image: "/mockups/telegram-clean/timtour.png",
    width: 356,
    height: 721,
    summary:
      "Telegram-приложение для туристического сервиса: каталог маршрутов, подробные программы туров и бронирование в пару касаний.",
  },
  {
    id: "virazh",
    name: "Автошкола «Вираж»",
    niche: "Обучение и курсы",
    kind: "telegram",
    formatLabel: "Telegram-приложение",
    domain: "@virazh_school_bot",
    href: "https://t.me/virazh_school_bot",
    image: "/mockups/telegram-clean/virazh.png",
    width: 357,
    height: 709,
    summary:
      "Telegram-приложение для учеников автошколы: структура обучения, расписание и быстрый доступ к материалам курса.",
  },
];

export const processSteps: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Разбор задачи и оценка",
    description:
      "Определяем формат запуска — сайт, Telegram-приложение или интеграцию каталога — фиксируем состав работ и сроки.",
  },
  {
    number: "02",
    title: "Прототип и визуальный стиль",
    description:
      "Проектируем структуру экранов и интерфейс под ваш бренд без шаблонных решений и лишних элементов.",
  },
  {
    number: "03",
    title: "Разработка и интеграции",
    description:
      "Собираем быстрый фронтенд, подключаем зарубежные каталоги, калькуляторы, боты и передачу заявок.",
  },
  {
    number: "04",
    title: "Запуск и развитие",
    description:
      "Выводим проект в продакшн, подключаем аналитику и помогаем масштабировать функциональность по мере роста.",
  },
];

export const clientReviews: readonly ClientReview[] = [
  {
    project: "Честный пригон",
    category: "Сайт и каталоги для автобизнеса",
    quote: "Супер, ещё раз спасибо!",
    href: "https://chestnyprigon.com",
    voice: true,
  },
  {
    project: "Честный пригон",
    category: "Голосовой отзыв",
    quote: "",
    href: "https://chestnyprigon.com",
    voice: true,
  },
  {
    project: "TimTour",
    category: "Telegram-приложение для туризма",
    quote: "Жень, я всё посмотрела. Большое спасибо, очень всё круто!",
    href: "https://t.me/TimTourbot",
  },
  {
    project: "BRILS",
    category: "Сайт косметического бренда",
    quote: "Спасибо большое, Евгений!",
    href: "https://brils.kr",
  },
  {
    project: "Студия красоты",
    category: "Telegram-приложение для салона красоты",
    quote: "Спасибо Вам огромное 🙏 Буду Вас рекомендовать!",
    href: "https://t.me/shine_beauty_bot",
  },
  {
    project: "TimTour",
    category: "Перед переносом приложения на бота клиента",
    quote: "Всё отлично. […] Спасибо большое вам!",
    href: "https://t.me/TimTourbot",
  },
  {
    project: "Снежинка",
    category: "Денис · Приложение HomeFood в Telegram",
    quote: "Всё сделано наилучшим образом! Спасибо вам за вашу работу!",
    href: "https://t.me/homefood_korea_bot",
  },
  {
    project: "Отзыв о калькуляторе",
    category: "Обратная связь по промежуточной версии",
    quote: "Логика хорошо, правда цифры неверные, их надо будет потом поправить. А так мне прям нравится.",
  },
];

export const leadDirections = [
  "Сайт под ключ",
  "Telegram-приложение",
  "Интеграция каталога на мой сайт",
  "AutoExport Radar / Калькулятор",
  "Индивидуальный проект",
] as const;
