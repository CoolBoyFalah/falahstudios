import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 18, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true,
    ...props,
  };
}

export const Icon = {
  Overview: (p: IconProps) => (
    <svg {...base(p)}><rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" /><rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" /></svg>
  ),
  Globe: (p: IconProps) => (
    <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
  ),
  Bag: (p: IconProps) => (
    <svg {...base(p)}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
  ),
  Users: (p: IconProps) => (
    <svg {...base(p)}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" /></svg>
  ),
  Calendar: (p: IconProps) => (
    <svg {...base(p)}><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
  ),
  Chart: (p: IconProps) => (
    <svg {...base(p)}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
  ),
  Spark: (p: IconProps) => (
    <svg {...base(p)}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></svg>
  ),
  Bell: (p: IconProps) => (
    <svg {...base(p)}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
  ),
  Settings: (p: IconProps) => (
    <svg {...base(p)}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></svg>
  ),
  Tag: (p: IconProps) => (
    <svg {...base(p)}><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9Z" /><circle cx="7.5" cy="7.5" r="1.5" /></svg>
  ),
  Printer: (p: IconProps) => (
    <svg {...base(p)}><path d="M7 9V3h10v6" /><rect x="3" y="9" width="18" height="8" /><path d="M7 14h10v7H7z" /></svg>
  ),
  Star: (p: IconProps) => <svg {...base(p)}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>,
  Megaphone: (p: IconProps) => <svg {...base(p)}><path d="M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z" /><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" /></svg>,
  Plus: (p: IconProps) => <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>,
  Close: (p: IconProps) => <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>,
  Menu: (p: IconProps) => <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
  Search: (p: IconProps) => <svg {...base(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  Arrow: (p: IconProps) => <svg {...base(p)} className={`rtl-flip ${p.className ?? ""}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  Chevron: (p: IconProps) => <svg {...base(p)} className={`rtl-flip ${p.className ?? ""}`}><path d="m9 6 6 6-6 6" /></svg>,
  Trash: (p: IconProps) => <svg {...base(p)}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>,
  Check: (p: IconProps) => <svg {...base(p)}><path d="m5 12 5 5L20 7" /></svg>,
  Alert: (p: IconProps) => <svg {...base(p)}><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></svg>,
  TrendUp: (p: IconProps) => <svg {...base(p)}><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>,
  TrendDown: (p: IconProps) => <svg {...base(p)}><path d="m3 7 6 6 4-4 8 8" /><path d="M15 17h6v-6" /></svg>,
  Clock: (p: IconProps) => <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  Copy: (p: IconProps) => <svg {...base(p)}><rect x="9" y="9" width="11" height="11" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>,
  Logout: (p: IconProps) => <svg {...base(p)} className={`rtl-flip ${p.className ?? ""}`}><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" /></svg>,
  Refresh: (p: IconProps) => <svg {...base(p)}><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></svg>,
  Mail: (p: IconProps) => <svg {...base(p)}><rect x="3" y="5" width="18" height="14" /><path d="m3 7 9 6 9-6" /></svg>,
  Phone: (p: IconProps) => <svg {...base(p)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>,
  Pin: (p: IconProps) => <svg {...base(p)}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>,
};

/** The f/s mark inside its selection box. */
export function Logo({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={(size * 132) / 174.8} viewBox="-20 -97 174.8 132" className={className} aria-hidden>
      <g className="stroke-accent" strokeWidth="7" fill="none">
        <rect x="-11" y="-88" width="156.8" height="114" />
        <g className="fill-bg">
          <rect x="-16.5" y="-93.5" width="14" height="14" /><rect x="-16.5" y="17.5" width="14" height="14" />
          <rect x="137.3" y="-93.5" width="14" height="14" /><rect x="137.3" y="17.5" width="14" height="14" />
        </g>
      </g>
      <path className="fill-fg" d="M15.2 0V-39.2H2.6V-49.6H15.2V-58.8Q15.2 -63.9 18.2 -67Q21.3 -70 26.2 -70H39.2V-59.6H30.6Q27.8 -59.6 27.8 -56.6V-49.6H40.8V-39.2H27.8V0ZM42 20 71.4 -70H84L54.6 20ZM110 1.4Q100.3 1.4 94.1 -2.8Q87.9 -7 86.6 -14.8L98.2 -17.8Q98.9 -14.3 100.6 -12.3Q102.2 -10.3 104.7 -9.4Q107.1 -8.6 110 -8.6Q114.4 -8.6 116.5 -10.2Q118.6 -11.7 118.6 -14Q118.6 -16.3 116.6 -17.6Q114.6 -18.8 110.2 -19.6L107.4 -20.1Q102.2 -21.1 97.9 -22.9Q93.6 -24.6 91 -27.7Q88.4 -30.8 88.4 -35.7Q88.4 -43.1 93.8 -47Q99.2 -51 108 -51Q116.3 -51 121.8 -47.3Q127.3 -43.6 129 -37.6L117.3 -34Q116.5 -37.8 114.1 -39.4Q111.6 -41 108 -41Q104.4 -41 102.5 -39.8Q100.6 -38.5 100.6 -36.3Q100.6 -33.9 102.6 -32.8Q104.6 -31.6 108 -31L110.8 -30.5Q116.4 -29.5 121 -27.9Q125.5 -26.2 128.2 -23.2Q130.8 -20.1 130.8 -14.9Q130.8 -7.1 125.2 -2.9Q119.5 1.4 110 1.4Z" />
    </svg>
  );
}
