import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import type { Accent } from "../../data/cv";

/* ---------- Acentos por variable CSS ----------
   Cada card define --accent y las clases usan text-(--accent), etc.
   Así evitamos clases dinámicas que Tailwind no puede detectar. */
export const accentStyle = (a: Accent) => ({ "--accent": `var(--color-${a})` }) as CSSProperties;

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------- Punto verde pulsante ---------- */
export function LiveDot({ className = "bg-emerald" }: { className?: string }) {
  return (
    <span className="relative flex size-2 shrink-0">
      <span className={cx("absolute inline-flex size-full rounded-full opacity-75 animate-ping-slow", className)} />
      <span className={cx("relative inline-flex size-2 rounded-full", className)} />
    </span>
  );
}

/* ---------- Badge ---------- */
type BadgeTone = "live" | "wip" | "done" | "neutral";
const badgeTones: Record<BadgeTone, string> = {
  live: "text-emerald border-emerald/35 bg-emerald/10",
  wip: "text-amber border-amber/35 bg-amber/10",
  done: "text-violet border-violet/35 bg-violet/10",
  neutral: "text-muted border-line",
};
export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-5",
        badgeTones[tone]
      )}
    >
      {tone === "live" && <LiveDot />}
      {children}
    </span>
  );
}

/* ---------- Tag de tecnología (hover + tooltip opcional) ---------- */
export function Tag({ name, tip, size = "sm" }: { name: string; tip?: string; size?: "sm" | "lg" }) {
  return (
    <span
      tabIndex={tip ? 0 : -1}
      className={cx(
        "group/tag relative inline-flex items-center rounded-md border border-line bg-elevated font-mono text-fg-2 outline-none",
        "transition duration-150 hover:-translate-y-px hover:border-cyan/50 hover:bg-cyan/10 hover:text-cyan focus-visible:border-cyan/50 focus-visible:text-cyan",
        size === "sm" ? "px-2 py-px text-[11.5px] leading-5" : "px-3 py-1 text-[13px] leading-6",
        tip && "cursor-help"
      )}
    >
      {name}
      {tip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-[calc(100%+8px)] left-0 z-20 w-max max-w-60 translate-y-1 rounded-md border border-line bg-[#2d333b] px-2.5 py-1.5 font-sans text-xs leading-snug text-fg opacity-0 shadow-xl shadow-black/40 transition group-hover/tag:translate-y-0 group-hover/tag:opacity-100 group-focus/tag:translate-y-0 group-focus/tag:opacity-100"
        >
          {tip}
        </span>
      )}
    </span>
  );
}

export function TagList({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <div className={cx("flex flex-wrap gap-1.5", className)}>
      {tags.map((t) => (
        <Tag key={t} name={t} />
      ))}
    </div>
  );
}

/* ---------- Botón ---------- */
type BtnVariant = "primary" | "secondary" | "ghost";
const btnVariants: Record<BtnVariant, string> = {
  primary: "bg-ok border-[#2ea043] text-white hover:bg-[#2ea043] hover:shadow-[0_0_0_3px_#2ea04333]",
  secondary: "bg-panel border-line text-fg-2 hover:bg-hover hover:border-muted/60 hover:text-fg",
  ghost: "border-transparent text-muted hover:bg-hover hover:text-fg",
};
export function Button({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: "sm" | "md" }) {
  return (
    <button
      {...props}
      className={cx(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-mono transition active:translate-y-px",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-[13px]",
        btnVariants[variant],
        className
      )}
    >
      {children}
    </button>
  );
}

/* Clases para que un <a> se vea igual que <Button> */
export const linkButtonClass = (variant: BtnVariant = "secondary", size: "sm" | "md" = "md") =>
  cx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-mono transition active:translate-y-px",
    size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-[13px]",
    btnVariants[variant]
  );

/* ---------- Íconos de marca (Lucide ya no incluye logos) ---------- */
export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
