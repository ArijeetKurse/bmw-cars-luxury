interface Props {
  className?: string;
  size?: number;
}

export function BmwLogo({ className = "", size = 40 }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-label="BMW"
    >
      <defs>
        <radialGradient id="bmwOuter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <linearGradient id="bmwRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c8c8c8" />
          <stop offset="50%" stopColor="#666" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#bmwOuter)" stroke="url(#bmwRing)" strokeWidth="3" />
      <circle cx="50" cy="50" r="35" fill="#fff" />
      <path d="M50 15 A35 35 0 0 1 85 50 L50 50 Z" fill="#00AEEF" />
      <path d="M50 85 A35 35 0 0 1 15 50 L50 50 Z" fill="#00AEEF" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="#000" strokeWidth="2" />
      <text
        x="50" y="11"
        textAnchor="middle"
        fill="#fff"
        fontSize="9"
        fontWeight="bold"
        fontFamily="Arial"
      >B</text>
      <text x="32" y="58" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="Arial">M</text>
      <text x="58" y="58" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="Arial">W</text>
    </svg>
  );
}
