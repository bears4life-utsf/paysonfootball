"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { ImageLightbox } from "@/components/image-lightbox";
import { TEAM_PHOTO } from "@/lib/team-photo";

export function Hero() {
  const [open, setOpen] = useState(false);
  const returnFocusRef = useRef<HTMLButtonElement>(null);

  function openLightbox() {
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

        <button
          ref={returnFocusRef}
          type="button"
          onClick={openLightbox}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open full-size 2026 Payson Lions team photo"
          className="focus-ring group motion-safe:hero-rise mt-4 block w-full border-0 bg-transparent p-0 text-left sm:mt-5"
        >
          <span className="relative inline-block w-full max-w-full overflow-hidden rounded-sm shadow-[0_6px_28px_rgba(0,0,0,0.28)] sm:w-auto">
            <Image
              src={TEAM_PHOTO.src}
              alt=""
              width={TEAM_PHOTO.width}
              height={TEAM_PHOTO.height}
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={85}
              priority
              className="block h-auto w-full max-h-[min(52vw,220px)] transition duration-300 group-hover:brightness-[0.92] sm:w-auto sm:max-w-full sm:max-h-[min(59vw,370px)] lg:max-h-[440px]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-sm bg-black/0 transition duration-300 group-hover:bg-black/15 group-focus-visible:bg-black/10"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-[1px] transition group-hover:bg-black/75 sm:bottom-2.5 sm:right-2.5 sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs"
            >
              <Expand size={12} className="sm:h-[14px] sm:w-[14px]" />
              <span className="sm:hidden">Tap to enlarge</span>
              <span className="hidden sm:inline">View Full Photo</span>
            </span>
          </span>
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
