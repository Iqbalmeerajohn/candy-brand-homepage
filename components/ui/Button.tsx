import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "invert" | "outline";
type Size = "md" | "lg";

const BASE =
  "group inline-flex items-center justify-center gap-2 rounded-full font-extrabold " +
  "tracking-tight whitespace-nowrap cursor-pointer select-none " +
  "transition-[transform,box-shadow,background-color,color,border-color] duration-200 ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] " +
  "disabled:pointer-events-none disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-600 text-white shadow-[var(--shadow-pill)] hover:bg-brand-700",
  secondary:
    "bg-white text-brand-700 border-2 border-brand-200 shadow-[var(--shadow-soft)] hover:border-brand-400 hover:text-brand-800",
  ghost: "bg-transparent text-ink hover:text-brand-600",
  invert: "bg-white text-brand-700 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] hover:bg-brand-50",
  // for use on the brand-coloured band only
  outline: "border-2 border-white/45 bg-transparent text-white hover:border-white hover:bg-white/10",
};

const SIZES: Record<Size, string> = {
  // both sizes clear the 44px minimum touch target
  md: "px-6 py-3 text-[0.95rem]",
  lg: "px-7 py-4 text-base sm:px-9 sm:text-lg",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & {
  href?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps>;

/**
 * Renders an anchor when given `href` and a button otherwise, so in-page
 * navigation stays a real link (keyboard, middle-click, copy-link all work)
 * without callers having to pick the element themselves.
 */
export function Button({
  variant = "primary",
  size = "md",
  className = "",
  href,
  children,
  ...rest
}: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
