import { useState, type ReactNode } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  children?: ReactNode;
}

export function MediaFrame({
  src,
  alt,
  aspectClass,
  className = '',
  imgClassName = '',
  eager = false,
  children,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative block w-full overflow-hidden rounded-[11px] bg-[#181920] ${aspectClass} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1C1D24] to-[#111216] p-4 text-center">
          <span className="h-8 w-8 rounded-lg bg-[#FF6B00]/15 border border-[#FF6B00]/30 flex items-center justify-center text-[#FF7A1A] font-display font-bold text-xs">
            3D
          </span>
          <span className="text-xs text-[#9EA2AE] line-clamp-2">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`relative z-[1] block h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {children}
    </div>
  );
}
