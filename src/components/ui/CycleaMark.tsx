interface CycleaMarkProps {
  size?: number;
  className?: string;
}

export function CycleaMark({ size = 40, className = '' }: CycleaMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 opacity-100 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cycleaPastelRing" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#83B9E0" />
          <stop offset="52%" stopColor="#D9C9F0" />
          <stop offset="100%" stopColor="#EBA8D1" />
        </linearGradient>
        <linearGradient id="cycleaPastelDrop" x1="16" y1="14" x2="32" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#83B9E0" />
          <stop offset="55%" stopColor="#B9DDF2" />
          <stop offset="100%" stopColor="#EBA8D1" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="url(#cycleaPastelRing)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="100 26"
      />
      <path
        d="M24 13.5C24 13.5 31.5 21.2 31.5 26.5C31.5 30.6421 28.1421 34 24 34C19.8579 34 16.5 30.6421 16.5 26.5C16.5 21.2 24 13.5 24 13.5Z"
        fill="url(#cycleaPastelDrop)"
        stroke="#20212B"
        strokeWidth="1.35"
      />
      <circle cx="21.5" cy="25.5" r="2" fill="#F8F7FC" />
    </svg>
  );
}
