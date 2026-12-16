interface MadovaEmblemProps {
  size?: number;
  className?: string;
}

/**
 * Proprietary visual identity for Madova:
 * Concentric lunar prism & orbital breath rings in pastel glacier, lavender, and rose.
 * Strictly no generic robot, antenna, or chatbot icon metaphors.
 */
export function MadovaEmblem({ size = 24, className = '' }: MadovaEmblemProps) {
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
        <linearGradient id="madovaOrbitOuter" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#83B9E0" />
          <stop offset="50%" stopColor="#D9C9F0" />
          <stop offset="100%" stopColor="#EBA8D1" />
        </linearGradient>
        <linearGradient id="madovaPrismCore" x1="15" y1="12" x2="33" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B9DDF2" />
          <stop offset="55%" stopColor="#D9C9F0" />
          <stop offset="100%" stopColor="#F2C6DE" />
        </linearGradient>
      </defs>

      {/* Outer celestial arc */}
      <circle
        cx="24"
        cy="24"
        r="19.5"
        stroke="url(#madovaOrbitOuter)"
        strokeWidth="2.6"
        strokeDasharray="86 18 14 14"
        strokeLinecap="round"
      />

      {/* Inner tilted orbital ellipse */}
      <ellipse
        cx="24"
        cy="24"
        rx="14.5"
        ry="9.2"
        transform="rotate(-28 24 24)"
        stroke="#20212B"
        strokeWidth="1.5"
        strokeOpacity="0.88"
      />

      {/* Luminous crescent-prism core */}
      <path
        d="M24 12.5C26.4 18.2 29.8 21.6 35.5 24C29.8 26.4 26.4 29.8 24 35.5C21.6 29.8 18.2 26.4 12.5 24C18.2 21.6 21.6 18.2 24 12.5Z"
        fill="url(#madovaPrismCore)"
        stroke="#20212B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Opaque pearl center */}
      <circle cx="24" cy="24" r="2.5" fill="#F8F7FC" stroke="#20212B" strokeWidth="1.2" />
    </svg>
  );
}
