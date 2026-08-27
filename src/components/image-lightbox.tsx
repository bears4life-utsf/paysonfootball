"use client";

import { X, ZoomIn, ZoomOut } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";

type ImageLightboxProps = {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  width: number;
  height: number;
  returnFocusRef: React.RefObject<HTMLElement | null>;
};

export function ImageLightbox({
  open,
  onClose,
  src,
  alt,
  width,
  height,
  returnFocusRef,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [scale, setScale] = useState(1);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    setScale(1);

    const previousOverflow = document.body.style.overflow;
    const focusReturn = returnFocusRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      focusReturn?.focus();
    };
  }, [open, handleClose, returnFocusRef]);

  if (!open) return null;

  const onBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) handleClose();
  };

  const onDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      handleClose();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90"
      onClick={onBackdropClick}
      onKeyDown={onDialogKeyDown}
    >
      <h2 id={titleId} className="sr-only">
        {alt}
      </h2>

      <div className="absolute right-3 top-3 z-[110] flex items-center gap-2 sm:right-5 sm:top-5">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setScale((value) => Math.max(1, Number((value - 0.5).toFixed(1))));
          }}
          disabled={scale <= 1}
          className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black disabled:opacity-40"
          aria-label="Zoom out"
        >
          <ZoomOut size={20} aria-hidden />
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setScale((value) => Math.min(4, Number((value + 0.5).toFixed(1))));
          }}
          disabled={scale >= 4}
          className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black disabled:opacity-40"
          aria-label="Zoom in"
        >
          <ZoomIn size={20} aria-hidden />
        </button>
        <button
          ref={closeRef}
          type="button"
          onClick={handleClose}
          className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
          aria-label="Close full team photo"
        >
          <X size={22} aria-hidden />
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-start justify-center overflow-auto overscroll-contain p-3 pt-16 sm:items-center sm:p-6 sm:pt-6"
        onClick={onBackdropClick}
      >
        <div
          className="origin-top transition-transform duration-150 ease-out sm:origin-center"
          style={{ transform: `scale(${scale})` }}
          onClick={(event) => event.stopPropagation()}
        >
          {/* Native img keeps the full-resolution file available for zoom/pan. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="mx-auto h-auto w-[min(100vw-1.5rem,1200px)] max-w-none select-none sm:w-[min(100vw-3rem,1400px)]"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
