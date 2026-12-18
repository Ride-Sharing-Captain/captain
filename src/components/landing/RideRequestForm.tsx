import { MapPin, Navigation } from "lucide-react";

export default function RideRequestForm() {
  return (
    <div className="rounded-2xl border border-line bg-white p-3.5 shadow-[0_18px_45px_-24px_rgba(41,130,41,0.18)]">
      <div className="relative grid gap-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[26px] left-[23px] top-[26px] w-px border-l border-dashed border-brand-primary/45"
        />

        <div className="flex items-center gap-3 rounded-xl border border-transparent bg-paper-deep px-3.5 py-2.5 transition">
          <span className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full bg-brand-primary-soft text-brand-primary">
            <Navigation aria-hidden="true" size={13} />
          </span>
          <span className="grid min-w-0 flex-1 gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
              Pickup point
            </span>
            <span className="text-sm font-medium text-ink">
              Enter pickup address or landmark
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-transparent bg-paper-deep px-3.5 py-2.5 transition">
          <span className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full bg-brand-primary text-white">
            <MapPin aria-hidden="true" size={13} />
          </span>
          <span className="grid min-w-0 flex-1 gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
              Destination
            </span>
            <span className="text-sm font-medium text-ink">
              Where are you heading?
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
