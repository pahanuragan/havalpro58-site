import {
  BadgePercent,
  Banknote,
  Blocks,
  Camera,
  Car,
  CircleGauge,
  Gauge,
  MessageCircle,
  Monitor,
  Percent,
  Phone,
  Route,
  ShieldCheck,
  Snowflake,
  Timer,
  Trophy,
  Truck,
  Wrench
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ModelSlug = "h3" | "h5" | "h7" | "h9";

export type VideoItem = {
  title: string;
  time: string;
  localVideoUrl?: string;
  embedUrl?: string;
  previewImage?: string;
};

export const phone = "8 965 639 74 99";
export const address = "г. Пенза, ул. Окружная, 3Д";
export const maxUrl = "https://max.ru/u/f9LHodD0cOJovSD3t-HMgZAq0Nnz1gfjUTnAtbQcahAkXvswyUJj3kE9ZA8";
export const telegramUrl = "https://t.me/pahanuragan";

export const models = [
  {
    slug: "h3",
    name: "HAVAL H3",
    short: "H3",
    price: "2 499 000 ₽",
    subtitle: "Городской кроссовер повышенной проходимости",
    image: "/h3-mag.png",
    heroImage: "/h3-mag.png",
    reviewUrl: "https://rutube.ru/play/embed/57f8c82f5ce6d12a30772a7485d718ca"
  },
  {
    slug: "h5",
    name: "HAVAL H5",
    short: "H5",
    price: "4 049 000 ₽",
    subtitle: "Настоящий рамный внедорожник",
    image: "/h5-mag.png",
    heroImage: "/h5-mag.png",
    reviewUrl: "https://rutube.ru/play/embed/430313ce259fb20da9fb682b3868d6ac"
  },
  {
    slug: "h7",
    name: "HAVAL H7",
    short: "H7",
    price: "3 999 000 ₽",
    subtitle: "Технологичный кроссовер для приключений",
    image: "/h7-mag.png",
    heroImage: "/h7-mag.png",
    reviewUrl: "https://rutube.ru/play/embed/3c257546cac4030af1987788445d95ca"
  },
  {
    slug: "h9",
    name: "HAVAL H9",
    short: "H9",
    price: "4 699 000 ₽",
    subtitle: "Флагманский рамный внедорожник",
    image: "/h9-mag.png",
    heroImage: "/h9-mag.png",
    reviewUrl: "https://rutube.ru/play/embed/6a89270cf634931e748a41f3cf909f7a"
  }
] as const;

type ModelFeature = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export const modelFeatureItems: Record<ModelSlug, ModelFeature[]> = {
  h3: [
    { title: "Робот 7DCT", text: "мокрое сцепление, быстрые и плавные переключения", icon: Route },
    { title: "Клиренс 196 мм", text: "бордюры, грунтовки и зимние дороги", icon: Gauge },
    { title: "Цифровой кокпит", text: "приборная панель 12,3\" + мультимедиа 12,3\"", icon: Monitor },
    { title: "Двухзонный климат", text: "комфорт для водителя и пассажира", icon: Snowflake },
    { title: "Багажник 493 л", text: "один из самых вместительных в классе", icon: Car }
  ],
  h5: [
    { title: "8-ступенчатый автомат", text: "классическая надежность и высокий ресурс", icon: Route },
    { title: "Рамная конструкция", text: "основа для бездорожья и буксировки", icon: Blocks },
    { title: "Понижающая передача", text: "для сложных внедорожных условий", icon: Wrench },
    { title: "Багажник до 2116 л", text: "пространство для путешествий и работы", icon: Car },
    { title: "База 3140 мм", text: "просторный салон и комфорт на трассе", icon: Gauge }
  ],
  h7: [
    { title: "231 л.с. и 380 Нм", text: "самый мощный двигатель в H-серии", icon: Gauge },
    { title: "7 режимов движения", text: "снег, песок, грязь, гравий и другие", icon: CircleGauge },
    { title: "Блокировка дифференциала", text: "помогает там, где кроссовер сдаётся", icon: Wrench },
    { title: "Экран 14,6\"", text: "один из крупнейших в классе", icon: Monitor },
    { title: "Камера 540°", text: "прозрачный капот для бездорожья и парковки", icon: Camera }
  ],
  h9: [
    { title: "8-ступенчатый автомат", text: "гидромеханика, комфорт и надежность", icon: Route },
    { title: "7-местный салон", text: "большой семейный внедорожник", icon: Car },
    { title: "Блокировки дифференциалов", text: "серьезный внедорожный арсенал", icon: Wrench },
    { title: "Буксировка до 2500 кг", text: "для катеров, квадроциклов и автодомов", icon: Truck },
    { title: "Премиальное оснащение", text: "вентиляция, массаж, панорама и сабвуфер", icon: ShieldCheck }
  ]
};

const sharedVideoItems: VideoItem[] = [
  { title: "Круговой обзор 540 градусов", time: "0:30", localVideoUrl: "/540.mp4" },
  { title: "Голосовое управление", time: "0:30", localVideoUrl: "/voice-control.mp4" },
  { title: "Режимы движения", time: "0:30", localVideoUrl: "/drive-modes.mp4" },
  { title: "Автоматическая парковка одним нажатием кнопки", time: "0:30", localVideoUrl: "/auto-parking.mp4" },
  { title: "HAVAL H7 REC", time: "0:45", localVideoUrl: "/h7rec.mp4" }
];

export const videoItemsByModel: Record<ModelSlug, VideoItem[]> = {
  h3: [
    ...sharedVideoItems,
    { title: "Тест-драйв HAVAL H3", time: "0:30", localVideoUrl: "/540.mp4" }
  ],
  h5: [
    { title: "HAVAL H5 Product Film", time: "1:00", localVideoUrl: "/HAVAL H5_master for web.mp4" },
    ...sharedVideoItems
  ],
  h7: [
    { title: "HAVAL H7 Product Film", time: "1:03", localVideoUrl: "/HAVAL H7 Product film Titles 63mb.mp4" },
    ...sharedVideoItems
  ],
  h9: [
    { title: "HAVAL H9 Product Film", time: "1:00", localVideoUrl: "/h264_H9_FINAL_2 (2).mp4" },
    ...sharedVideoItems
  ]
};

export const benefits = [
  { title: "Выгода до 300 000 ₽", text: "по программам трейд-ин и кредит", icon: Trophy },
  { title: "Кредит от 0,01%", text: "первый взнос от 0 ₽", icon: Percent },
  { title: "Одобрение 95%", text: "решение по кредиту за 15 минут", icon: BadgePercent },
  { title: "Тест-драйв сегодня", text: "запишитесь онлайн за 1 минуту", icon: Car },
  { title: "Гарантия 5 лет", text: "или 150 000 км на автомобиль", icon: ShieldCheck }
];

export const navLinks = [
  { href: "/h3", label: "Модели" },
  { href: "/benefits", label: "Выгоды" },
  { href: "/credit", label: "Кредит" },
  { href: "/trade-in", label: "Trade-in" },
  { href: "/contacts", label: "Контакты" }
];

export const pages = {
  credit: {
    title: "Кредит и рассрочка",
    lead: "Подберем программу под ваш бюджет: минимальный платеж, досрочное погашение, первый взнос от 0 ₽.",
    items: [
      { title: "Кредит от 0,01%", text: "расчет платежа по телефону или в мессенджере", icon: Banknote },
      { title: "Рассрочка", text: "варианты с комфортным ежемесячным платежом", icon: Timer },
      { title: "Быстрое решение", text: "заявка в банки-партнеры за 15 минут", icon: MessageCircle }
    ]
  },
  "trade-in": {
    title: "Trade-in",
    lead: "Оценим ваш автомобиль, зафиксируем выгоду и зачтем стоимость в покупку нового HAVAL.",
    items: [
      { title: "Оценка онлайн", text: "предварительная стоимость по фото и описанию", icon: Car },
      { title: "Выгода при обмене", text: "дополнительные условия на новые модели", icon: BadgePercent },
      { title: "Чистая сделка", text: "поможем с документами и переоформлением", icon: ShieldCheck }
    ]
  },
  "test-drive": {
    title: "Тест-драйв",
    lead: "Запишитесь на удобное время и проверьте управляемость, обзор, динамику и электронные ассистенты.",
    items: [
      { title: "Любая модель", text: "H3, H5, H7 или H9 на выбор", icon: Car },
      { title: "Маршрут рядом", text: "городской сценарий и спокойная проверка функций", icon: Route },
      { title: "Консультация", text: "эксперт ответит на вопросы до и после поездки", icon: MessageCircle }
    ]
  },
  contacts: {
    title: "Контакты",
    lead: `${address}. Звоните ${phone} или пишите в мессенджеры, чтобы получить расчет и наличие.`,
    items: [
      { title: "Адрес", text: address, icon: Route },
      { title: "Телефон", text: phone, icon: Phone },
      { title: "Мессенджеры", text: "Telegram и MAX", icon: MessageCircle }
    ]
  }
};


