import type { SVGProps } from "react";

/**
 * CHOMPY candy characters.
 *
 * Every product is drawn as the same kind of creature: flat fills, one soft
 * white highlight, and the same face — so four different sweets still read as
 * one brand. Deliberately built from primitives (circles, ellipses, arcs) with
 * no gradients, masks or defs, so nothing depends on a unique DOM id and the
 * same illustration can appear twice on a page without colliding.
 */

const INK = "#4a0f22";

interface FaceProps {
  x: number;
  y: number;
  /** Uniform scale so the same face fits a small ring and a large bear. */
  s?: number;
  ink?: string;
  blush?: string;
}

function Face({ x, y, s = 1, ink = INK, blush = "#ffffff" }: FaceProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-20} cy={7} rx={5.4} ry={3.4} fill={blush} opacity={0.5} />
      <ellipse cx={20} cy={7} rx={5.4} ry={3.4} fill={blush} opacity={0.5} />
      <ellipse cx={-11} cy={0} rx={4.2} ry={5.6} fill={ink} />
      <ellipse cx={11} cy={0} rx={4.2} ry={5.6} fill={ink} />
      <circle cx={-9.5} cy={-2} r={1.5} fill="#ffffff" />
      <circle cx={12.5} cy={-2} r={1.5} fill="#ffffff" />
      <path
        d="M -7.5 10 q 7.5 7.5 15 0"
        fill="none"
        stroke={ink}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Berry Bounce Gummies                                                */
/* ------------------------------------------------------------------ */

