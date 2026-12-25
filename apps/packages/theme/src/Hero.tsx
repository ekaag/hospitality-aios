import type { ReactNode } from "react";

export interface HeroProps {
  title: string;
  /** A sentence under the title. */
  children?: ReactNode;
  /** A banner over the work, rather than a page's whole welcome. */
  compact?: boolean;
  /** Shown at the top right, such as the hotel picker. */
  aside?: ReactNode;
  /** What to do first, such as signing in, in a panel beside the title. */
  panel?: ReactNode;
}

/**
 * The hotel's grand hall with a title over it. Which hall follows the page's look (`useHotelLook`), so the page must also
 * show that photo's credit (`heroCredits`).
 */
export function Hero({ title, children, compact = false, aside, panel }: HeroProps) {
  return (
    <div className={compact ? "hero hero-compact" : "hero"}>
      {aside && <div className="hero-aside">{aside}</div>}
      <div>
        <h2 className="hero-title">{title}</h2>
        {children && <p>{children}</p>}
      </div>
      {panel && <div className="panel">{panel}</div>}
    </div>
  );
}
