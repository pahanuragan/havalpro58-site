"use client";

import Image, { type ImageProps } from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

type LightboxImageProps = ImageProps & {
  wrapperClassName?: string;
};

export function LightboxImage({ className, wrapperClassName = "", alt, ...props }: LightboxImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`block h-full w-full cursor-zoom-in overflow-hidden ${wrapperClassName}`}
        aria-label={`Увеличить изображение: ${alt}`}
      >
        <Image {...props} alt={alt} className={className} />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[100] bg-slate-950/92 p-4 md:p-8" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Закрыть изображение"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative mx-auto flex h-full max-w-7xl items-center justify-center">
            <div className="relative h-full w-full max-h-[90vh]">
              <Image
                {...props}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain"
                onClick={(event) => event.stopPropagation()}
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}


