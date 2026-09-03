import Link from "next/link";

/** Temporary homepage promo for Community Heroes Night — remove after the event. */
export function CommunityHeroesBanner() {
  return (
    <section
      aria-labelledby="community-heroes-banner-heading"
      className="border-b border-black/10 bg-black text-white"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6 sm:py-5">
        <div className="min-w-0">
          <p className="font-[family-name:var(--font-display)] text-[0.7rem] uppercase tracking-[0.2em] text-[#C8CDD0]">
            Friday, September 4, 2026
          </p>
          <h2
            id="community-heroes-banner-heading"
            className="mt-1 font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight sm:text-[1.65rem]"
          >
            Community Heroes Night
          </h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/85">
            Honoring veterans, law enforcement, first responders, and K9 teams.
          </p>
        </div>
        <Link
          href="/community-heroes-night"
          className="focus-ring inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded bg-[#075C35] px-5 py-2.5 text-center font-[family-name:var(--font-display)] text-sm uppercase tracking-wide text-white transition hover:bg-[#087247] sm:w-auto sm:min-w-[11.5rem]"
        >
          Learn More
        </Link>
      </div>
    </section>
  );
}
