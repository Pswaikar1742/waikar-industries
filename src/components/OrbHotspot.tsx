import React from 'react';
import { useDiscovery } from '../context/DiscoveryContext';

interface OrbHotspotProps {
  orbNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  className?: string;
}

export const OrbHotspot: React.FC<OrbHotspotProps> = ({ orbNumber, className = '' }) => {
  const { collectedOrbs, collectOrb } = useDiscovery();
  const collected = collectedOrbs.includes(orbNumber);

  return (
    <button
      type="button"
      onClick={() => collectOrb(orbNumber)}
      title={collected ? `Orb #${orbNumber} collected` : `Collectible Orb #${orbNumber}`}
      aria-label={collected ? `Orb ${orbNumber} collected` : `Collect hidden orb ${orbNumber}`}
      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sunset)] ${
        collected
          ? 'border-[var(--sunset)] bg-[var(--sunset)]/25 text-[var(--sunset)] opacity-100'
          : 'border-[var(--border)] bg-[var(--surface)]/60 text-[var(--muted)]/40 opacity-50 hover:opacity-100 hover:border-[var(--sunset)] hover:text-[var(--sunset)]'
      } ${className}`}
    >
      <span className="font-mono-tech text-[9px] font-bold">{orbNumber}</span>
    </button>
  );
};
