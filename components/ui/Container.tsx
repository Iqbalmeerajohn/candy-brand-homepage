import type { ReactNode } from "react";

/**
 * The single place the page's horizontal rhythm is defined. Every section
 * uses it, which is why every heading, card edge and paragraph aligns.
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
