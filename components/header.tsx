"use client";

import Link from "next/link";
import { Menu, Phone, Send, X } from "lucide-react";
import { useState } from "react";
import { navLinks, phone, telegramUrl } from "@/lib/site-data";
import { Logo } from "./logo";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1480px] items-center justify-between px-5 md:px-14">
        <Link href="/" aria-label="HAVAL PRO" onClick={() => setIsOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-700 lg:flex">
          {navLinks.map((link) => (
            <Link key={`${link.href}-${link.label}`} href={link.href} className="transition hover:text-blue-600">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:+79656397499" className="text-lg font-bold text-slate-950">
            {phone}
          </a>
          <a className="grid h-9 w-9 place-items-center rounded-full bg-sky-500 text-white" href={telegramUrl} target="_blank" rel="noreferrer" aria-label="Telegram">
            <Send className="h-4 w-4" />
          </a>
          <a className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white" href="tel:+79656397499" aria-label="Позвонить">
            <Phone className="h-4 w-4" />
          </a>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 text-slate-950 lg:hidden"
          aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isOpen ? (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-4 text-base font-semibold text-slate-800">
            {navLinks.map((link) => (
              <Link key={`${link.href}-${link.label}-mobile`} href={link.href} className="transition hover:text-blue-600" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex items-center gap-3">
            <a href="tel:+79656397499" className="text-lg font-bold text-slate-950">
              {phone}
            </a>
            <a className="grid h-9 w-9 place-items-center rounded-full bg-sky-500 text-white" href={telegramUrl} target="_blank" rel="noreferrer" aria-label="Telegram">
              <Send className="h-4 w-4" />
            </a>
            <a className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white" href="tel:+79656397499" aria-label="Позвонить">
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

