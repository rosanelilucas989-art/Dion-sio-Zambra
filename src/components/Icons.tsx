import type { BenefitItem } from '../data/salesContent';

export function ArrowRightIcon({ className = 'w-[17px] h-[17px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function TrustIcon({
  kind,
  className = 'w-3.5 h-3.5',
}: {
  kind: 'lock' | 'bolt' | 'shield';
  className?: string;
}) {
  if (kind === 'lock') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect x="4" y="10" width="16" height="10" rx="2.5" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
    );
  }
  if (kind === 'bolt') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M13 2.5L4.5 14H11l-1 7.5L19.5 10H13l1-7.5z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l8 3v6c0 5-3.4 8.4-8 9.5C7.4 20.4 4 17 4 12V6l8-3z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </svg>
  );
}

export function BenefitIcon({ id }: { id: BenefitItem['id'] }) {
  const cls = 'w-[38px] h-[38px] text-[#FF7A1A]';
  if (id === 'brain') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M9.5 4A3 3 0 0 0 6.6 6.2 3 3 0 0 0 4.4 11a3 3 0 0 0 1.4 4.6A3 3 0 0 0 9.5 20a1.8 1.8 0 0 0 1.8-1.8V5.8A1.8 1.8 0 0 0 9.5 4z" />
        <path d="M14.5 4a3 3 0 0 1 2.9 2.2A3 3 0 0 1 19.6 11a3 3 0 0 1-1.4 4.6A3 3 0 0 1 14.5 20a1.8 1.8 0 0 1-1.8-1.8V5.8A1.8 1.8 0 0 1 14.5 4z" />
      </svg>
    );
  }
  if (id === 'screens') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="12.5" rx="2.5" />
        <path d="M8.5 21h7M12 17v4" />
        <path d="M4.5 4l15 13.5" />
      </svg>
    );
  }
  if (id === 'creativity') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M6.5 3.5h11l3.5 6-9 11-9-11z" />
        <path d="M3.2 9.5h17.6M9 3.5l-2.5 6L12 20.5l5.5-11-2.5-6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <circle cx="8.5" cy="7" r="3" />
      <circle cx="17" cy="8.5" r="2.4" />
      <path d="M2.5 19.5c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M15.5 19.5c0-2.4 1.4-4.5 3.4-5.4" />
    </svg>
  );
}

export function FiveStarsIcon() {
  return (
    <svg width="64" height="11" viewBox="0 0 76 13" className="block mt-1" role="img" aria-label="5 estrellas">
      {[0, 16, 32, 48, 64].map((x) => (
        <path
          key={x}
          transform={`translate(${x}, 0)`}
          d="M6.5.7l1.72 3.49 3.85.56-2.78 2.71.65 3.84L6.5 9.49 3.06 11.3l.66-3.84L.93 4.75l3.85-.56z"
          fill="#FFB400"
        />
      ))}
    </svg>
  );
}

export function HeartBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="#FF6B00" className="w-[13px] h-[13px] block" aria-hidden="true">
      <path d="M12 20.5l-1.5-1.3C5.1 14.4 2 11.6 2 8.2 2 5.6 4 3.6 6.5 3.6c1.6 0 3.1.8 3.9 2 .8-1.2 2.3-2 3.9-2C16.8 3.6 19 5.6 19 8.2c0 3.4-3.1 6.2-8.5 11z" />
    </svg>
  );
}

export function FeatureKindIcon({ kind }: { kind: 'star' | 'check' | 'gift' }) {
  if (kind === 'star') {
    return (
      <svg className="flex-none w-4 h-4 mt-0.5 block" viewBox="0 0 24 24" fill="#FFB400" aria-hidden="true">
        <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.44 6.19 20.5 7.3 14.03 2.6 9.45l6.5-.95z" />
      </svg>
    );
  }
  if (kind === 'gift') {
    return (
      <svg className="flex-none w-4 h-4 mt-0.5 block text-[#FF8533]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="10" width="17" height="10.5" rx="1.5" stroke="currentColor" strokeWidth={2} />
        <path d="M2.5 6.5h19V10h-19zM12 6.5v14" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
        <path d="M12 6.5S10.5 3 8.5 3 6 6.5 8.5 6.5M12 6.5s1.5-3.5 3.5-3.5S18 6.5 15.5 6.5" stroke="currentColor" strokeWidth={2} />
      </svg>
    );
  }
  return (
    <svg className="flex-none w-4 h-4 mt-0.5 block" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#FF7A1A" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PaperPrimeCubeLogo() {
  return (
    <svg viewBox="0 0 32 32" className="w-[26px] h-[26px] block" aria-hidden="true">
      <polygon points="16,3 29,10 16,17 3,10" fill="#FFA454" />
      <polygon points="3,10 16,17 16,29 3,22" fill="#FF6B00" />
      <polygon points="29,10 16,17 16,29 29,22" fill="#C84600" />
    </svg>
  );
}

/**
 * Clean orange-and-black Spanish "APROBADO ✓" scalloped seal positioned
 * cleanly over the original Portuguese badge corner on met-03.webp.
 */
export function SpanishApprovedSealOverlay() {
  return (
    <div
      className="pointer-events-none absolute top-[1%] right-[1%] z-10 w-[32%] aspect-square select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 128" className="w-full h-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]">
        {/* Ribbon tails fully covering original corner ribbon */}
        <path d="M68 82 L106 116 L90 125 L56 92 Z" fill="#A63600" />
        <path d="M78 74 L118 102 L104 115 L66 86 Z" fill="#FF7A1A" />
        {/* Outer dark-orange seal */}
        <circle cx="58" cy="54" r="50" fill="#111216" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="58" cy="54" r="43" fill="#E8590C" stroke="#FFB469" strokeWidth="2.5" strokeDasharray="4 3" />
        {/* Three tiny stars */}
        <circle cx="46" cy="29" r="2" fill="#FFFFFF" />
        <polygon points="58,21 60,26 65,26 61,29 62.5,34 58,31 53.5,34 55,29 51,26 56,26" fill="#FFFFFF" />
        <circle cx="70" cy="29" r="2" fill="#FFFFFF" />
        {/* Spanish APROBADO text with comfortable breathing room */}
        <text
          x="58"
          y="56"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Montserrat, sans-serif"
          fontWeight="800"
          fontSize="11.2"
          letterSpacing="0.4"
        >
          APROBADO
        </text>
        {/* Checkmark */}
        <path
          d="M47 68 L55 76 L71 60"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
