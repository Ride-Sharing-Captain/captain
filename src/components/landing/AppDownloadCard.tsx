import { ArrowUpRight, Check, Smartphone } from "lucide-react";

interface AppDownloadCardProps {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  iosUrl: string;
  androidUrl: string;
  variant?: "light" | "dark";
}

interface StoreLinkProps {
  platform: "iOS" | "Android";
  href: string;
  tinted: boolean;
}

function StoreLink({ platform, href, tinted }: StoreLinkProps) {
  if (!href.trim()) {
    return (
      <span
        className={`flex min-h-[54px] flex-col justify-center rounded-xl border px-4 text-xs font-bold ${
          tinted
            ? "border-surface-tint-border bg-white text-ink-soft"
            : "border-line bg-paper-deep text-muted"
        }`}
      >
        <span>{platform}</span>
        <span className="text-[11px] font-medium text-muted">Coming soon</span>
      </span>
    );
  }

  return (
    <a
      className={`flex min-h-[54px] items-center justify-between gap-2 rounded-xl border px-4 text-xs font-bold transition ${
        tinted
          ? "border-surface-tint-border bg-white text-ink hover:border-brand-primary hover:bg-brand-primary hover:text-white"
          : "border-line bg-paper-deep text-ink hover:border-brand-primary hover:bg-brand-primary-soft"
      }`}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span>Download for {platform}</span>
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );
}

export default function AppDownloadCard({
  id,
  title,
  badge,
  description,
  highlights,
  iosUrl,
  androidUrl,
  variant = "light",
}: AppDownloadCardProps) {
  const tinted = variant === "dark";

  return (
    <article
      className={`flex flex-col justify-between rounded-3xl border p-8 max-[520px]:p-6 ${
        tinted
          ? "border-surface-tint-border bg-gradient-to-br from-surface-tint to-surface-tint-strong text-ink shadow-[0_18px_50px_-30px_rgba(41,130,41,0.22)]"
          : "border-line bg-white text-ink shadow-[0_18px_50px_-30px_rgba(41,130,41,0.16)]"
      }`}
      id={id}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
              tinted
                ? "bg-white text-brand-primary-hover"
                : "bg-brand-primary-soft text-brand-primary-hover"
            }`}
          >
            {badge}
          </span>
          <span
            aria-hidden="true"
            className={`grid size-11 place-items-center rounded-2xl ${
              tinted
                ? "bg-white text-brand-primary shadow-xs"
                : "bg-brand-primary-soft text-brand-primary"
            }`}
          >
            <Smartphone size={20} />
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em]">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink-soft">{description}</p>

        <ul className="mt-6 grid list-none gap-2.5 p-0">
          {highlights.map((item) => (
            <li
              className="flex items-center gap-2.5 text-sm font-medium text-ink"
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

      <div
        aria-label={`${title} download options`}
        className="mt-8 grid grid-cols-2 gap-3 max-[420px]:grid-cols-1"
        role="group"
      >
        <StoreLink href={iosUrl} platform="iOS" tinted={tinted} />
        <StoreLink href={androidUrl} platform="Android" tinted={tinted} />
      </div>
    </article>
  );
}