export function GummyBear(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" role="img" {...props}>
      <title>A smiling strawberry gummy bear</title>
      {/* legs */}
      <ellipse cx={73} cy={176} rx={22} ry={17} fill="#e11d48" />
      <ellipse cx={127} cy={176} rx={22} ry={17} fill="#e11d48" />
      <ellipse cx={73} cy={176} rx={11} ry={8} fill="#fda4af" opacity={0.75} />
      <ellipse cx={127} cy={176} rx={11} ry={8} fill="#fda4af" opacity={0.75} />
      {/* arms */}
      <ellipse cx={53} cy={130} rx={15} ry={22} fill="#e11d48" transform="rotate(-22 53 130)" />
      <ellipse cx={147} cy={130} rx={15} ry={22} fill="#e11d48" transform="rotate(22 147 130)" />
      {/* ears, tucked behind the head */}
      <circle cx={72} cy={45} r={15} fill="#e11d48" />
      <circle cx={128} cy={45} r={15} fill="#e11d48" />
      <circle cx={72} cy={41} r={7} fill="#fda4af" />
      <circle cx={128} cy={41} r={7} fill="#fda4af" />
      {/* body + belly */}
      <ellipse cx={100} cy={139} rx={45} ry={45} fill="#f43f5e" />
      <ellipse cx={100} cy={143} rx={28} ry={29} fill="#fda4af" opacity={0.7} />
      {/* head */}
      <circle cx={100} cy={77} r={37} fill="#f43f5e" />
      <ellipse cx={100} cy={88} rx={19} ry={15} fill="#fda4af" opacity={0.7} />
      <ellipse cx={100} cy={83} rx={5} ry={4} fill={INK} />
      {/* gloss */}
      <ellipse
        cx={83}
        cy={60}
        rx={14}
        ry={9}
        fill="#ffffff"
        opacity={0.45}
        transform="rotate(-32 83 60)"
      />
      <ellipse
        cx={78}
        cy={124}
        rx={9}
        ry={16}
        fill="#ffffff"
        opacity={0.22}
        transform="rotate(-18 78 124)"
      />
      <Face x={100} y={72} s={0.94} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Rainbow Pop Lollies                                                 */
/* ------------------------------------------------------------------ */

/**
 * Spiral built from alternating semicircle arcs of growing radius. The radius
 * step (8) sets the gap between neighbouring arms; the stroke has to stay
 * under it or the turns merge into a solid disc.
 */
const SPIRAL =
  "M100 88 a10 10 0 0 1 20 0 a18 18 0 0 1 -36 0 a26 26 0 0 1 52 0 " +
  "a34 34 0 0 1 -68 0 a42 42 0 0 1 84 0 a50 50 0 0 1 -100 0";

export function RainbowPop(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" role="img" {...props}>
      <title>A rainbow swirl lollipop on a stick</title>
      {/* stick */}
      <rect x={94} y={140} width={12} height={58} rx={6} fill="#fff1f2" />
      <rect x={94} y={140} width={5} height={58} rx={2.5} fill="#fecdd3" />
      {/* disc */}
      <circle cx={100} cy={88} r={62} fill="#f6eaff" />
      <path d={SPIRAL} fill="none" stroke="#a855f7" strokeWidth={8} strokeLinecap="round" />
      <path
        d={SPIRAL}
        fill="none"
        stroke="#fb7185"
        strokeWidth={8}
        strokeLinecap="round"
        transform="rotate(180 100 88)"
      />
      <circle cx={100} cy={88} r={62} fill="none" stroke="#ffffff" strokeWidth={7} />
      <circle cx={100} cy={88} r={65.5} fill="none" stroke="#a855f7" strokeWidth={3} />
      <ellipse
        cx={76}
        cy={62}
        rx={17}
        ry={10}
        fill="#ffffff"
        opacity={0.6}
        transform="rotate(-34 76 62)"
      />
      <Face x={100} y={94} s={0.96} ink="#4a0f22" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Choco Cloud Bites                                                   */
/* ------------------------------------------------------------------ */

const CHOC = "#7c4526";
const CHOC_DARK = "#5a3019";
/** Warm ivory, deliberately lighter than the caramel card tint it sits on —
 *  the two used to be the same hex, so the vanilla vanished into its own
 *  background. The edge is a slightly larger copy drawn behind the fill, which
 *  gives a clean outer contour without seams where the shapes overlap. */
const CREAM = "#fffcf4";
const CREAM_EDGE = "#efd6a4";

export function ChocoCloud(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" role="img" {...props}>
      <title>A fluffy vanilla marshmallow cloud dipped in milk chocolate</title>
      {/* chocolate underside */}
      <circle cx={64} cy={126} r={32} fill={CHOC} />
      <circle cx={100} cy={112} r={41} fill={CHOC} />
      <circle cx={137} cy={128} r={29} fill={CHOC} />
      <rect x={32} y={122} width={136} height={44} rx={22} fill={CHOC} />
      {/* soft ivory edge */}
      <circle cx={66} cy={112} r={33} fill={CREAM_EDGE} />
      <circle cx={100} cy={96} r={42} fill={CREAM_EDGE} />
      <circle cx={136} cy={114} r={30} fill={CREAM_EDGE} />
      <rect x={33} y={101} width={134} height={40} rx={20} fill={CREAM_EDGE} />
      {/* marshmallow cap */}
      <circle cx={66} cy={112} r={30} fill={CREAM} />
      <circle cx={100} cy={96} r={39} fill={CREAM} />
      <circle cx={136} cy={114} r={27} fill={CREAM} />
      <rect x={36} y={104} width={128} height={34} rx={17} fill={CREAM} />
      {/* drizzle */}
      <path
        d="M60 128 q10 -14 20 -2 t20 -2 t20 2 t20 -4"
        fill="none"
        stroke={CHOC_DARK}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.55}
      />
      <ellipse cx={74} cy={86} rx={15} ry={9} fill="#ffffff" opacity={0.8} transform="rotate(-24 74 86)" />
      <Face x={100} y={99} s={0.92} ink={CHOC_DARK} blush="#f59e0b" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fizzy Galaxy Rings                                                  */
/* ------------------------------------------------------------------ */

export function FizzyRing(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" role="img" {...props}>
      <title>A sparkling blue raspberry fizzy ring</title>
      {/* torus drawn as a thick stroke — no mask needed */}
      <circle cx={100} cy={100} r={62} fill="none" stroke="#0ea5e9" strokeWidth={40} />
      <circle cx={100} cy={100} r={62} fill="none" stroke="#38bdf8" strokeWidth={30} />
      <circle cx={100} cy={100} r={72} fill="none" stroke="#e2f4fe" strokeWidth={6} />
      {/* sugar crystals */}
      <circle cx={100} cy={38} r={5} fill="#ffffff" opacity={0.85} />
      <circle cx={143} cy={57} r={4} fill="#ffffff" opacity={0.7} />
      <circle cx={162} cy={100} r={5} fill="#ffffff" opacity={0.85} />
      <circle cx={143} cy={143} r={3.6} fill="#ffffff" opacity={0.65} />
      <circle cx={57} cy={57} r={4.4} fill="#ffffff" opacity={0.8} />
      <circle cx={38} cy={100} r={4} fill="#ffffff" opacity={0.7} />
      <circle cx={57} cy={143} r={5} fill="#ffffff" opacity={0.8} />
      <circle cx={100} cy={162} r={4} fill="#ffffff" opacity={0.7} />
      <path
        d="M58 62 a58 58 0 0 1 34 -22"
        fill="none"
        stroke="#ffffff"
        strokeWidth={9}
        strokeLinecap="round"
        opacity={0.55}
      />
      <Face x={100} y={148} s={0.72} ink="#0c4a6e" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative wrapped candy — hero + CTA scenery                       */
/* ------------------------------------------------------------------ */

interface WrappedCandyProps extends SVGProps<SVGSVGElement> {
  body?: string;
  stripe?: string;
  wrapper?: string;
}

export function WrappedCandy({
  body = "#fb7185",
  stripe = "#ffffff",
  wrapper = "#fecdd3",
  ...props
}: WrappedCandyProps) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" {...props}>
      <path d="M52 100 L14 66 q-6 -5 -1 -11 l30 24 z" fill={wrapper} />
      <path d="M52 100 L14 134 q-6 5 -1 11 l30 -24 z" fill={wrapper} />
      <path d="M52 74 L16 62 q-8 -3 -6 6 l6 32 q-2 9 6 6 L52 94 z" fill={wrapper} />
      <path
        d="M148 74 L184 62 q8 -3 6 6 l-6 32 q2 9 -6 6 L148 94 z"
        fill={wrapper}
        transform="rotate(180 168 100)"
      />
      <ellipse cx={100} cy={100} rx={50} ry={38} fill={body} />
      <path d="M78 66 q-6 34 0 68" fill="none" stroke={stripe} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
      <path d="M122 66 q6 34 0 68" fill="none" stroke={stripe} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
      <ellipse cx={86} cy={84} rx={14} ry={8} fill="#ffffff" opacity={0.45} transform="rotate(-26 86 84)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative jelly bean                                               */
/* ------------------------------------------------------------------ */

export function JellyBean({ fill = "#10b981", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M42 118 q-14 -46 26 -68 q40 -22 74 4 q34 26 12 62 q-22 36 -66 32 q-32 -3 -46 -30 z"
        fill={fill}
      />
      <ellipse cx={78} cy={78} rx={20} ry={12} fill="#ffffff" opacity={0.42} transform="rotate(-28 78 78)" />
    </svg>
  );
}
