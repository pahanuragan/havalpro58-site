import { Car, Check, Clock3, FileText, HandCoins, KeyRound, SearchCheck, ShieldAlert, TimerReset } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteFrame } from "./site-frame";
import { ContactButtons } from "./ui";

type Stat = {
  title: string;
  icon: LucideIcon;
};

type Section = {
  title: string;
  icon: LucideIcon;
  paragraphs: string[];
  bullets?: string[];
};

const stats: Stat[] = [
  { title: "Оценка за 30 минут", icon: Clock3 },
  { title: "Выгода на новый HAVAL до 200 000 ₽", icon: HandCoins },
  { title: "Допоборудование в подарок от 25 000 ₽ до 214 000 ₽", icon: Check },
  { title: "Оформление документов за 1 день", icon: FileText },
  { title: "Приехали на старом - уехали на новом автомобиле", icon: KeyRound }
];

const sections: Section[] = [
  {
    title: "Обменяйте свой автомобиль за один день",
    icon: TimerReset,
    paragraphs: [
      "Trade-In — это самый быстрый и удобный способ пересесть на новый автомобиль.",
      "Утром вы приезжаете к нам на своем автомобиле, а уже через несколько часов уезжаете домой на новом HAVAL."
    ],
    bullets: [
      "Без объявлений",
      "Без бесконечных звонков",
      "Без встреч с перекупщиками",
      "Без показов автомобиля в любое время дня и ночи",
      "Без риска столкнуться с мошенниками",
      "Без необходимости ждать покупателя неделями или даже месяцами"
    ]
  },
  {
    title: "Принимаем практически любые автомобили",
    icon: Car,
    paragraphs: [
      "Мы рассматриваем автомобили любых марок и моделей.",
      "Наши специалисты проводят профессиональную диагностику, проверяют техническое состояние, юридическую чистоту и оценивают рыночную ликвидность автомобиля.",
      "После оценки вы сразу получаете предложение и можете использовать стоимость вашего автомобиля в качестве первоначального взноса на новый HAVAL."
    ]
  },
  {
    title: "Почему оценка Trade-In отличается от цен на Авито?",
    icon: SearchCheck,
    paragraphs: [
      "Цена в объявлении — это цена, которую хочет получить продавец. Но цена реальной сделки практически всегда ниже.",
      "Покупатели торгуются, автомобиль приходится показывать десяткам людей, многие приезжают просто посмотреть, а некоторые находят малейшие недостатки и требуют дополнительную скидку.",
      "В результате итоговая цена продажи часто оказывается значительно ниже той, которую владелец видел в объявлении."
    ]
  },
  {
    title: "Что учитывается при оценке автомобиля?",
    icon: FileText,
    paragraphs: [
      "При расчете стоимости Trade-In учитывается множество факторов. Если автомобиль пользуется высоким спросом на рынке, его стоимость будет выше. Если модель продается долго и спрос ограничен, это также влияет на итоговую оценку."
    ],
    bullets: [
      "техническое состояние автомобиля",
      "состояние кузова и лакокрасочного покрытия",
      "состояние салона",
      "необходимость подготовки к продаже",
      "предстоящие вложения в ремонт и обслуживание",
      "ликвидность модели на вторичном рынке",
      "рыночный спрос на конкретный автомобиль",
      "возможные риски дальнейшей реализации"
    ]
  },
  {
    title: "Самая большая ошибка — ждать полгода покупателя",
    icon: ShieldAlert,
    paragraphs: [
      "Многие владельцы пытаются продать автомобиль самостоятельно. Проходит месяц, потом второй, потом третий. Цена постепенно снижается, появляется усталость от звонков и показов.",
      "В итоге автомобиль продается дешевле первоначальных ожиданий. Но за это время новый автомобиль может подорожать на сотни тысяч рублей.",
      "В результате владелец теряет гораздо больше денег, чем пытался сэкономить."
    ]
  },
  {
    title: "Главная выгода Trade-In",
    icon: HandCoins,
    paragraphs: [
      "Главная выгода Trade-In — это не только стоимость автомобиля. Главная выгода — это время, удобство и финансовая предсказуемость.",
      "Вы сразу знаете стоимость своего автомобиля, сразу получаете дополнительную выгоду на новый HAVAL, сразу оформляете кредит или рассрочку при необходимости и в этот же день уезжаете на новом автомобиле.",
      "Без ожидания. Без рисков. Без лишних хлопот."
    ]
  }
];

export function TradeInPage() {
  return (
    <SiteFrame>
      <section className="px-5 py-12 md:px-14 md:py-16">
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-white p-6 md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Trade-In HAVAL PRO</p>
          <h1 className="mt-4 max-w-5xl text-5xl font-black leading-none tracking-tight text-slate-950 md:text-7xl">
            Ваш автомобиль — первый взнос за новый HAVAL
          </h1>
          <p className="mt-6 max-w-4xl text-xl leading-relaxed text-slate-700">
            Trade-In — пересядьте на новый HAVAL уже сегодня. Мы оценим ваш автомобиль, оформим документы и поможем уехать на новом автомобиле в тот же день.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                  <Icon className="h-11 w-11 text-blue-600" />
                  <p className="mt-4 font-black leading-snug text-slate-950">{stat.title}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <ContactButtons />
          </div>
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
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="rounded-xl bg-slate-950 p-6 text-white md:p-10">
          <KeyRound className="h-14 w-14 text-blue-400" />
          <h2 className="mt-5 text-3xl font-black md:text-5xl">Узнайте стоимость вашего автомобиля</h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/78">
            Оставьте заявку или приезжайте в дилерский центр HAVAL PRO. Профессионально оценим ваш автомобиль, предложим максимально выгодные условия обмена и поможем пересесть на новый HAVAL уже сегодня.
          </p>
          <div className="mt-7">
            <ContactButtons />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
