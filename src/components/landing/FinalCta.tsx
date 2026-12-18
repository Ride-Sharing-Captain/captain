import { ArrowRight } from "lucide-react";
import captainLogo from "../../assets/captain.png";
import routePreview from "../../assets/Group 6485.png";
import mapImage from "../../assets/map.png";
import { brand } from "../../config/brand";
import Container from "./Container";

export default function FinalCta() {
  return (
    <section className="bg-white py-20 max-[860px]:py-14">
      <Container>
        <div className="relative grid grid-cols-[1.15fr_0.85fr] items-center gap-10 overflow-hidden rounded-[2rem] border border-surface-tint-border bg-gradient-to-br from-surface-tint to-surface-tint-strong px-12 py-12 text-ink shadow-[0_24px_60px_-30px_rgba(41,130,41,0.28)] max-[860px]:grid-cols-1 max-[860px]:px-7 max-[860px]:py-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-white/60 blur-3xl"
          />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-surface-tint-border bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-brand-primary-hover">
              Start with {brand.name}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Ready to get{" "}
              <span className="text-brand-primary">moving?</span>
            </h2>
            <p className="mt-3 max-w-[460px] text-sm leading-6 text-ink-soft">
              Choose {brand.name} Passenger to plan your next trip, or{" "}
              {brand.name} Partner to explore driving and operating on our
              platform.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(52,163,52,0.75)] transition hover:-translate-y-px hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-brand-primary"
                href="#passenger-app"
              >
                Get Passenger app
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-surface-tint-border bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand-primary hover:text-brand-primary-hover"
                href="#partner-app"
              >
                Explore Partner app
              </a>
            </div>
          </div>

          <div className="relative z-10 overflow-hidden rounded-2xl border border-line bg-white p-5 text-ink shadow-md">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <img
                alt={`${brand.name} logo`}
                className="h-8 w-auto object-contain"
                height={32}
                src={captainLogo}
                width={68}
              />
              <span className="rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-bold text-brand-primary-hover">
                Passenger &amp; Partner
              </span>
            </div>
            <div className="relative mt-3 overflow-hidden rounded-xl border border-line bg-paper-deep">
              <img
                alt="Street map background"
                className="block h-[175px] w-full object-cover"
                height={350}
                src={mapImage}
                width={540}
              />
              <img
                alt="Captain route arrival preview"
                className="pointer-events-none absolute inset-0 m-auto h-[135px] w-[82%] object-contain drop-shadow"
                height={240}
                src={routePreview}
                width={360}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
