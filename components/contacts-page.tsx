import { Car, MapPin, MessageCircle, Navigation, Phone, Send, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import { address, maxUrl, phone, telegramUrl } from "@/lib/site-data";
import { SiteFrame } from "./site-frame";

const mapQuery = encodeURIComponent("Пенза, улица Окружная, 3Д");
const mapUrl = `https://yandex.ru/map-widget/v1/?text=${mapQuery}&z=16`;
const routeUrl = `https://yandex.ru/maps/?text=${mapQuery}`;

const visitItems = [
  { title: "Посмотрите автомобили вживую", icon: Car },
  { title: "Посидите в салоне и оцените посадку", icon: Sparkles },
  { title: "Проедем тест-драйв по удобному маршруту", icon: Navigation },
  { title: "Почувствуйте комфорт, шумоизоляцию и технологии", icon: Volume2 },
  { title: "Разберем безопасность и комплектации", icon: ShieldCheck }
];

export function ContactsPage() {
  return (
    <SiteFrame>
      <section className="px-5 py-12 md:px-14 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Контакты HAVAL PRO</p>
            <h1 className="mt-4 text-5xl font-black leading-none tracking-tight text-slate-950 md:text-7xl">Свяжитесь со мной</h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700">
              По любым вопросам обращайтесь, пишите в мессенджеры или приезжайте в дилерский центр. Покажу автомобили вживую, помогу сравнить модели, рассчитаю платеж и подберу выгодные условия покупки.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50" href="tel:+79656397499">
                <Phone className="h-9 w-9 text-blue-600" />
                <p className="mt-4 text-sm font-bold text-slate-500">Телефон</p>
                <p className="mt-1 text-xl font-black text-slate-950">{phone}</p>
              </a>

              <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50" href={telegramUrl} target="_blank" rel="noreferrer">
                <Send className="h-9 w-9 text-blue-600" />
                <p className="mt-4 text-sm font-bold text-slate-500">Telegram</p>
                <p className="mt-1 text-xl font-black text-slate-950">@pahanuragan</p>
              </a>

              <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50" href={maxUrl} target="_blank" rel="noreferrer">
                <MessageCircle className="h-9 w-9 text-blue-600" />
                <p className="mt-4 text-sm font-bold text-slate-500">MAX</p>
                <p className="mt-1 text-xl font-black text-slate-950">Написать в MAX</p>
              </a>

              <a className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:bg-blue-50" href={routeUrl} target="_blank" rel="noreferrer">
                <MapPin className="h-9 w-9 text-blue-600" />
                <p className="mt-4 text-sm font-bold text-slate-500">Адрес</p>
                <p className="mt-1 text-xl font-black text-slate-950">{address}</p>
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-2xl font-black text-slate-950">Приезжайте познакомиться с HAVAL</h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              На месте можно спокойно посмотреть автомобили, открыть багажник, сесть за руль, оценить материалы салона, обзорность, мультимедиа, уровень комфорта и записаться на тест-драйв.
            </p>
            <div className="mt-6 grid gap-3">
              {visitItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
                    <Icon className="h-6 w-6 shrink-0 text-blue-600" />
                    <span className="font-semibold text-slate-800">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-10 md:px-14">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">Как добраться</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 md:text-5xl">Мы на Яндекс.Картах</h2>
          </div>
          <a
            href={routeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-blue-600 px-5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <Navigation className="h-4 w-4" />
            Построить маршрут
          </a>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <iframe
            src={mapUrl}
            title="HAVAL PRO на Яндекс.Картах"
            className="h-[520px] w-full"
            style={{ border: 0 }}
            allowFullScreen
          />
        </div>
      </section>
    </SiteFrame>
  );
}
