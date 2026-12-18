import { brand } from "../../config/brand";
import BrandMark from "./BrandMark";
import Container from "./Container";

const platformLinks = [
  { href: "#home", label: "Home" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#downloads", label: "Download apps" },
];

const appLinks = [
  { href: "#passenger-app", label: `${brand.name} Passenger` },
  { href: "#partner-app", label: `${brand.name} Partner` },
  { href: "#faqs", label: "Help & FAQs" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep pb-8 pt-12">
      <Container>
        <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-10 border-b border-line pb-10 max-[760px]:grid-cols-1 max-[760px]:gap-8">
          <div className="max-w-[320px]">
            <BrandMark compact />
            <p className="mt-4 text-sm leading-6 text-ink-soft">
              {brand.tagline}. Book reliable rides, verify every pickup, and
              keep every mile straightforward.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-muted">
              Platform
            </h3>
            <ul className="mt-3.5 grid list-none gap-2.5 p-0 text-sm font-medium text-ink-soft">
              {platformLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    className="transition-colors hover:text-brand-primary"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-muted">
              Apps &amp; Support
            </h3>
            <ul className="mt-3.5 grid list-none gap-2.5 p-0 text-sm font-medium text-ink-soft">
              {appLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    className="transition-colors hover:text-brand-primary"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-muted">
          <span>
            © {new Date().getFullYear()} {brand.legalName}. All rights reserved.
          </span>
          <div className="flex gap-6 font-medium">
            <a className="transition-colors hover:text-brand-primary" href="#home">
              Privacy
            </a>
            <a className="transition-colors hover:text-brand-primary" href="#home">
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
