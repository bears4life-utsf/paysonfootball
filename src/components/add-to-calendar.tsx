"use client";

import { CalendarPlus, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import type { Game } from "@/data/schedules";
import {
  buildAppleCalendarIcs,
  buildGoogleCalendarUrl,
  buildOutlookCalendarUrl,
  downloadIcs,
} from "@/lib/calendar";

type AddToCalendarButtonProps = {
  game: Game;
  variant?: "default" | "compact";
};

export function AddToCalendarButton({
  game,
  variant = "default",
}: AddToCalendarButtonProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const compact = variant === "compact";

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const downloadApple = () => {
    downloadIcs(buildAppleCalendarIcs(game), `payson-lions-${game.id}.ics`);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={`relative ${open ? "z-30" : ""}`}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={`focus-ring inline-flex items-center gap-2 rounded border border-black/80 bg-white font-semibold uppercase tracking-wide text-black transition hover:bg-[#F3F4F4] ${
          compact
            ? "min-h-10 px-3 py-2 text-xs"
            : "min-h-11 px-4 py-2.5 text-sm"
        }`}
      >
        <CalendarPlus size={compact ? 14 : 16} aria-hidden />
        Add to Calendar
        <ChevronDown
          size={compact ? 13 : 15}
          aria-hidden
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute right-0 z-20 mt-2 min-w-44 overflow-hidden rounded-md border border-[#C8CDD0] bg-white shadow-lg"
        >
          <a
            role="menuitem"
            href={buildGoogleCalendarUrl(game)}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-ring block px-4 py-3 text-sm font-medium text-[#090A0A] transition hover:bg-[#F3F4F4]"
            onClick={() => setOpen(false)}
          >
            Google
          </a>
          <button
            role="menuitem"
            type="button"
            className="focus-ring block w-full px-4 py-3 text-left text-sm font-medium text-[#090A0A] transition hover:bg-[#F3F4F4]"
            onClick={downloadApple}
          >
            Apple
          </button>
          <a
            role="menuitem"
            href={buildOutlookCalendarUrl(game)}
            target="_blank"
            rel="noreferrer noopener"
            className="focus-ring block px-4 py-3 text-sm font-medium text-[#090A0A] transition hover:bg-[#F3F4F4]"
            onClick={() => setOpen(false)}
          >
            Outlook
          </a>
        </div>
      ) : null}
    </div>
  );
}
