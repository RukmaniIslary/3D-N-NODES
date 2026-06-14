import { cn } from "@/lib/utils";

interface SneakerSvgProps {
  className?: string;
  primary?: string;
  secondary?: string;
}

/** A stylized side-profile sneaker silhouette.
 *  Pure SVG so it stays crisp at any size and themes via props. */
export function SneakerSvg({
  className,
  primary = "#ffffff",
  secondary = "#11131d",
}: SneakerSvgProps) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-hidden
    >
      <defs>
        <linearGradient id={`body-${primary}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={primary} stopOpacity="0.95" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`sole-${primary}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f4f6fb" />
          <stop offset="100%" stopColor="#c9d2e3" />
        </linearGradient>
      </defs>

      {/* Sole */}
      <path
        d="M18 168c0-10 8-14 22-15l300-8c20-1 42 6 42 22 0 12-10 18-28 18H44c-16 0-26-6-26-17z"
        fill={`url(#sole-${primary})`}
      />
      {/* Midsole accent */}
      <path
        d="M22 158c40 8 120 12 190 11 60-1 110-5 160-13 6 4 10 9 10 15H30c-6 0-9-6-8-13z"
        fill={primary}
        opacity="0.35"
      />

      {/* Upper body */}
      <path
        d="M40 158c-4-30 4-58 30-74 22-13 40-12 70-6 18 4 30-2 48-12 22-12 44-18 70-12 30 7 50 30 60 64 4 14 5 30 4 44l-282 4c-6 0-9-3-10-7z"
        fill={`url(#body-${primary})`}
      />

      {/* Toe cap */}
      <path
        d="M40 158c-3-22 1-42 18-58 8 12 12 30 12 56l-20 8c-5 1-9-1-10-6z"
        fill={secondary}
        opacity="0.55"
      />

      {/* Swoosh / accent stripe */}
      <path
        d="M120 150c40-30 110-58 190-62-50 22-96 44-150 70-14 6-30 6-40-8z"
        fill={primary}
        opacity="0.9"
      />

      {/* Laces */}
      <g stroke={secondary} strokeWidth="6" strokeLinecap="round" opacity="0.65">
        <line x1="210" y1="70" x2="250" y2="86" />
        <line x1="206" y1="90" x2="248" y2="104" />
        <line x1="204" y1="110" x2="246" y2="122" />
      </g>

      {/* Collar */}
      <path
        d="M250 56c20-8 40-8 58 2-10 6-22 10-36 12-12 2-20-6-22-14z"
        fill={secondary}
        opacity="0.5"
      />

      {/* Highlight */}
      <path
        d="M90 96c30-20 70-32 120-36-44 16-82 34-112 52-8-4-10-10-8-16z"
        fill="#ffffff"
        opacity="0.18"
      />
    </svg>
  );
}
