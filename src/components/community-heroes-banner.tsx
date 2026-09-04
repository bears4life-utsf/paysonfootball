import Link from "next/link";

const TONIGHT = [
  {
    time: "5:30–6:30",
    title: "Meet Our Local Heroes",
    detail:
      "Take pictures, see inside first responder vehicles, and get candy.",
  },
  {
    time: "6:30",
    title: "Pregame Recognition",
    detail: "Honoring our community heroes.",
  },
  {
    time: "7:00",
    title: "Kickoff",
    detail: "Payson Lions vs Timpview.",
  },
] as const;

/** Temporary homepage promo for Community Heroes Night — remove after the event. */
export function CommunityHeroesBanner() {
  return (
    <section
      aria-labelledby="community-heroes-banner-heading"
      className="border-b border-black/10 bg-black text-white"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="min-w-0 max-w-xl">
            <p className="font-[family-name:var(--font-display)] text-[0.7rem] uppercase tracking-[0.2em] text-[#C8CDD0]">
              Tonight · Friday, September 4, 2026
            </p>
            <h2
              id="community-heroes-banner-heading"
              className="mt-1.5 font-[family-name:var(--font-display)] text-3xl uppercase tracking-tight sm:text-4xl"
            >
              Community Heroes Night
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
              Honoring veterans, law enforcement, first responders, and K9 teams.
            </p>
            <Link
              href="/community-heroes-night"
              className="focus-ring mt-5 inline-flex min-h-11 w-full items-center justify-center rounded bg-[#075C35] px-5 py-2.5 text-center font-[family-name:var(--font-display)] text-sm uppercase tracking-wide text-white transition hover:bg-[#087247] sm:w-auto sm:min-w-[12rem]"
            >
              Learn More
            </Link>
          </div>

          <ol className="w-full max-w-lg space-y-0 overflow-hidden rounded border border-white/15 bg-white/[0.04]">
            {TONIGHT.map((item, index) => (
              <li
                key={item.time}
                className={`flex gap-4 px-4 py-3.5 sm:gap-5 sm:px-5 sm:py-4 ${
                  index > 0 ? "border-t border-white/10" : ""
                }`}
              >
                <p className="w-[5.5rem] shrink-0 font-[family-name:var(--font-display)] text-base uppercase tabular-nums tracking-wide text-[#075C35] sm:w-24 sm:text-lg">
                  {item.time}
                </p>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-display)] text-base uppercase tracking-tight text-white sm:text-lg">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-white/75">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
