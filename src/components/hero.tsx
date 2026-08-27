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
      {/* Desktop team photo — full team visible, no text overlap */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[26%] right-0 hidden items-end justify-end lg:flex"
      >
        <Image
          src={TEAM_PHOTO.src}
          alt=""
          width={TEAM_PHOTO.width}
          height={TEAM_PHOTO.height}
          sizes="(min-width: 1024px) 72vw, 0px"
          quality={85}
          priority
          className="h-full max-h-[540px] w-auto max-w-none object-contain object-bottom pr-0"
        />
      </div>

      {/* Fade dark left panel into photo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] hidden bg-gradient-to-r from-[#021810] from-[22%] via-[#021810]/88 via-[38%] to-transparent lg:block"
      />
      <div aria-hidden className="field-glow pointer-events-none absolute inset-0 z-[1] opacity-35" />
      <div
        aria-hidden
        className="yard-lines pointer-events-none absolute inset-0 z-[1] opacity-[0.07]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="px-4 pb-4 pt-6 sm:px-6 sm:pt-8 lg:flex lg:min-h-[520px] lg:max-h-[575px] lg:flex-col lg:justify-center lg:pb-8 lg:pt-10">
          <div className="max-w-md lg:max-w-xl">
            <div className="motion-safe:hero-rise flex items-center gap-2.5">
              <BrandLogo size="lg" priority />
              <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.22em] text-[#C8CDD0]">
                Payson Lions Football
              </p>
            </div>

            <h1 className="motion-safe:hero-rise mt-3 font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.92] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              One Town.
              <br />
              One Team.
              <br />
              One Pride.
            </h1>

            <div className="metal-edge motion-safe:hero-rise mt-3 h-px w-16" />

            <p className="motion-safe:hero-rise mt-3 max-w-md text-sm leading-relaxed text-[#F3F4F4]/90 sm:text-base">
              Schedules and game-day information for every Payson Lions football
              team.
            </p>

            <button
              type="button"
              onClick={openLightbox}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="focus-ring motion-safe:hero-rise mt-5 hidden min-h-11 items-center gap-2 rounded border border-white/35 bg-black/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/55 hover:bg-black/40 lg:inline-flex"
            >
              <Expand size={15} aria-hidden />
              View Full Team Photo
            </button>
          </div>
        </div>

        {/* Mobile: full-width team photo below text */}
        <div className="px-4 pb-5 sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={openLightbox}
            aria-label="View full size 2026 Payson Lions team photo"
            className="focus-ring block w-full overflow-hidden rounded border border-white/15 bg-black/20"
          >
            <span className="relative block aspect-[2/1] w-full">
              <Image
                src={TEAM_PHOTO.src}
                alt={TEAM_PHOTO.alt}
                width={TEAM_PHOTO.width}
                height={TEAM_PHOTO.height}
                sizes="100vw"
                quality={85}
                priority
                className="h-full w-full object-contain"
              />
            </span>
          </button>

          <button
            type="button"
            onClick={openLightbox}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="focus-ring mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-white/35 bg-black/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/55 hover:bg-black/40"
          >
            <Expand size={15} aria-hidden />
            View Full Team Photo
          </button>
        </div>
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
