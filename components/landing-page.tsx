import { Circle, LucideIcon } from "lucide-react";
import { ContactButtons } from "./ui";
import { SiteFrame } from "./site-frame";

type LandingPageProps = {
  title: string;
  lead: string;
  items: Array<{
    title: string;
    text: string;
    icon: LucideIcon;
  }>;
};

export function LandingPage({ title, lead, items }: LandingPageProps) {
  return (
    <SiteFrame>
      <section className="noise city-grid px-5 py-12 md:px-14 md:py-16">
        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h1 className="text-5xl font-black leading-none tracking-tight md:text-7xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/76 md:text-2xl">{lead}</p>
            <div className="mt-8">
              <ContactButtons />
            </div>
          </div>
          <div className="glass-panel rounded-lg p-5 md:p-7">
            <div className="grid gap-4">
              {items.map((item) => {
                const Icon = item.icon ?? Circle;

                return (
                  <div key={item.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                    <Icon className="mb-4 h-9 w-9 text-danger" />
                    <h2 className="text-2xl font-black">{item.title}</h2>
                    <p className="mt-2 leading-relaxed text-white/66">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-line px-5 py-8 md:px-14">
        <div className="grid gap-4 md:grid-cols-3">
          <input className="h-14 rounded-md border border-white/14 bg-white/[0.03] px-4 outline-none focus:border-danger" placeholder="Ваше имя" />
          <input className="h-14 rounded-md border border-white/14 bg-white/[0.03] px-4 outline-none focus:border-danger" placeholder="Телефон" />
          <button className="h-14 rounded-md bg-danger px-5 font-black transition hover:bg-red-600">Получить предложение</button>
        </div>
      </section>
    </SiteFrame>
  );
}
