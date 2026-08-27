"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { ImageLightbox } from "@/components/image-lightbox";
import { TEAM_PHOTO } from "@/lib/team-photo";

export function Hero() {
  const [open, setOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  function openLightbox(event: React.MouseEvent<HTMLButtonElement>) {
    returnFocusRef.current = event.currentTarget;
    setOpen(true);
  }

  return (
    <section className="relative overflow-hidden bg-[#021810] text-white">
      <div aria-hidden className="field-glow pointer-events-none absolute inset-0 opacity-30" />
      <div
        aria-hidden
        className="yard-lines pointer-events-none absolute inset-0 opacity-[0.06]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-6 lg:py-7">
        <div className="motion-safe:hero-rise flex items-center gap-2.5">
          <BrandLogo size="lg" priority />
          <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.22em] text-[#C8CDD0]">
            Payson Lions Football
          </p>
        </div>

        <h1 className="motion-safe:hero-rise mt-2.5 font-[family-name:var(--font-display)] text-[1.65rem] uppercase leading-[1.05] tracking-tight sm:text-[1.9rem] md:text-4xl lg:mt-3 lg:text-[2.65rem] lg:leading-none lg:whitespace-nowrap xl:text-[2.85rem]">
          <span className="lg:hidden">
            One Town. One Team.
            <br />
            One Pride.
          </span>
          <span className="hidden lg:inline">One Town. One Team. One Pride.</span>
        </h1>

        <div className="metal-edge motion-safe:hero-rise mt-2 h-px w-14 sm:mt-2.5 sm:w-16" />

        <p className="motion-safe:hero-rise mt-2 text-sm text-[#F3F4F4]/90 sm:mt-2.5 sm:text-base lg:whitespace-nowrap">
          Schedules and game-day information for the Payson Lions.
        </p>

        <div className="motion-safe:hero-rise mt-4 overflow-hidden rounded border border-white/10 bg-black/15 sm:mt-5">
          <div className="relative mx-auto aspect-[2/1] w-full max-h-[min(52vw,220px)] sm:max-h-[min(48vw,300px)] lg:max-h-[360px]">
            <Image
              src={TEAM_PHOTO.src}
              alt={TEAM_PHOTO.alt}
              width={TEAM_PHOTO.width}
              height={TEAM_PHOTO.height}
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={85}
              priority
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={openLightbox}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="focus-ring motion-safe:hero-rise mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-white/35 bg-black/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/55 hover:bg-black/40 sm:mt-3.5"
        >
          <Expand size={15} aria-hidden />
          View Full Team Photo
        </button>
      </div>

      <ImageLightbox
        key={open ? "hero-team-photo-open" : "hero-team-photo-closed"}
        open={open}
        onClose={() => setOpen(false)}
        src={TEAM_PHOTO.src}
        alt={TEAM_PHOTO.alt}
        width={TEAM_PHOTO.width}
        height={TEAM_PHOTO.height}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}
