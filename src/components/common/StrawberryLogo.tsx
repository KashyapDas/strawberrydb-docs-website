import { useId } from 'react';

interface StrawberryLogoProps {
  className?: string;
  size?: number;
  withGlow?: boolean;
}

export function StrawberryLogo({
  className = '',
  size = 32,
  withGlow = false,
}: StrawberryLogoProps) {
  const uid = useId().replace(/:/g, '');
  const berryId = `sbd-berry-${uid}`;
  const leafId = `sbd-leaf-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-label="StrawberryDB logo"
      className={`${withGlow ? 'drop-shadow-[0_0_18px_rgba(244,63,94,0.55)]' : ''} ${className}`}
    >
      <defs>
        <linearGradient id={berryId} x1="16" y1="18" x2="50" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="48%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id={leafId} x1="20" y1="6" x2="44" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <path d="M32 6C32 9 33.5 11.5 34 14" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M32 58C23 58 12.5 44 12.5 29.5C12.5 20.5 20.5 16 32 16C43.5 16 51.5 20.5 51.5 29.5C51.5 44 41 58 32 58Z"
        fill={`url(#${berryId})`}
      />
      <path
        d="M19 26.5C19.5 21.8 24 19.5 28 19.5"
        stroke="#ffe4e6"
        strokeOpacity="0.55"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M32 17.5C27 12.5 20 11.5 16 14.5C19.5 17 22 20 26 20.5C28 20.8 30 19.5 32 17.5Z"
        fill={`url(#${leafId})`}
      />
      <path
        d="M32 17.5C37 12.5 44 11.5 48 14.5C44.5 17 42 20 38 20.5C36 20.8 34 19.5 32 17.5Z"
        fill={`url(#${leafId})`}
      />
      <path
        d="M32 14C28.5 14 25.5 18 26.5 22.5C29 21 30.8 19.2 32 17.8C33.2 19.2 35 21 37.5 22.5C38.5 18 35.5 14 32 14Z"
        fill="#22c55e"
      />
      <ellipse cx="23" cy="29" rx="1.6" ry="2.4" transform="rotate(-12 23 29)" fill="#fde68a" />
      <ellipse cx="32" cy="27" rx="1.6" ry="2.4" fill="#fde68a" />
      <ellipse cx="41" cy="29" rx="1.6" ry="2.4" transform="rotate(12 41 29)" fill="#fde68a" />
      <ellipse cx="26.5" cy="38" rx="1.6" ry="2.4" transform="rotate(-8 26.5 38)" fill="#fde68a" />
      <ellipse cx="37.5" cy="38" rx="1.6" ry="2.4" transform="rotate(8 37.5 38)" fill="#fde68a" />
      <ellipse cx="32" cy="46.5" rx="1.6" ry="2.4" fill="#fde68a" />
    </svg>
  );
}
