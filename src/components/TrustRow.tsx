import { TRUST_BADGES } from '../data/salesContent';
import { TrustIcon } from './Icons';

export function TrustRow({
  variant = 'dark',
  className = 'mt-3.5',
}: {
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const textColor = variant === 'light' ? 'text-white/90' : 'text-[#A2A6B3]';
  const iconColor = variant === 'light' ? 'text-[#FFB469]' : 'text-[#FF7A1A]';

  return (
    <ul className={`list-none p-0 flex justify-center flex-wrap gap-x-[26px] gap-y-2 ${className}`}>
      {TRUST_BADGES.map((item) => (
        <li
          key={item.id}
          className={`inline-flex items-center gap-1.5 text-[0.74rem] font-semibold ${textColor}`}
        >
          <TrustIcon kind={item.id} className={`w-3.5 h-3.5 flex-none ${iconColor}`} />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
