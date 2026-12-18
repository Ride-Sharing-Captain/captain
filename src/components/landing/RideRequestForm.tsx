import { useState, type FormEvent } from "react";
import { Check, MapPin, Navigation } from "lucide-react";

export interface RideRequest {
  pickup: string;
  destination: string;
}

interface RideRequestFormProps {
  onRideRequest?: (request: RideRequest) => void;
  successMessage?: string;
}

export default function RideRequestForm({
  onRideRequest,
  successMessage = onRideRequest
    ? "Your ride request is ready."
    : "Route ready — Passenger app booking is coming soon.",
}: RideRequestFormProps) {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanPickup = pickup.trim();
    const cleanDestination = destination.trim();

    if (!cleanPickup || !cleanDestination) {
      setSubmitted(false);
      setSubmissionError("Enter both pickup and drop-off locations.");
      return;
    }

    setSubmissionError("");
    onRideRequest?.({ pickup: cleanPickup, destination: cleanDestination });
    setSubmitted(true);
  }

  return (
    <form
      className="rounded-2xl border border-line bg-white p-3.5 shadow-[0_18px_45px_-24px_rgba(41,130,41,0.18)]"
      onSubmit={handleSubmit}
    >
      <div className="relative grid gap-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[26px] left-[23px] top-[26px] w-px border-l border-dashed border-brand-primary/45"
        />

        <label className="group flex items-center gap-3 rounded-xl border border-transparent bg-paper-deep px-3.5 py-2.5 transition focus-within:border-brand-primary focus-within:bg-white">
          <span className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full bg-brand-primary-soft text-brand-primary">
            <Navigation aria-hidden="true" size={13} />
          </span>
          <span className="grid min-w-0 flex-1 gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
              Pickup point
            </span>
            <input
              aria-label="Pickup location"
              className="w-full min-w-0 border-0 bg-transparent p-0 text-sm font-medium text-ink placeholder:text-muted focus-visible:outline-none"
              name="pickup"
              onChange={(e) => {
                setPickup(e.target.value);
                setSubmitted(false);
                setSubmissionError("");
              }}
              placeholder="Enter pickup address or landmark"
              required
              value={pickup}
            />
          </span>
        </label>

        <label className="group flex items-center gap-3 rounded-xl border border-transparent bg-paper-deep px-3.5 py-2.5 transition focus-within:border-brand-primary focus-within:bg-white">
          <span className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full bg-brand-primary text-white">
            <MapPin aria-hidden="true" size={13} />
          </span>
          <span className="grid min-w-0 flex-1 gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
              Destination
            </span>
            <input
              aria-label="Drop-off location"
              className="w-full min-w-0 border-0 bg-transparent p-0 text-sm font-medium text-ink placeholder:text-muted focus-visible:outline-none"
              name="destination"
              onChange={(e) => {
                setDestination(e.target.value);
                setSubmitted(false);
                setSubmissionError("");
              }}
              placeholder="Where are you heading?"
              required
              value={destination}
            />
          </span>
        </label>
      </div>

      {submitted && (
        <div
          aria-live="polite"
          className="mt-3 flex items-center gap-2 rounded-xl bg-brand-primary-soft px-3.5 py-2.5 text-xs font-semibold text-brand-primary-hover"
        >
          <Check aria-hidden="true" className="shrink-0" size={15} />
          <span>{successMessage}</span>
        </div>
      )}

      {submissionError && (
        <p
          aria-live="assertive"
          className="mt-3 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700"
          role="alert"
        >
          {submissionError}
        </p>
      )}
    </form>
  );
}
