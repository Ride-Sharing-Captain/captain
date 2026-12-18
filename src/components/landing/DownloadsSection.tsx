import { brand } from "../../config/brand";
import AppDownloadCard from "./AppDownloadCard";
import Container from "./Container";

export default function DownloadsSection() {
  return (
    <section
      aria-labelledby="downloads-title"
      className="bg-white py-24 max-[860px]:py-16"
      id="downloads"
    >
      <Container>
        <div className="mx-auto mb-12 max-w-[640px] text-center max-[720px]:mb-8 max-[720px]:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-primary">
            Passenger and Partner apps
          </span>
          <h2
            className="mt-3 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink"
            id="downloads-title"
          >
            Choose the app built for{" "}
            <span className="text-brand-primary">your journey.</span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            Booking a ride? Select Passenger. Driving or operating with{" "}
            {brand.name}? Select Partner. Store links appear here as soon as
            they are published.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 max-[820px]:grid-cols-1">
          <AppDownloadCard
            androidUrl={brand.downloads.passenger.androidUrl}
            badge="For Passengers"
            description="For people booking a trip. Choose Passenger to request rides, verify pickup pins, and follow your route."
            highlights={[
              "Enter pickup and destination in seconds",
              "Review trip options before confirming",
              "Verify driver and vehicle details at pickup",
            ]}
            id="passenger-app"
            iosUrl={brand.downloads.passenger.iosUrl}
            title={`${brand.name} Passenger`}
            variant="light"
          />
          <AppDownloadCard
            androidUrl={brand.downloads.partner.androidUrl}
            badge="For Drivers & Operators"
            description="For drivers and transport partners. Choose Partner to manage trips, pickups, and operations on the road."
            highlights={[
              "Clear pickup pins and passenger drop-off info",
              "Dedicated partner workflow on the road",
              "City eligibility and onboarding in-app",
            ]}
            id="partner-app"
            iosUrl={brand.downloads.partner.iosUrl}
            title={`${brand.name} Partner`}
            variant="light"
          />
        </div>
      </Container>
    </section>
  );
}
