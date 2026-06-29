import { Phone, Send } from "lucide-react";
import { address, maxUrl, phone, telegramUrl } from "@/lib/site-data";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 px-5 py-10 md:px-14">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr_1fr] md:items-start">
        <div>
          <Logo />
          <p className="mt-4 text-sm font-black uppercase tracking-[0.16em] text-slate-950">
            Автомастер официальный дилер
          </p>
          <p className="mt-8 text-sm text-slate-600">© 2024 HAVAL PRO. Все права защищены.</p>
        </div>

        <p className="mx-auto max-w-2xl text-center text-base font-semibold leading-relaxed text-slate-700">
          Группа компаний «Автомастер» является одним из крупнейших автодилеров Пензенского региона и на протяжении 20 лет занимает лидирующие позиции по продаже автомобилей.
        </p>

        <div className="md:justify-self-end">
          <h3 className="mb-4 font-bold text-slate-950">Контакты</h3>
          <p className="text-slate-700">{address}</p>
          <a href="tel:+79656397499" className="mt-3 flex items-center gap-2 font-bold text-slate-950">
            <Phone className="h-4 w-4" /> {phone}
          </a>
          <div className="mt-4 flex gap-2">
            <a className="grid h-9 w-9 place-items-center rounded-full bg-sky-500 text-white" href={telegramUrl} target="_blank" rel="noreferrer" aria-label="Telegram">
              <Send className="h-4 w-4" />
            </a>
            <a className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-white" href={maxUrl} target="_blank" rel="noreferrer" aria-label="MAX">
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
