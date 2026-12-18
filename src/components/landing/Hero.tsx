import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Smartphone } from "lucide-react";
import routePreview from "../../assets/Group 6485.png";
import mapImage from "../../assets/map.png";
import { brand } from "../../config/brand";
import Container from "./Container";
import RideRequestForm from "./RideRequestForm";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-white pb-20 pt-10 max-[860px]:pb-14 max-[860px]:pt-7"
      id="home"
    >
      <Container className="relative z-10 grid grid-cols-[1.02fr_0.98fr] items-center gap-12 max-[1040px]:gap-8 max-[860px]:grid-cols-1">
        <div>


          <h1 className="mt-5 font-display text-[clamp(2.65rem,4.7vw,4.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink">
            Every mile,{" "}
            <span className="text-brand-primary">
              better with {brand.name}.
            </span>
          </h1>

          <p className="mt-4 max-w-[490px] text-base leading-7 text-ink-soft">
            Book reliable rides in seconds, confirm your pickup pin with
            clarity, and keep every trip simple for both passengers and partners.
          </p>

          <div className="mt-7 max-w-[520px]">
            <RideRequestForm />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              className="inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-brand-primary"
              href="#downloads"
            >
              <Smartphone
                aria-hidden="true"
                className="text-brand-primary"
                size={17}
              />
              Explore Passenger &amp; Partner apps
              <ArrowRight aria-hidden="true" size={15} />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-line pt-5 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                aria-hidden="true"
                className="text-brand-primary"
                size={15}
              />
              Clear pickup guidance
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck
                aria-hidden="true"
                className="text-brand-primary"
                size={15}
              />
              Verified trip details
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock
                aria-hidden="true"
                className="text-brand-primary"
                size={15}
              />
              Built for everyday travel
            </span>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_30%,rgba(52,163,52,0.22),transparent_65%)]"
          />
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-brand-primary/30 bg-brand-primary-soft p-3 shadow-[0_28px_65px_-28px_rgba(52,163,52,0.35)]">
            <div className="relative overflow-hidden rounded-[1.45rem] bg-white">
              <img
                alt="Map showing Captain ride area"
                className="block h-[440px] w-full object-cover max-[1000px]:h-[380px] max-[520px]:h-[300px]"
                height={600}
                src={mapImage}
                width={800}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,163,52,0.14)_0%,transparent_65%)]"
              />
              <img
                alt="Captain route arrival preview"
                className="pointer-events-none absolute inset-0 m-auto h-[270px] w-[80%] object-contain drop-shadow max-[1000px]:h-[230px] max-[520px]:h-[185px]"
                height={320}
                src={routePreview}
                width={460}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
