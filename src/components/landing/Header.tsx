import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { brand } from "../../config/brand";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import BrandMark from "./BrandMark";
import Container from "./Container";

const navigationLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#downloads", label: "Apps" },
  { href: "#faqs", label: "FAQs" },
];

function PassengerStoreItem({
  href,
  platform,
  onSelect,
}: {
  href: string;
  platform: "iOS" | "Android";
  onSelect: () => void;
}) {
  if (!href.trim()) {
    return (
      <DropdownMenuItem disabled>
        <span>{platform}</span>
        <span className="ml-auto text-xs text-muted">Coming soon</span>
      </DropdownMenuItem>
    );
  }

  return (
    <DropdownMenuItem asChild onSelect={onSelect}>
      <a href={href} rel="noopener noreferrer" target="_blank">
        Download for {platform}
        <ArrowUpRight aria-hidden="true" className="ml-auto" size={15} />
      </a>
    </DropdownMenuItem>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper-glass backdrop-blur-xl">
      <Container className="flex min-h-[78px] items-center justify-between gap-6 max-[760px]:min-h-[68px]">
        <BrandMark compact />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-line bg-paper-deep/80 p-1.5 min-[860px]:flex"
        >
          {navigationLinks.map(({ href, label }) => (
            <a
              className="rounded-full px-4 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden min-[860px]:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(52,163,52,0.75)] transition hover:-translate-y-px hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-brand-primary"
                  type="button"
                >
                  Get a ride
                  <ChevronDown
                    aria-hidden="true"
                    className="transition-transform group-data-[state=open]:rotate-180"
                    size={16}
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{brand.name} Passenger app</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <PassengerStoreItem
                  href={brand.downloads.passenger.iosUrl}
                  onSelect={closeMenu}
                  platform="iOS"
                />
                <PassengerStoreItem
                  href={brand.downloads.passenger.androidUrl}
                  onSelect={closeMenu}
                  platform="Android"
                />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary min-[860px]:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div className="border-t border-line bg-white px-5 pb-5 pt-3 shadow-xl min-[860px]:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navigationLinks.map(({ href, label }) => (
              <a
                className="rounded-xl px-3 py-3 text-sm font-semibold text-ink-soft transition-colors hover:bg-paper-deep hover:text-brand-primary"
                href={href}
                key={href}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-3 border-t border-line pt-3">
            <a
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-primary-hover"
              href="#passenger-app"
              onClick={closeMenu}
            >
              Get a ride
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
