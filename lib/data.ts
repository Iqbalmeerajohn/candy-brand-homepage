import { Candy, Leaf, PartyPopper, Sparkles } from "lucide-react";

import { ChocoCloud, FizzyRing, GummyBear, RainbowPop } from "@/components/art/candies";
import { Facebook, Instagram, TikTok } from "@/components/art/icons";
import type { Feature, Flavour, FlavourTheme, NavLink, Product, SocialLink, Stat } from "@/lib/types";

export const BRAND = {
  name: "CHOMPY",
  tagline: "Little Bites of Happiness.",
  description:
    "A little candy studio making colorful, characterful treats — with a friendly face in every wrapper.",
} as const;

/** Every flavour surface in the site resolves through this map, so a product's
 *  colour is a data decision rather than a class scattered across views. */
export const FLAVOURS: Record<Flavour, FlavourTheme> = {
  berry: { tint: "#ffe4e6", accent: "#f43f5e", ink: "#9f1239" },
  grape: { tint: "#f6eaff", accent: "#a855f7", ink: "#6b21a8" },
  caramel: { tint: "#fdecc9", accent: "#f59e0b", ink: "#a2560a" },
  razz: { tint: "#e2f4fe", accent: "#38bdf8", ink: "#0369a1" },
  mint: { tint: "#e0fbf1", accent: "#10b981", ink: "#05715a" },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "berry-bounce",
    name: "Berry Bounce Gummies",
    flavour: "Wild Strawberry",
    description: "Springy little bears with a bright berry kick. Chewy, bouncy, gone in seconds.",
    price: "₹149",
    theme: "berry",
    Art: GummyBear,
  },
  {
    id: "rainbow-pop",
    name: "Rainbow Pop Lollies",
    flavour: "Six-Flavor Swirl",
    description: "One lolly, six flavors, spiralling all the way to the middle. Built to be savored slowly.",
    price: "₹99",
    theme: "grape",
    Art: RainbowPop,
  },
  {
    id: "choco-cloud",
    name: "Choco Cloud Bites",
    flavour: "Milk Chocolate & Vanilla",
    description: "Pillowy marshmallow clouds dunked in smooth milk chocolate. Soft first, then a snap.",
    price: "₹199",
    theme: "caramel",
    Art: ChocoCloud,
  },
  {
    id: "fizzy-galaxy",
    name: "Fizzy Galaxy Rings",
    flavour: "Blue Raspberry",
    description: "Sour sugar crystals on a tangy ring that starts fizzing the moment it lands.",
    price: "₹129",
    theme: "razz",
    Art: FizzyRing,
  },
];

export const FEATURES: Feature[] = [
  {
    id: "flavor",
    title: "Big Flavor",
    description: "Nothing shy about it. Flavors bold enough to name with your eyes shut.",
    theme: "berry",
    Icon: Candy,
  },
  {
    id: "magic",
    title: "Magical Moments",
    description: "Candy built to turn a plain afternoon into a tiny celebration worth remembering.",
    theme: "grape",
    Icon: Sparkles,
  },
  {
    id: "quality",
    title: "Quality Ingredients",
    description: "Chosen with care and tasted more times than we will admit. Good enough, or it never makes the bag.",
    theme: "mint",
    Icon: Leaf,
  },
  {
    id: "fun",
    title: "Pure Fun",
    description: "Bright shapes, friendly faces and a wrapper worth keeping. Joy is part of the recipe.",
    theme: "razz",
    Icon: PartyPopper,
  },
];

export const STATS: Stat[] = [
  { value: "25+", label: "Flavors" },
  { value: "50k", label: "Happy snackers" },
  { value: "4", label: "Candy characters" },
];

/** Scrolling flavour strip between About and Products. */
export const FLAVOR_TICKER: string[] = [
  "Wild Strawberry",
  "Blue Raspberry",
  "Mango Sunrise",
  "Green Apple Fizz",
  "Milk Chocolate",
  "Bubblegum Pop",
  "Toasted Vanilla",
  "Watermelon Chill",
];

/** CHOMPY is fictional, so these point at each platform's own home page.
 *  They are real working links (unlike `href="#"`, which just jumps the reader
 *  back to the top) without inventing a handle that may belong to somebody. */
export const SOCIALS: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/", Icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: TikTok },
  { label: "Facebook", href: "https://www.facebook.com/", Icon: Facebook },
];

export const CONTACT = {
  email: "hello@chompy.candy",
  phone: "+91 98765 43210",
  address: "14 Sugarplum Lane, Candyville 560001",
} as const;
