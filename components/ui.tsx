import Link from "next/link";
import { MessageCircle, Phone, Send } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { maxUrl, telegramUrl } from "@/lib/site-data";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "red" | "blue" | "ghost";
  icon?: ComponentType<{ className?: string }>;
  external?: boolean;
};

export function ActionButton({ href, children, variant = "red", icon: Icon = MessageCircle, external = false }: ButtonProps) {
  const styles = {
    red: "border-blue-600 bg-blue-600 text-white hover:bg-blue-700",
    blue: "border-slate-200 bg-white text-blue-700 hover:border-blue-300 hover:bg-blue-50",
    ghost: "border-slate-200 bg-white text-slate-950 hover:border-blue-300 hover:bg-blue-50"
  };

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md border px-5 text-sm font-bold transition ${styles[variant]}`}
    >
      <Icon className="h-4 w-4" />
      {children}
    </Link>
  );
}

export function ContactButtons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:flex">
      <ActionButton href={maxUrl} external>
        Написать в MAX
      </ActionButton>
      <ActionButton href={telegramUrl} variant="blue" icon={Send} external>
        Написать в Telegram
      </ActionButton>
      <ActionButton href="tel:+79656397499" variant="ghost" icon={Phone}>
        Позвонить
      </ActionButton>
      <ActionButton href="/credit" variant="ghost">
        Рассчитать платеж
      </ActionButton>
    </div>
  );
}

type CarPlaceholderProps = {
  shade?: string;
  compact?: boolean;
  label?: string;
};

export function CarPlaceholder({ shade = "from-slate-200 via-white to-zinc-500", compact, label }: CarPlaceholderProps) {
  return (
    <div className={`placeholder-car ${compact ? "min-h-[108px]" : "min-h-[230px]"} w-full`}>
      <div className={`absolute inset-x-[6%] bottom-[16%] h-[42%] rounded-[26px] bg-gradient-to-r ${shade} opacity-90 blur-[1px]`} />
      <div className="wheel wheel-left" />
      <div className="wheel wheel-right" />
      {label ? (
        <div className="absolute bottom-[24%] left-1/2 z-10 -translate-x-1/2 rounded-sm bg-white px-4 py-1 text-xs font-black text-carbon">
          {label}
        </div>
      ) : null}
    </div>
  );
}

type SectionProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ title, children, className = "" }: SectionProps) {
  return (
    <section className={`border-t border-slate-200 px-5 py-8 md:px-14 md:py-10 ${className}`}>
      <h2 className="mb-6 text-3xl font-black tracking-tight md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}
