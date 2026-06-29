"use client";

import Image from "next/image";
import Link from "next/link";
import { Circle } from "lucide-react";
import { useState } from "react";
import { benefits, maxUrl, modelFeatureItems, models, telegramUrl, videoItemsByModel, type ModelSlug } from "@/lib/site-data";
import { HeroSlider, type HeroSlide } from "./hero-slider";
import { LazyVideoCard } from "./lazy-video-card";
import { LightboxImage } from "./lightbox-image";
import { ActionButton, ContactButtons, Section } from "./ui";

const heroSlidesByModel: Record<ModelSlug, HeroSlide[]> = {
  h3: [
    { type: "image", src: "/h3-mag.png" },
    { type: "image", src: "/11.png" },
    { type: "image", src: "/h3-slide-22.png" },
    { type: "image", src: "/h3-slide-1.png" },
    { type: "image", src: "/h3-slide-3.png" },
    { type: "image", src: "/h3-slide-5.png" }
  ],
  h5: [
    { type: "image", src: "/h5-mag.png" },
    { type: "video", src: "/HAVAL H5_master for web.mp4", poster: "/h5-mag.png", title: "HAVAL H5 Product Film" },
    { type: "image", src: "/h5-k2.png" },
    { type: "image", src: "/h5-slide.png" },
    { type: "image", src: "/h5-k.png" }
  ],
  h7: [
    { type: "image", src: "/h7-mag.png" },
    { type: "video", src: "/HAVAL H7 Product film Titles 63mb.mp4", poster: "/h7-mag.png", title: "HAVAL H7 Product Film" },
    { type: "image", src: "/h7 11.png" },
    { type: "image", src: "/h7 22.png" },
    { type: "image", src: "/h7.1.png" },
    { type: "image", src: "/h7.2.png" },
    { type: "image", src: "/h7.3.png" }
  ],
  h9: [
    { type: "image", src: "/h9-mag.png" },
    { type: "video", src: "/h264_H9_FINAL_2 (2).mp4", poster: "/h9-mag.png", title: "HAVAL H9 Product Film" },
    { type: "image", src: "/h9.1.png" },
    { type: "image", src: "/h9 11.png" },
    { type: "image", src: "/h9 22.png" },
    { type: "image", src: "/h9-k2.png" }
  ]
};

export function Hero({ slug = "h3" }: { slug?: string }) {
  const model = models.find((item) => item.slug === slug) ?? models[0];
  const heroSlides = heroSlidesByModel[model.slug];

  return (
    <section className="relative px-5 pb-8 md:px-14 md:pb-10">
      <div className="hero-surface relative overflow-hidden rounded-b-xl border border-t-0 border-slate-200">
        <div className="grid min-h-[560px] items-center gap-6 px-5 py-10 md:px-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="relative z-10">
            <h1 className="text-6xl font-black uppercase leading-none tracking-tight text-slate-950 md:text-8xl">
              HAVAL <span className="text-blue-600">{model.short}</span>
            </h1>
            <p className="mt-6 max-w-xl text-2xl font-semibold uppercase leading-tight text-slate-950 md:text-3xl">
              {model.subtitle}
            </p>
            <div className="mt-8 text-2xl text-slate-950">
              от <span className="text-5xl font-black text-blue-600">{model.price}</span>
            </div>
            <p className="mt-3 text-2xl text-slate-950">
              Кредит от <span className="font-black text-blue-600">0,01%</span>
            </p>
            <div className="mt-8">
              <ContactButtons />
            </div>
          </div>
          {heroSlides ? (
            <HeroSlider slides={heroSlides} alt={model.name} priority={model.slug === "h3"} />
          ) : (
            <div className="relative min-h-[320px] lg:min-h-[520px]">
              <LightboxImage
                src={model.heroImage}
                alt={model.name}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain object-right-bottom"
              />
            </div>
          )}
        </div>
      </div>
      <FeatureStrip slug={model.slug} />
    </section>
  );
}

