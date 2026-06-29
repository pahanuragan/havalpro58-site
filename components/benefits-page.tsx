import {
  BadgePercent,
  Banknote,
  Calculator,
  Check,
  Clock3,
  CreditCard,
  HandCoins,
  Percent,
  ShieldCheck,
  WalletCards
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteFrame } from "./site-frame";
import { LightboxImage } from "./lightbox-image";
import { ContactButtons } from "./ui";

type Benefit = {
  title: string;
  icon: LucideIcon;
};

type Program = {
  title: string;
  downPayment: string;
  description: string;
  amount: string;
  rate: string;
  payment: string;
  note: string;
  image: string;
};

const benefits: Benefit[] = [
  { title: "Выгода по Trade-In до 200 000 р. в зависимости от модели", icon: HandCoins },
  { title: "Процентные ставки от 0,01%", icon: Percent },
  { title: "Одобрение кредита до 95% клиентов", icon: BadgePercent },
  { title: "Предварительное решение за 15 минут", icon: Clock3 },
  { title: "Первоначальный взнос от 0%", icon: WalletCards },
  { title: "Досрочное погашение без штрафов", icon: CreditCard },
  { title: "Никаких навязанных страхований жизни", icon: ShieldCheck },
  { title: "Никаких дополнительных банковских продуктов", icon: Check },
  { title: "Допоборудование в подарок от 25 000 р. до 214 000 р.", icon: Banknote },
  { title: "Индивидуальный подбор программы под ваш бюджет", icon: Calculator }
];

const programs: Program[] = [
  {
    title: "Вариант №1",
    downPayment: "269 900 р.",
    description: "Первоначальный взнос — 10%. Стоимость HAVAL H3 после предоставления выгоды — 2 499 000 р.",
    amount: "2 249 100 р.",
    rate: "13%",
    payment: "44 190 р.",
    note: "Даже при минимальном первоначальном взносе новый современный кроссовер становится доступным уже сегодня.",
    image: "/h3-cr1.png"
  },
  {
    title: "Вариант №2",
    downPayment: "1 079 600 р.",
    description: "Это примерно стоимость новой LADA Granta в начальной комплектации, но вы получаете технологичный кроссовер HAVAL с комфортом другого уровня.",
    amount: "1 499 400 р.",
    rate: "10,9%",
    payment: "27 660 р.",
    note: "Разница в уровне автомобиля огромна, а ежемесячный платеж остается комфортным для большинства семей.",
    image: "/h3-cr2.png"
  },
  {
    title: "Вариант №3",
    downPayment: "1 889 300 р.",
    description: "Первоначальный взнос — 70%. Максимально выгодная программа для клиентов, которые хотят минимизировать переплату.",
    amount: "749 700 р.",
    rate: "0,01%",
    payment: "16 872 р.",
    note: "Фактически это беспроцентная рассрочка с символической процентной ставкой и минимальной переплатой.",
    image: "/h3-cr3.png"
  }
];

const havalReasons = [
  "Гарантию до 5 лет или 150 000 км",
  "Современные технологии безопасности",
  "Полный привод на большинстве моделей",
  "Надежные турбированные двигатели",
  "Современные автоматические трансмиссии",
  "Богатое оснащение уже в базовых комплектациях",
  "Высокую остаточную стоимость автомобиля",
  "Официальное обслуживание у дилера"
];

export function BenefitsPage() {
  return (
    <SiteFrame>
      <section className="px-5 py-12 md:px-14 md:py-16">
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-white p-6 md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Кредит и рассрочка</p>
          <h1 className="mt-4 max-w-5xl text-5xl font-black leading-none tracking-tight text-slate-950 md:text-7xl">Новый HAVAL — доступнее, чем кажется</h1>
          <div className="mt-6 max-w-4xl space-y-4 text-xl leading-relaxed text-slate-700">
            <p>Многие клиенты уверены, что новый современный кроссовер или внедорожник стоит слишком дорого. На практике ежемесячный платеж за новый HAVAL часто оказывается сопоставим с платежом за автомобиль более низкого класса.</p>
            <p>Мы сотрудничаем с ведущими банками России и предлагаем специальные программы кредитования и рассрочки на весь модельный ряд HAVAL.</p>
          </div>
          <div className="mt-8">
            <ContactButtons />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Ваши преимущества</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div key={benefit.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <Icon className="h-10 w-10 text-blue-600" />
                <p className="mt-4 font-black leading-snug text-slate-950">{benefit.title}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Расчеты</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Примеры действующих программ кредитования</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">Все примеры рассчитаны на HAVAL H3 со стоимостью после выгоды 2 499 000 р.</p>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {programs.map((program) => (
            <article key={program.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-black text-slate-950">{program.title}</h3>
              <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 transition hover:border-blue-300">
                <LightboxImage
                  src={program.image}
                  alt={`${program.title} расчет кредита HAVAL H3`}
                  width={900}
                  height={620}
                  className="h-auto max-h-64 w-full object-contain"
                  wrapperClassName="bg-slate-50"
                />
              </div>
              <div className="mt-5 rounded-lg bg-blue-50 p-4">
                <p className="text-sm font-bold text-slate-600">Первоначальный взнос</p>
                <p className="mt-1 text-3xl font-black text-blue-600">{program.downPayment}</p>
              </div>
              <p className="mt-5 leading-relaxed text-slate-700">{program.description}</p>
              <div className="mt-5 grid gap-3 border-t border-slate-200 pt-5">
                <InfoRow label="Сумма кредита" value={program.amount} />
                <InfoRow label="Процентная ставка" value={program.rate} />
                <InfoRow label="Ежемесячный платеж" value={program.payment} strong />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">{program.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Почему HAVAL</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Что вы получаете при покупке</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">HAVAL — это не только выгодная программа покупки, но и современный автомобиль с высоким уровнем безопасности, комфорта и остаточной стоимости.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {havalReasons.map((reason) => (
              <div key={reason} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <span className="font-semibold text-slate-800">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="rounded-xl bg-slate-950 p-6 text-white md:p-10">
          <div className="flex max-w-4xl flex-col gap-5">
            <Banknote className="h-14 w-14 text-blue-400" />
            <h2 className="text-3xl font-black md:text-5xl">Хотите узнать свой платеж?</h2>
            <p className="text-lg leading-relaxed text-white/78">Оставьте заявку, и мы подберем для вас наиболее выгодную программу кредитования, рассчитаем платеж, примем ваш автомобиль в Trade-In и подготовим персональное предложение уже сегодня.</p>
            <ContactButtons />
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-slate-500">*Приведены примеры реальных расчетов. Условия кредитования зависят от выбранного автомобиля, размера первоначального взноса и решения банка. Стоимость полиса КАСКО в примерах не учитывается и рассчитывается индивидуально для каждого клиента.</p>
      </section>
    </SiteFrame>
  );
}

function InfoRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-slate-600">{label}</span>
      <span className={strong ? "text-xl font-black text-blue-600" : "font-black text-slate-950"}>{value}</span>
    </div>
  );
}

