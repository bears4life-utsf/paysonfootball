import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Community Heroes Night",
  description:
    "Payson Lions Football honors veterans, law enforcement officers, first responders, and K9 teams at Community Heroes Night on Friday, September 4, 2026.",
};

const GALLERY = [
  {
    src: "/images/community-heroes/veterans-gallery-1.jpg",
    alt: "Payson Lions football players visiting a local veteran standing with a walker",
  },
  {
    src: "/images/community-heroes/veterans-gallery-2.jpg",
    alt: "Payson Lions football players visiting a local veteran seated in a wheelchair",
  },
  {
    src: "/images/community-heroes/veterans-gallery-3.jpg",
    alt: "Payson Lions football players visiting two local veterans outdoors",
  },
] as const;

export default function CommunityHeroesNightPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F3F4F4]">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-black text-white">
          <div aria-hidden className="absolute inset-0 bg-[#043D25]" />
          <div aria-hidden className="field-glow absolute inset-0 opacity-60" />
          <div aria-hidden className="yard-lines absolute inset-0 opacity-[0.12]" />

          <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="hero-rise font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.22em] text-[#C8CDD0]">
              Temporary Event Page
            </p>
            <h1 className="hero-rise mt-3 font-[family-name:var(--font-display)] text-4xl uppercase leading-none tracking-tight sm:text-5xl md:text-6xl">
              Community Heroes Night
            </h1>
            <p
              className="hero-rise mt-4 font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-white/90 sm:text-xl"
              style={{ animationDelay: "60ms" }}
            >
              Friday, September 4, 2026
            </p>
            <div
              className="metal-edge hero-rise mt-5 h-px w-16"
              style={{ animationDelay: "90ms" }}
            />
            <p
              className="hero-rise mt-5 max-w-3xl text-base leading-relaxed text-[#F3F4F4]/90 sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              Payson Football is proud to recognize the heroes who serve our country and
              our communities. As part of Community Heroes Night, we&apos;re honored to
              celebrate our veterans, law enforcement officers, first responders, K9 teams,
              and the many individuals who dedicate themselves to serving others.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="honoring-veterans-heading"
          className="border-b border-[#C8CDD0] bg-white"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.2em] text-[#075C35]">
              Honoring Our Veterans
            </p>
            <h2
              id="honoring-veterans-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-3xl uppercase tracking-tight text-[#090A0A] sm:text-4xl"
            >
              Payson Football Visits Our Veterans
            </h2>

            <figure className="mt-6 overflow-hidden rounded-sm border border-[#C8CDD0] bg-black shadow-[0_10px_30px_rgba(9,10,10,0.12)] sm:mt-8">
              <Image
                src="/images/community-heroes/veterans-main.jpg"
                alt="Payson Lions football players gathered with a local veteran during a Community Heroes Night visit"
                width={1024}
                height={768}
                priority
                className="h-auto w-full object-cover"
                sizes="(max-width: 1152px) 100vw, 1152px"
              />
            </figure>

            <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-[#313a36] sm:mt-8 sm:text-[1.05rem]">
              <p>
                As part of Community Heroes Night, members of the Payson High School
                football team had the opportunity to spend time visiting with local
                veterans.
              </p>
              <p>
                We are grateful for the chance our players had to meet these incredible
                men and women and personally thank them for their service and sacrifice.
                Experiences like this are a reminder that being part of a team is about
                more than what happens on the football field—it&apos;s also about showing
                gratitude, serving others, and being part of our community.
              </p>
              <p className="font-medium text-[#090A0A]">
                To all of our veterans: thank you for your service. We are honored to
                recognize you at Community Heroes Night.
              </p>
            </div>

            <div className="mt-8 sm:mt-10">
              <h3 className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.18em] text-[#4f5854]">
                Visit Gallery
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
                {GALLERY.map((photo) => (
                  <li
                    key={photo.src}
                    className="overflow-hidden rounded-sm border border-[#C8CDD0] bg-[#F3F4F4]"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={768}
                      height={1024}
                      className="h-auto w-full object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="serving-community-heading"
          className="border-b border-[#C8CDD0] bg-[#F8F9F9]"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <p className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.2em] text-[#075C35]">
              Honoring Those Who Serve Our Community
            </p>
            <h2
              id="serving-community-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-3xl uppercase tracking-tight text-[#090A0A] sm:text-4xl"
            >
              Utah Highway Patrol
            </h2>

            <div className="mt-6 flex flex-col gap-8 sm:mt-8 lg:flex-row lg:items-start lg:gap-12">
              <div className="flex shrink-0 justify-start">
                <div className="rounded-sm border border-[#C8CDD0] bg-white p-4 shadow-sm sm:p-5">
                  <Image
                    src="/images/community-heroes/uhp-logo.png"
                    alt="Utah Highway Patrol logo"
                    width={180}
                    height={180}
                    className="h-auto w-[140px] object-contain sm:w-[180px]"
                  />
                </div>
              </div>

              <div className="min-w-0 max-w-2xl">
                <p className="text-base leading-relaxed text-[#313a36] sm:text-[1.05rem]">
                  Community Heroes Night also gives us the opportunity to recognize the
                  law enforcement officers, first responders and K9 teams who serve and
                  protect our communities every day.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#313a36] sm:text-[1.05rem]">
                  We&apos;ve gathered some incredible facts, statistics and stories about
                  the Utah Highway Patrol members and K9 teams joining us for Community
                  Heroes Night.
                </p>

                <a
                  href="/docs/community-heroes-night.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-7 inline-flex min-h-12 items-center justify-center rounded bg-[#075C35] px-5 py-3 text-center font-[family-name:var(--font-display)] text-sm uppercase tracking-wide text-white transition hover:bg-[#087247]"
                >
                  Meet Our Community Heroes
                </a>
                <p className="mt-2 text-sm text-[#4f5854]">
                  Opens a PDF with information about UHP Utah County, the K9 Interdiction
                  Team, Section 14, and individual recognitions.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="join-us-heading"
          className="bg-[#043D25] text-white"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <h2
              id="join-us-heading"
              className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-tight sm:text-4xl"
            >
              Join Us for Community Heroes Night
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
              Join us Friday night as Payson Lions Football recognizes the veterans, law
              enforcement officers, first responders and other community heroes who have
              given so much through their service.
            </p>
            <dl className="mt-6 space-y-2 font-[family-name:var(--font-display)] text-lg uppercase tracking-wide sm:text-xl">
              <div>
                <dt className="sr-only">Date</dt>
                <dd>Friday, September 4, 2026</dd>
              </div>
              <div>
                <dt className="sr-only">Location</dt>
                <dd className="text-white/85">Payson High School</dd>
              </div>
            </dl>
            <Link
              href="/?view=team&team=varsity#schedule"
              className="focus-ring mt-8 inline-flex min-h-11 items-center justify-center rounded border border-white/40 bg-transparent px-5 py-2.5 font-[family-name:var(--font-display)] text-sm uppercase tracking-wide text-white transition hover:border-white hover:bg-white/10"
            >
              View Game Schedule
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