export function FeatureStrip({ slug = "h3" }: { slug?: ModelSlug }) {
  const featureItems = modelFeatureItems[slug] ?? modelFeatureItems.h3;

  return (
    <div className="relative z-10 mt-6">
      <div className="grid gap-0 overflow-hidden rounded-lg border border-slate-200 bg-white md:grid-cols-5">
        {featureItems.map((item) => {
          const Icon = item.icon ?? Circle;

          return (
            <div key={item.title} className="flex min-h-24 items-center gap-4 border-slate-200 px-5 py-4 md:border-r last:md:border-r-0">
              <Icon className="h-8 w-8 shrink-0 text-blue-600" />
              <div>
                <p className="font-black text-slate-950">{item.title}</p>
                <p className="mt-1 text-sm leading-snug text-slate-600">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ModelsSection() {
  return (
    <Section title="Модельный ряд HAVAL">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {models.map((model, index) => (
          <Link
            key={model.slug}
            href={`/${model.slug}`}
            className={`card-hover glass-panel rounded-lg p-5 ${index === 0 ? "border-blue-600" : ""}`}
          >
            <div className="relative aspect-[16/10]">
              <Image src={model.image} alt={model.name} fill sizes="(max-width: 1280px) 50vw, 25vw" className="object-contain" />
            </div>
            <h3 className="mt-3 text-3xl font-black text-slate-950">{model.short}</h3>
            <p className="mt-1 font-semibold text-slate-700">от {model.price}</p>
            <p className="mt-4 text-sm font-semibold text-slate-950">Подробнее →</p>
          </Link>
        ))}
      </div>
      <div className="hidden">
        <ActionButton href="/h3" variant="ghost">
          Сравнить модели
        </ActionButton>
      </div>
    </Section>
  );
}

export function VideoSection({ modelSlug = "h3", title = "Видеообзор HAVAL H3" }: { modelSlug?: string; title?: string }) {
  const model = models.find((item) => item.slug === modelSlug) ?? models[0];
  const [isExpanded, setIsExpanded] = useState(false);
  const allVideos = videoItemsByModel[model.slug] ?? videoItemsByModel.h3;
  const visibleVideos = isExpanded ? allVideos : allVideos.slice(0, 6);
  const hiddenVideosCount = Math.max(allVideos.length - 6, 0);

  return (
    <Section title={title}>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        <LazyVideoCard title={`Полный обзор ${model.name}`} time="12:45" embedUrl={model.reviewUrl} previewImage={model.heroImage} large />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleVideos.map((video) => (
            <LazyVideoCard
              key={`${video.title}-${video.localVideoUrl ?? video.embedUrl}`}
              title={video.title}
              time={video.time}
              embedUrl={video.embedUrl}
              localVideoUrl={video.localVideoUrl}
              previewImage={video.previewImage ?? model.heroImage}
            />
          ))}
        </div>
      </div>
      {hiddenVideosCount > 0 ? (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-200 bg-white px-5 text-sm font-bold text-slate-950 transition hover:border-blue-300 hover:bg-blue-50"
          >
            {isExpanded ? "Скрыть видео" : `Смотреть все видео (${hiddenVideosCount})`}
          </button>
        </div>
      ) : null}
    </Section>
  );
}

export function BenefitsSection() {
  return (
    <Section title="Выгоды для вас">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {benefits.map((item) => {
          const Icon = item.icon ?? Circle;

          return (
            <div key={item.title} className="glass-panel rounded-lg p-5">
              <Icon className="mb-4 h-9 w-9 text-blue-600" />
              <h3 className="font-black text-slate-950">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function ConsultantSection() {
  return (
    <section className="border-t border-slate-200 px-5 py-8 md:px-14">
      <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50 px-5 py-7 md:px-8">
        <div className="relative z-10 grid items-end gap-8 md:grid-cols-[1fr_0.72fr]">
          <div>
            <h2 className="max-w-2xl text-3xl font-black leading-tight text-slate-950 md:text-4xl">
              Получите персональное предложение и расчет платежа от Павла
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              Отвечу на все вопросы и подберу лучшие условия именно для вас
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionButton href={maxUrl} external>
                Написать в MAX
              </ActionButton>
              <ActionButton href={telegramUrl} variant="blue" external>
                Написать в Telegram
              </ActionButton>
            </div>
          </div>
          <div className="relative min-h-[250px]">
            <div className="absolute bottom-0 right-0 h-64 w-64 overflow-hidden rounded-lg md:h-80 md:w-80">
              <LightboxImage
                src="/pavel.png"
                alt="Павел Разумов, эксперт HAVAL PRO"
                fill
                sizes="(max-width: 768px) 256px, 320px"
                className="object-contain object-bottom"
              />
            </div>
            <div className="absolute bottom-4 left-2 md:left-8">
              <p className="font-black text-slate-950">Павел Разумов</p>
              <p className="text-sm text-slate-600">Эксперт HAVAL PRO</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

