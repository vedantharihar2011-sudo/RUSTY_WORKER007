interface ConceptHouseLogoProps {
  className?: string;
}

export function ConceptHouseLogo({ className = 'h-12 w-12' }: ConceptHouseLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="CONCEPT HOUSE emblem: red sloping roof sheltering blue C and yellow H"
    >
      <rect width="64" height="64" rx="14" fill="#0F172A" />
      <path
        d="M11 30L32 13L53 30"
        stroke="#D91E2A"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 32C22 32 18 35.5 18 41C18 46.5 22 50 27 50"
        stroke="#3B82F6"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M35 32V50M46 32V50M35 41H46"
        stroke="#FACC15"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
