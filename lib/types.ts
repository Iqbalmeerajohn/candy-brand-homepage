import type { ComponentType, SVGProps } from "react";

/** A flavour family. Each one owns a tint (surface), an accent (graphic) and
 *  an ink (text) so product colour never has to be picked ad hoc in a view. */
export type Flavour = "berry" | "grape" | "caramel" | "razz" | "mint";

export interface FlavourTheme {
  /** Light surface the product sits on. */
  tint: string;
  /** Saturated accent for chips, rings and hover fills. */
  accent: string;
  /** Text-safe dark shade — 4.5:1 or better against `tint`. */
  ink: string;
}

export interface Product {
  id: string;
  name: string;
  flavour: string;
  description: string;
  price: string;
  theme: Flavour;
  /** Self-contained SVG illustration for this candy. */
  Art: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  theme: Flavour;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface Stat {
  value: string;
  label: string;
}
