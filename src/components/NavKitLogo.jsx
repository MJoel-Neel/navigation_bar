export default function NavKitLogo({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nk1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
        <linearGradient id="nk2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#fda4af" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#190b10" />
      <rect x="2" y="2" width="60" height="60" rx="12" fill="none" stroke="url(#nk1)" strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="10" y="15" width="44" height="8" rx="4" fill="url(#nk1)" />
      <circle cx="16" cy="19" r="2" fill="#190b10" opacity="0.55" />
      <rect x="10" y="28" width="30" height="7" rx="3.5" fill="url(#nk2)" />
      <rect x="10" y="40" width="38" height="7" rx="3.5" fill="#fb7185" opacity="0.65" />
      <circle cx="48" cy="31.5" r="2.2" fill="#190b10" opacity="0.45" />
    </svg>
  )
}