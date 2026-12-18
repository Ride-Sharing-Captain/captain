import { HelpCircle } from "lucide-react";
import { brand } from "../../config/brand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import Container from "./Container";

const faqs = [
  {
    question: `How do I book a ride with ${brand.name}?`,
    answer:
      "Choose the Passenger app for your device. Once it is available and installed, enter your pickup and destination, review the trip details shown, and follow the in-app steps to request a ride.",
  },
  {
    question: `Where is ${brand.name} available?`,
    answer:
      "Service areas can vary. Check the Passenger app for the areas currently available before planning a trip.",
  },
  {
    question: "What should I check before getting in?",
    answer:
      "Compare the driver and vehicle details shown in the app with the ride that arrives. If they do not match or you feel unsure, do not get in.",
  },
  {
    question: "Can I schedule a ride in advance?",
    answer:
      "Advance booking depends on the service area and current app options. Check the Passenger app for the choices available for your trip.",
  },
  {
    question: `How do I become a ${brand.name} Partner?`,
    answer:
      "Check the Partner app for availability, eligibility, and the steps to get started in your city.",
  },
  {
    question: "Are the apps available to download now?",
    answer:
      "The iOS and Android links will be added to the Passenger and Partner app cards when they are ready. Until then, those options are marked Coming soon.",
  },
];

export default function FaqSection() {
  return (
    <section
      className="border-y border-line bg-paper-deep py-24 max-[860px]:py-16"
      id="faqs"
    >
      <Container className="grid grid-cols-[0.82fr_1.18fr] items-start gap-16 max-[960px]:gap-10 max-[820px]:grid-cols-1">
        <div className="min-[821px]:sticky min-[821px]:top-28">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-primary">
            Support &amp; answers
          </span>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
            Frequently asked{" "}
            <span className="text-brand-primary">questions.</span>
          </h2>
          <p className="mt-4 max-w-[360px] text-sm leading-6 text-ink-soft">
            Practical answers on requesting rides, verifying pickup details,
            and getting started as a {brand.name} Partner.
          </p>

          <div className="mt-7 flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-primary-soft text-brand-primary">
              <HelpCircle aria-hidden="true" size={18} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink">
                Quick tip before pickup
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Always double-check your pickup pin and match the vehicle and
                driver info in the app before stepping inside.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white px-7 py-2 shadow-[0_18px_50px_-34px_rgba(15,26,19,0.22)] max-[520px]:px-5">
          <Accordion collapsible type="single">
            {faqs.map((faq, index) => (
              <AccordionItem
                className={index === faqs.length - 1 ? "border-b-0" : ""}
                key={faq.question}
                value={`faq-${index + 1}`}
              >
                <AccordionTrigger className="py-5 font-display text-[0.98rem] font-bold">
                  <span className="flex items-center gap-3.5">
                    <span className="text-xs font-bold text-brand-primary">
                      0{index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pl-7 text-sm leading-6 text-ink-soft">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
