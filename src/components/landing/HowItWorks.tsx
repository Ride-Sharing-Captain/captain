import { useState } from "react";
import { ArrowRight, Check, MapPin, Navigation, ShieldCheck } from "lucide-react";
import captainLogo from "../../assets/captain.png";
import routePreview from "../../assets/Group 6485.png";
import mapImage from "../../assets/map.png";
import { brand } from "../../config/brand";
import Container from "./Container";

const steps = [
  {
    number: "01",
    title: "Choose your pickup",
    text: "In the Passenger app, enter your pickup point and destination. Check the map pin so your driver can find the right place.",
    badge: "Pin placement",
    previewTitle: "Confirm your exact curb or entrance",
    previewSubtitle:
      "Drag the pickup pin to a landmark or street corner for a faster meet-up.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Review the trip",
    text: "Look over the available trip options and details in the app before sending your request.",
    badge: "Trip preview",
    previewTitle: "Check route and arrival window",
    previewSubtitle:
      "Compare available ride options and confirm your destination before requesting.",
    icon: Navigation,
  },
  {
    number: "03",
    title: "Meet and head out",
    text: "Follow the pickup instructions and check the driver and vehicle details shown in the app before you get in.",
    badge: "Safe boarding",
    previewTitle: "Verify your Captain ride",
    previewSubtitle:
      "Match the vehicle, license plate, and driver details displayed in your app.",
    icon: ShieldCheck,
  },
];

const boardingChecklist = [
  "Driver name & profile match",
  "Vehicle model & license plate",
  "Confirmed pickup landmark",
];

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section
      className="relative overflow-hidden border-y border-line bg-surface-tint py-24 text-ink max-[860px]:py-16"
      id="how-it-works"
    >
      <Container className="relative z-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 max-[860px]:mb-8">
          <div className="max-w-[580px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-surface-tint-border bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-primary-hover">
              From request to arrival
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em]">
              Three clear steps to{" "}
              <span className="text-brand-primary">every trip.</span>
            </h2>
          </div>

          <div
            aria-hidden="true"
            className="inline-flex items-center gap-2 rounded-full border border-surface-tint-border bg-white/85 px-4 py-2 text-xs font-bold text-ink-soft"
          >
            <span className="text-brand-primary">Step {activeStep.number}</span>
            <span className="text-muted">/ 0{steps.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_1.05fr] items-center gap-10 max-[920px]:grid-cols-1 max-[920px]:gap-7">
          <div
            aria-label="Ride steps"
            className="relative flex flex-col gap-3"
            role="tablist"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-[39px] top-10 w-px bg-surface-tint-border max-[520px]:hidden"
            />

            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  aria-selected={isActive}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-brand-primary ${
                    isActive
                      ? "border-brand-primary/40 bg-white shadow-[0_20px_45px_-24px_rgba(41,130,41,0.35)]"
                      : "border-transparent bg-white/45 hover:border-surface-tint-border hover:bg-white/85"
                  }`}
                  key={step.number}
                  onClick={() => setActiveIndex(index)}
                  role="tab"
                  type="button"
                >
                  <span
                    className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-xl font-display text-sm font-bold transition ${
                      isActive
                        ? "bg-brand-primary text-white shadow-sm"
                        : "border border-surface-tint-border bg-white text-brand-primary-hover group-hover:bg-brand-primary-soft"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-ink">
                        {step.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
                          isActive ? "text-brand-primary" : "text-muted"
                        }`}
                      >
                        {step.badge}
                        {isActive && <ArrowRight aria-hidden="true" size={13} />}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-sm leading-6 ${
                        isActive ? "text-ink-soft" : "text-muted"
                      }`}
                    >
                      {step.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="overflow-hidden rounded-3xl border border-surface-tint-border bg-white p-4 shadow-[0_26px_60px_-28px_rgba(41,130,41,0.3)]"
            role="tabpanel"
          >
            <div className="relative overflow-hidden rounded-2xl border border-line bg-paper-deep">
              {activeIndex === 0 && (
                <div className="relative h-[280px] w-full max-[520px]:h-[230px]">
                  <img
                    alt="Pickup pin map preview"
                    className="h-full w-full object-cover"
                    height={460}
                    src={mapImage}
                    width={680}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,163,52,0.16)_0%,transparent_65%)]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex items-center gap-2 rounded-full bg-brand-primary px-4 py-2 text-xs font-bold text-white shadow-xl ring-4 ring-brand-primary/20">
                      <span className="size-2 rounded-full bg-white" />
                      Pickup Pin Confirmed
                    </div>
                  </div>
                </div>
              )}

              {activeIndex === 1 && (
                <div className="relative h-[280px] w-full max-[520px]:h-[230px]">
                  <img
                    alt="Street map background"
                    className="h-full w-full object-cover"
                    height={460}
                    src={mapImage}
                    width={680}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,163,52,0.14)_0%,transparent_65%)]"
                  />
                  <img
                    alt="Estimated arrival route graphic"
                    className="pointer-events-none absolute inset-0 m-auto h-[200px] w-[80%] object-contain drop-shadow max-[520px]:h-[165px]"
                    height={260}
                    src={routePreview}
                    width={400}
                  />
                </div>
              )}

              {activeIndex === 2 && (
                <div className="flex h-[280px] flex-col justify-between p-5 max-[520px]:h-auto max-[520px]:gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-bold text-brand-primary-hover">
                      <ShieldCheck aria-hidden="true" size={14} />
                      Pickup Verification
                    </span>
                    <img
                      alt={`${brand.name} logo`}
                      className="h-6 w-auto object-contain"
                      height={24}
                      src={captainLogo}
                      width={52}
                    />
                  </div>
                  <ul className="m-0 grid list-none gap-2.5 p-0">
                    {boardingChecklist.map((item) => (
                      <li
                        className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 text-xs font-semibold text-ink shadow-xs"
                        key={item}
                      >
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-primary text-white">
                          <Check aria-hidden="true" size={12} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex items-start gap-3.5 px-2 pb-1 pt-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-primary-soft text-brand-primary">
                <ActiveIcon aria-hidden="true" size={19} />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand-primary">
                    Step {activeStep.number}
                  </span>
                  <span className="text-muted">·</span>
                  <h4 className="font-display text-base font-bold text-ink">
                    {activeStep.previewTitle}
                  </h4>
                </div>
                <p className="mt-1 text-sm leading-6 text-ink-soft">
                  {activeStep.previewSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
