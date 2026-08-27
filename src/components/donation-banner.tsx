import Image from "next/image";

import { DONATION_URL } from "@/lib/donations";

export function DonationBanner() {
  return (
    <section
      aria-labelledby="donation-banner-heading"
      className="border-y border-[#043D25]/40 bg-[#043D25] text-white"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6 sm:py-6">
        <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
          <div
            aria-hidden
            className="mt-0.5 hidden h-12 w-12 shrink-0 opacity-90 sm:mt-0 sm:block sm:h-14 sm:w-14"
          >
            <Image
              src="/images/payson-lions-logo.png"
              alt=""
              width={56}
              height={69}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <p className="font-[family-name:var(--font-display)] text-[0.7rem] uppercase tracking-[0.2em] text-[#C8CDD0]">
              2026 Football Donations
            </p>
            <h2
              id="donation-banner-heading"
              className="mt-1 font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight sm:text-[1.75rem]"
            >
              Support the Payson Lions
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-[0.95rem]">
              <span className="sm:hidden">
                Help support equipment, travel, apparel, and team needs.
              </span>
              <span className="hidden sm:inline">
                Help provide equipment, player apparel, travel, team meals, and
                other resources for the 2026 football season.
              </span>
            </p>
          </div>
        </div>

        <a
          href={DONATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="football-donations"
          aria-label="Donate to Payson Football (opens in a new tab)"
          className="focus-ring inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded bg-[#075C35] px-5 py-2.5 text-center font-[family-name:var(--font-display)] text-sm uppercase tracking-wide text-white transition hover:bg-[#087247] sm:w-auto sm:min-w-[11.5rem]"
        >
          Donate to Payson Football
        </a>
      </div>
    </section>
  );
}
