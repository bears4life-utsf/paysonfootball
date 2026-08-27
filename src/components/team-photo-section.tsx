"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";

import { ImageLightbox } from "@/components/image-lightbox";

const TEAM_PHOTO = {
  src: "/images/2026-payson-lions-team.jpg",
  width: 4800,
  height: 2400,
  alt: "2026 Payson Lions football team and coaching staff",
} as const;

export function TeamPhotoSection() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="max-w-3xl">
        <h2
          id={headingId}
          className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-tight text-[#090A0A] sm:text-4xl"
        >
          2026 Payson Lions
        </h2>
        <p className="mt-1.5 text-sm text-[#4f5854] sm:mt-2 sm:text-base">
          The 2026 Payson Lions football team.
        </p>
      </div>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="View full size 2026 Payson Lions team photo"
        className="focus-ring group relative mt-4 block w-full overflow-hidden rounded border border-[#C8CDD0] bg-white text-left shadow-[0_8px_24px_rgba(9,10,10,0.06)] sm:mt-5"
      >
        <span className="relative block aspect-[2/1] w-full overflow-hidden">
          <Image
            src={TEAM_PHOTO.src}
            alt={TEAM_PHOTO.alt}
            width={TEAM_PHOTO.width}
            height={TEAM_PHOTO.height}
            sizes="(max-width: 1152px) 100vw, 1152px"
            quality={85}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.01]"
            priority={false}
          />
        </span>

        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded bg-black/70 px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-[2px] transition group-hover:bg-black/80 sm:bottom-3 sm:right-3 sm:text-sm">
          <Expand size={14} aria-hidden />
          <span className="sm:hidden">Tap to View Full Size</span>
          <span className="hidden sm:inline">View Full Team Photo</span>
        </span>
      </button>

      <ImageLightbox
        key={open ? "team-photo-open" : "team-photo-closed"}
        open={open}
        onClose={() => setOpen(false)}
        src={TEAM_PHOTO.src}
        alt={TEAM_PHOTO.alt}
        width={TEAM_PHOTO.width}
        height={TEAM_PHOTO.height}
        returnFocusRef={triggerRef}
      />
    </section>
  );
}
