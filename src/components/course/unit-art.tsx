import type { ReactNode } from "react";

/** Original pictograms and scenery for the roadmap. One per unit, in course order. */
const line = { fill: "none", stroke: "currentColor", strokeWidth: 4.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const PICTOGRAMS: ReactNode[] = [
  // Greetings: two speech bubbles
  <><path d="M6 10h26a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H18l-9 8v-8H6a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="currentColor" /><path {...line} d="M42 22h0a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-1v6l-7-6h-9" /></>,
  // Personal information: ID card
  <><rect {...line} x="4" y="10" width="40" height="29" rx="5" /><circle cx="15" cy="21" r="4.5" fill="currentColor" /><path d="M8 33c1-9 13-9 14 0z" fill="currentColor" /><path {...line} d="M28 20h9M28 29h9" /></>,
  // Family
  <><circle cx="11" cy="12" r="5" fill="currentColor" /><circle cx="37" cy="12" r="5" fill="currentColor" /><circle cx="24" cy="23" r="4" fill="currentColor" /><path d="M3 43V26q0-6 8-6t8 6v17zM29 43V26q0-6 8-6t8 6v17zM18 43V34q0-5 6-5t6 5v9z" fill="currentColor" /></>,
  // Time
  <><circle {...line} cx="24" cy="24" r="19" /><path {...line} d="M24 13v12l8 5" /></>,
  // Likes: heart
  <path d="M24 43C10 33 4 26 4 17.5 4 11 9 7 14.5 7c4 0 7.500 2 9.500 5.500C26 9 29.500 7 33.500 7 39 7 44 11 44 17.500 44 26 38 33 24 43z" fill="currentColor" />,
  // Food and drinks: cup
  <><path d="M7 20h28v11a12 12 0 0 1-12 12h-4A12 12 0 0 1 7 31z" fill="currentColor" /><path {...line} d="M36 23h3a6 6 0 0 1 0 12h-4M15 5q4 4 0 9M26 5q4 4 0 9" /></>,
  // Home
  <><path {...line} d="M5 22 24 6l19 16" /><path d="M10 23 24 12l14 11v20H29V31H19v12h-9z" fill="currentColor" /></>,
  // City and directions: map pin
  <path d="M24 3C15 3 8 10 8 19c0 11 16 26 16 26s16-15 16-26c0-9-7-16-16-16zm0 22a6.500 6.500 0 1 1 0-13 6.500 6.500 0 0 1 0 13z" fill="currentColor" fillRule="evenodd" />,
  // Shopping: bag
  <><path d="M9 16h30l3 28H6z" fill="currentColor" /><path {...line} d="M17 19v-7a7 7 0 0 1 14 0v7" /></>,
  // Ability, needs and requests: raised hand
  <path d="M15 24V11a3 3 0 0 1 6 0v11h1V7a3 3 0 0 1 6 0v15h1V9a3 3 0 0 1 6 0v15h1v-9a3 3 0 0 1 6 0v17c0 8-6 13-13 13h-3c-5 0-8-3-11-7L8 29c-2-4 2-6 5-3z" fill="currentColor" />,
  // Weather: sun and cloud
  <><circle cx="17" cy="16" r="8" fill="currentColor" /><path {...line} d="M17 3v1M4 16h1M7 6l1 1M28 6l-1 1" /><path d="M20 42a9 9 0 0 1-1-18 11 11 0 0 1 20 3 7.500 7.500 0 0 1-1 15z" fill="currentColor" /></>,
  // Plans and invitations: calendar
  <><rect {...line} x="6" y="10" width="36" height="33" rx="5" /><path {...line} d="M6 20h36M15 5v9M33 5v9M16 31l6 6 11-11" /></>,
];

export const UNIT_COLORS = [
  ["#c99cf7", "#a877e8"],
  ["#f7bd62", "#ee9a3f"],
  ["#66c8f5", "#3aa5e8"],
  ["#9bda5e", "#6cbb36"],
  ["#fb8fa8", "#ec627f"],
  ["#5fd6c4", "#2fb5a2"],
] as const;
export const unitColor = (n: number) => UNIT_COLORS[(n - 1) % UNIT_COLORS.length];

export function Pictogram({ unit, className }: { unit: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {PICTOGRAMS[(unit - 1) % PICTOGRAMS.length]}
    </svg>
  );
}

/** A hexagon with a point at the top, as a stop on the road. */
export function Hexagon({ unit }: { unit: number }) {
  const [light, dark] = unitColor(unit);
  const shape = "M50 6 89 28.500v47L50 98 11 75.500v-47z";
  return (
    <svg viewBox="0 0 100 108" className="absolute inset-0 size-full drop-shadow-lg" aria-hidden="true">
      <defs>
        <linearGradient id={`hex-${unit}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <path d={shape} transform="translate(0 6)" fill="#cfe0fa" stroke="#cfe0fa" strokeWidth="12" strokeLinejoin="round" />
      <path d={shape} fill={`url(#hex-${unit})`} stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
    </svg>
  );
}

/** Faint world, landmarks and travel things behind the road. Repeats down the page. */
export function Scenery({ width, height }: { width: number; height: number }) {
  return (
    <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <pattern id="scenery" width={width} height={height} patternUnits="userSpaceOnUse">
          <g fill="#fff" opacity="0.1">
            {/* land */}
            <path d="M40 30q50-25 110-8t40 45q-30 12-45 40t-40 8q5-30-35-38T40 30zM250 210q45-30 95-8l15 50q-35 5-40 40t-35 20q-15-40-40-45t5-57zM20 420q40-15 70 10t20 60q-30 5-35 45t-30 20q-5-50-30-65t5-70zM190 560q60-20 100 15t60 20v55q-50 20-80-10t-75-20q-30-35-5-60z" />
          </g>
          <g fill="#2257b8" opacity="0.22">
            {/* tower */}
            <path d="M58 150h4l3 40 10 44 14 36H76q-16-22-32 0H31l14-36 10-44z" />
            {/* balloons */}
            <path d="M304 96a24 24 0 0 1 24 24c0 15-17 24-19 36h-10c-2-12-19-21-19-36a24 24 0 0 1 24-24zm-7 64h14v11h-14zM338 150a13 13 0 0 1 13 13c0 8-9 13-10 20h-6c-1-7-10-12-10-20a13 13 0 0 1 13-13z" />
            {/* plane */}
            <path d="m150 352 62-4q14 0 14 7t-14 7l-18 1-22 30h-11l11-30-22 2-9 11h-7l5-17-5-17h7l9 11 22 1-11-27h11l22 25z" />
            {/* windmill */}
            <path d="M296 520h26l10 76h-46zM309 508l-40-28 8-11 34 30 30-38 11 9-33 38 34 30-9 11-35-32-30 36-11-9z" />
            {/* arched bridge */}
            <path d="M20 650h150v10h-8v32h-12a20 22 0 0 0-40 0h-20a20 22 0 0 0-40 0H38v-32H20zM34 632h4v18h-4zM74 632h4v18h-4zM114 632h4v18h-4zM154 632h4v18h-4z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#scenery)" />
    </svg>
  );
}
