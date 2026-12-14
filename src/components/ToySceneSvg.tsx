export type SceneKey = 'blocks' | 'rocket' | 'train' | 'bot';

interface ToySceneSvgProps {
  scene: SceneKey;
}

export function ToySceneSvg({ scene }: ToySceneSvgProps) {
  if (scene === 'blocks') {
    return (
      <svg
        viewBox="0 0 420 260"
        className="w-full h-full"
        role="img"
        aria-label="Child stacking red, blue, and yellow wooden blocks"
      >
        <rect x="0" y="0" width="420" height="260" fill="#F1F5F9" />
        <ellipse cx="210" cy="218" rx="152" ry="15" fill="#E2E8F0" />
        <g className="anim-child-bob">
          <rect x="115" y="180" width="44" height="16" rx="8" fill="#1D4ED8" />
          <rect x="108" y="188" width="38" height="14" rx="7" fill="#1E40AF" />
          <rect x="98" y="124" width="44" height="58" rx="16" fill="#D91E2A" />
          <rect x="102" y="120" width="36" height="11" rx="5" fill="#EAB308" />
          <circle cx="120" cy="94" r="24" fill="#F3C19D" />
          <path d="M96 90 C96 68 144 68 144 90 C138 78 104 78 96 90 Z" fill="#1E293B" />
          <circle cx="128" cy="92" r="2.6" fill="#0F172A" />
          <circle cx="115" cy="92" r="2.6" fill="#0F172A" />
          <path d="M116 102 Q122 108 128 102" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
          <g className="anim-arm-stack">
            <path d="M136 137 L182 130" stroke="#F3C19D" strokeWidth="12" strokeLinecap="round" />
            <circle cx="185" cy="129" r="7" fill="#F3C19D" />
          </g>
        </g>
        <g>
          <rect x="210" y="174" width="66" height="36" rx="6" fill="#EAB308" stroke="#CA8A04" strokeWidth="1.5" />
          <text x="243" y="197" textAnchor="middle" fill="#0F172A" fontWeight="800" fontSize="14">C</text>
          <g className="anim-block-mid">
            <rect x="218" y="136" width="54" height="36" rx="6" fill="#1D4ED8" stroke="#1E40AF" strokeWidth="1.5" />
            <text x="245" y="159" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="14">H</text>
          </g>
          <g className="anim-block-top">
            <path d="M245 94 L278 132 L212 132 Z" fill="#D91E2A" stroke="#B91C1C" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
    );
  }

  if (scene === 'rocket') {
    return (
      <svg
        viewBox="0 0 420 260"
        className="w-full h-full"
        role="img"
        aria-label="Child playing with a wooden rocket"
      >
        <rect x="0" y="0" width="420" height="260" fill="#F1F5F9" />
        <ellipse cx="210" cy="218" rx="152" ry="15" fill="#E2E8F0" />
        <path d="M80 88 Q210 34 345 102" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />
        <g className="anim-child-bob">
          <rect x="115" y="174" width="18" height="38" rx="8" fill="#1E40AF" />
          <rect x="141" y="174" width="18" height="38" rx="8" fill="#1E40AF" />
          <rect x="112" y="122" width="50" height="58" rx="16" fill="#1D4ED8" />
          <circle cx="137" cy="146" r="9" fill="#EAB308" />
          <circle cx="137" cy="92" r="23" fill="#F3BA8E" />
          <path d="M114 88 C116 66 158 66 160 88 C150 76 124 76 114 88 Z" fill="#0F172A" />
          <circle cx="131" cy="90" r="2.5" fill="#0F172A" />
          <circle cx="145" cy="90" r="2.5" fill="#0F172A" />
          <path d="M132 100 Q138 106 145 99" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
          <g className="anim-arm-wave">
            <path d="M158 132 L205 104" stroke="#F3BA8E" strokeWidth="11" strokeLinecap="round" />
            <circle cx="207" cy="102" r="6.5" fill="#F3BA8E" />
          </g>
        </g>
        <g className="anim-rocket-fly">
          <path d="M222 106 L204 120 L216 111 L210 127 L230 112 Z" fill="#EAB308" />
          <g transform="translate(262, 78) rotate(-32)">
            <path d="M-18 -34 C0 -58 0 -58 18 -34 L18 22 L-18 22 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <path d="M-16 -28 C0 -54 0 -54 16 -28 Z" fill="#D91E2A" />
            <circle cx="0" cy="-6" r="9" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2" />
            <path d="M-18 4 L-32 24 L-18 22 Z" fill="#EAB308" />
            <path d="M18 4 L32 24 L18 22 Z" fill="#EAB308" />
          </g>
        </g>
      </svg>
    );
  }

  if (scene === 'train') {
    return (
      <svg
        viewBox="0 0 420 260"
        className="w-full h-full"
        role="img"
        aria-label="Child rolling a wooden train along track"
      >
        <rect x="0" y="0" width="420" height="260" fill="#F1F5F9" />
        <rect x="46" y="208" width="328" height="8" rx="4" fill="#CBD5E1" />
        <path d="M60 212 H360" stroke="#64748B" strokeWidth="2" strokeDasharray="10 14" opacity="0.6" />
        <g className="anim-child-bob">
          <rect x="74" y="168" width="44" height="36" rx="10" fill="#1E40AF" />
          <rect x="78" y="114" width="44" height="58" rx="16" fill="#EAB308" />
          <circle cx="100" cy="87" r="22" fill="#F3C19D" />
          <path d="M78 82 C80 62 120 62 122 82 Z" fill="#1E293B" />
          <circle cx="94" cy="86" r="2.4" fill="#0F172A" />
          <circle cx="108" cy="86" r="2.4" fill="#0F172A" />
          <path d="M96 95 Q102 101 109 95" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M118 136 L154 158" stroke="#F3C19D" strokeWidth="11" strokeLinecap="round" />
        </g>
        <g className="anim-train-ride">
          <circle cx="295" cy="118" r="8" fill="#CBD5E1" className="anim-steam" />
          <circle cx="282" cy="102" r="11" fill="#E2E8F0" className="anim-steam" />
          <rect x="172" y="166" width="52" height="30" rx="6" fill="#1D4ED8" />
          <rect x="180" y="152" width="36" height="14" rx="4" fill="#EAB308" />
          <circle cx="186" cy="200" r="8" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="212" cy="200" r="8" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
          <rect x="224" y="184" width="12" height="5" fill="#64748B" />
          <rect x="236" y="158" width="70" height="38" rx="8" fill="#D91E2A" />
          <rect x="236" y="134" width="34" height="28" rx="5" fill="#1E40AF" />
          <rect x="243" y="140" width="20" height="14" rx="3" fill="#E0F2FE" />
          <rect x="286" y="136" width="12" height="22" rx="3" fill="#EAB308" />
          <circle cx="254" cy="200" r="9" fill="#0F172A" stroke="#EAB308" strokeWidth="2.5" />
          <circle cx="288" cy="200" r="9" fill="#0F172A" stroke="#EAB308" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full"
      role="img"
      aria-label="Child playing with logic labyrinth and spinning top"
    >
      <rect x="0" y="0" width="420" height="260" fill="#F1F5F9" />
      <ellipse cx="210" cy="218" rx="152" ry="15" fill="#E2E8F0" />
      <g className="anim-child-bob">
        <rect x="96" y="172" width="44" height="22" rx="9" fill="#1E40AF" />
        <rect x="94" y="120" width="48" height="58" rx="16" fill="#D91E2A" />
        <circle cx="118" cy="91" r="23" fill="#F3BA8E" />
        <path d="M95 86 C98 64 138 64 141 86 Z" fill="#1E293B" />
        <circle cx="112" cy="89" r="2.5" fill="#0F172A" />
        <circle cx="126" cy="89" r="2.5" fill="#0F172A" />
        <path d="M113 99 Q119 105 126 99" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
        <g className="anim-arm-wave">
          <path d="M138 136 L172 116" stroke="#F3BA8E" strokeWidth="11" strokeLinecap="round" />
        </g>
      </g>
      <g className="anim-bot-hop">
        <line x1="230" y1="92" x2="230" y2="110" stroke="#64748B" strokeWidth="3" />
        <circle cx="230" cy="88" r="6" fill="#EAB308" />
        <rect x="202" y="110" width="56" height="40" rx="12" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="218" cy="129" r="6" fill="#E0F2FE" />
        <circle cx="242" cy="129" r="6" fill="#E0F2FE" />
        <path d="M220 141 H240" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" />
        <rect x="206" y="154" width="48" height="44" rx="10" fill="#D91E2A" />
        <rect x="218" y="166" width="24" height="18" rx="4" fill="#EAB308" />
        <rect x="212" y="198" width="12" height="10" rx="4" fill="#94A3B8" />
        <rect x="236" y="198" width="12" height="10" rx="4" fill="#94A3B8" />
      </g>
      <g className="anim-top-spin">
        <rect x="308" y="144" width="8" height="18" rx="3" fill="#EAB308" />
        <ellipse cx="312" cy="168" rx="28" ry="11" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2" />
        <path d="M286 170 L312 206 L338 170 Z" fill="#D91E2A" />
      </g>
    </svg>
  );
}
