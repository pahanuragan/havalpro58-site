"use client";

import Image from "next/image";
import { Maximize, Play } from "lucide-react";
import { useRef, useState } from "react";

type LazyVideoCardProps = {
  title: string;
  time: string;
  previewImage: string;
  embedUrl?: string;
  localVideoUrl?: string;
  large?: boolean;
};

export function LazyVideoCard({ title, time, previewImage, embedUrl, localVideoUrl, large = false }: LazyVideoCardProps) {
  const [isActive, setIsActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleActivate = async () => {
    setIsActive(true);
  };

  const handleFullscreen = async () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (document.fullscreenElement !== video && video.requestFullscreen) {
      await video.requestFullscreen();
    }
  };

  return (
    <div className={`glass-panel overflow-hidden rounded-lg ${large ? "min-h-[315px]" : ""}`}>
      <div className="relative aspect-video bg-slate-100">
        {isActive ? (
          embedUrl ? (
            <iframe
              src={embedUrl}
              title={title}
              className="absolute inset-0 h-full w-full"
              style={{ border: "none" }}
              allow="clipboard-write; autoplay"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <>
              <video ref={videoRef} className="h-full w-full object-cover" src={localVideoUrl} controls autoPlay preload="metadata" playsInline />
              <button
                type="button"
                onClick={handleFullscreen}
                className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-slate-950/70 text-white transition hover:bg-slate-950"
                aria-label={`Открыть видео на весь экран: ${title}`}
              >
                <Maximize className="h-4 w-4" />
              </button>
            </>
          )
        ) : (
          <button
            type="button"
            onClick={handleActivate}
            className="group absolute inset-0 block h-full w-full overflow-hidden"
            aria-label={`Воспроизвести видео: ${title}`}
          >
            <Image src={previewImage} alt={title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-300 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-blue-600 shadow-lg transition group-hover:scale-105">
                <Play className="h-7 w-7 fill-current" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-left">
              <p className="max-w-[72%] font-bold text-white">{title}</p>
              <p className="text-sm text-white/80">{time}</p>
            </div>
          </button>
        )}
      </div>
      {isActive ? (
        <div className="flex items-center justify-between p-4">
          <p className="font-bold text-slate-950">{title}</p>
          <p className="text-sm text-slate-600">{time}</p>
        </div>
      ) : null}
    </div>
  );
}

