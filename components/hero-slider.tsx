"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { LightboxImage } from "./lightbox-image";

export type HeroSlide =
  | {
      type: "image";
      src: string;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      title: string;
    };

type HeroSliderProps = {
  slides: HeroSlide[];
  alt: string;
  priority?: boolean;
};

export function HeroSlider({ slides, alt, priority = false }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  const showPrevious = () => {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === slides.length - 1 ? 0 : current + 1));
  };

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden lg:min-h-[520px]">
      {activeSlide?.type === "video" ? (
        <div className="relative h-full w-full">
          <video
            className="h-full w-full object-contain object-right-bottom"
            src={activeSlide.src}
            poster={activeSlide.poster}
            controls
            preload="none"
            playsInline
          />
          <div className="absolute left-4 top-4 rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-slate-950 shadow">
            {activeSlide.title}
          </div>
        </div>
      ) : (
        <LightboxImage
          src={activeSlide?.src ?? ""}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-contain object-right-bottom"
        />
      )}

      <button
        type="button"
        aria-label="Предыдущее фото"
        onClick={showPrevious}
        className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-950 shadow-lg backdrop-blur transition hover:border-blue-300 hover:text-blue-600"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        type="button"
        aria-label="Следующее фото"
        onClick={showNext}
        className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-950 shadow-lg backdrop-blur transition hover:border-blue-300 hover:text-blue-600"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-white/80 px-3 py-2 shadow-md backdrop-blur">
        {slides.map((slide, index) => (
          <button
            key={`${slide.type}-${slide.src}`}
            type="button"
            aria-label={slide.type === "video" ? `Показать видео ${index + 1}` : `Показать фото ${index + 1}`}
            onClick={() => setActiveIndex(index)}
            className={`h-2.5 w-2.5 rounded-full transition ${index === activeIndex ? "bg-blue-600" : "bg-slate-300 hover:bg-slate-400"}`}
          />
        ))}
      </div>
    </div>
  );
}

