import {
  BadgePercent,
  Camera,
  Car,
  Check,
  CircleGauge,
  Cog,
  CreditCard,
  Gem,
  Map,
  Percent,
  ShieldCheck,
  Sparkles,
  Wrench
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteFrame } from "./site-frame";
import { ContactButtons } from "./ui";

type Reason = {
  title: string;
  icon: LucideIcon;
};

type BenefitSection = {
  title: string;
  icon: LucideIcon;
  paragraphs: string[];
  bullets?: string[];
  cards?: Array<{
    title: string;
    text: string;
  }>;
};

const reasons: Reason[] = [
  { title: "Выгода по Trade-In до 200 000 ₽", icon: BadgePercent },
  { title: "Кредиты от 0,01%", icon: CreditCard },
  { title: "Гарантия 5 лет", icon: ShieldCheck },
  { title: "Полный привод", icon: CircleGauge },
  { title: "Камеры 360°/540°", icon: Camera },
  { title: "Полная оцинковка кузова", icon: Wrench },
  { title: "Богатые комплектации уже в базе", icon: Gem },
  { title: "Допоборудование в подарок от 25 000 ₽ до 214 000 ₽", icon: Sparkles }
];

const sections: BenefitSection[] = [
  {
    title: "Доступнее, чем кажется",
    icon: Percent,
    paragraphs: [
      "Покупка нового HAVAL сегодня доступна практически каждому. Мы подберем программу покупки так, чтобы ежемесячный платеж был комфортным именно для вас."
    ],
    bullets: [
      "Выгодные кредитные программы от банков-партнеров",
      "Специальные предложения со ставками от 0,01%",
      "Рассрочка на отдельные модели",
      "Выгодный Trade-In с дополнительной выгодой",
      "Дополнительное оборудование в подарок индивидуально для каждой модели от 25 000 ₽ до 214 000 ₽",
      "Индивидуальные условия для каждого клиента"
    ]
  },
  {
    title: "Полный привод для российских дорог",
    icon: Map,
    paragraphs: [
      "Большинство моделей HAVAL оснащаются современной интеллектуальной системой полного привода. Она самостоятельно распределяет крутящий момент между колесами и помогает уверенно двигаться каждый день."
    ],
    bullets: ["зимой на снегу и льду", "на грунтовых дорогах", "в дождливую погоду", "на легком бездорожье"]
  },
  {
    title: "Надежные трансмиссии мирового уровня",
    icon: Cog,
    paragraphs: ["В автомобилях HAVAL используются современные коробки передач, рассчитанные на длительную эксплуатацию."],
    cards: [
      {
        title: "8-ступенчатый гидромеханический автомат",
        text: "Плавная работа, высокий ресурс и комфорт в любых режимах движения."
      },
      {
        title: "7-ступенчатый робот с двумя мокрыми сцеплениями",
        text: "Быстрые переключения, высокая эффективность и экономия топлива."
      }
    ]
  },
  {
    title: "Ресурсные двигатели",
    icon: CircleGauge,
    paragraphs: [
      "Турбированные двигатели HAVAL созданы с большим запасом прочности.",
      "При своевременном обслуживании многие автомобили успешно проходят сотни тысяч километров без капитального ремонта."
    ]
  },
  {
    title: "Полная оцинковка кузова",
    icon: ShieldCheck,
    paragraphs: [
      "Кузов автомобилей HAVAL имеет антикоррозионную защиту с оцинкованными элементами, включая крышу и наиболее уязвимые зоны.",
      "Это особенно важно для российских условий эксплуатации: снег, реагенты, высокая влажность и перепады температур."
    ]
  },
  {
    title: "Гарантия до 5 лет или 150 000 км",
    icon: Sparkles,
    paragraphs: [
      "Каждый новый HAVAL получает официальную гарантию до 5 лет или 150 000 километров пробега.",
      "Вы покупаете автомобиль с поддержкой официального дилера и заводской гарантией."
    ]
  },
  {
    title: "Максимум технологий уже в базе",
    icon: Camera,
    paragraphs: ["HAVAL предлагает уровень оснащения, который раньше был доступен только в автомобилях премиум-класса."],
    bullets: [
      "камеры кругового обзора 360° и 540°",
      "адаптивный круиз-контроль",
      "контроль слепых зон",
      "удержание в полосе движения",
      "автоматическое экстренное торможение",
      "ассистент парковки",
      "панорамная крыша",
      "вентиляция и подогрев сидений",
      "цифровая приборная панель",
      "мультимедийные дисплеи до 14,6 дюйма",
      "беспроводная зарядка смартфона"
    ]
  },
  {
    title: "Низкая стоимость владения",
    icon: Car,
    paragraphs: ["HAVAL — это не только выгодная покупка, но и разумные расходы в дальнейшем."],
    bullets: [
      "доступные запчасти",
      "развитая дилерская сеть",
      "выгодное обслуживание",
      "высокая ликвидность на вторичном рынке",
      "большой межсервисный ресурс"
    ]
  }
];

export function HavalBenefitsPage() {
  return (
    <SiteFrame>
      <section className="px-5 py-12 md:px-14 md:py-16">
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-white p-6 md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Выгоды HAVAL</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black leading-none tracking-tight text-slate-950 md:text-7xl">
            Почему тысячи россиян выбирают HAVAL?
          </h1>
          <p className="mt-6 max-w-4xl text-xl leading-relaxed text-slate-700">
            HAVAL — один из лидеров среди иностранных автомобильных брендов в России. Это автомобили, которые сочетают современные технологии, высокий уровень комфорта, надежность и доступную стоимость владения.
          </p>
          <div className="mt-8">
            <ContactButtons />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-5xl">7 причин купить HAVAL именно сейчас</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div key={reason.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <Icon className="h-12 w-12 text-blue-600" />
                <h3 className="mt-5 text-xl font-black leading-tight text-slate-950">{reason.title}</h3>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="grid gap-5 lg:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <article key={section.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-blue-50">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-950">{section.title}</h2>
                    <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {section.bullets ? (
                  <div className="mt-5 grid gap-2">
                    {section.bullets.map((bullet) => (
                      <div key={bullet} className="flex gap-3 text-slate-700">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                {section.cards ? (
                  <div className="mt-5 grid gap-3">
                    {section.cards.map((card) => (
                      <div key={card.title} className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                        <h3 className="font-black text-slate-950">{card.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700">{card.text}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="rounded-xl bg-slate-950 p-6 text-white md:p-10">
          <h2 className="text-3xl font-black md:text-5xl">Автомобиль, который выгодно покупать сегодня</h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/78">
            HAVAL — это современный дизайн, высокий уровень безопасности, богатое оснащение, надежность и выгодная цена. Вы получаете автомобиль, который отлично подходит как для города, так и для путешествий.
          </p>
          <div className="mt-7">
            <ContactButtons />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
