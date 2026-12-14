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
      className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sunset)] ${
        collected
          ? 'opacity-100 scale-110 drop-shadow-[0_0_8px_rgba(255,153,85,0.6)]'
          : 'opacity-45 hover:opacity-100 hover:scale-110'
      } ${className}`}
    >
      <img
        src={`/assets/icons/orb-${orbNumber}.svg`}
        alt={`Orb ${orbNumber}`}
        className="h-5 w-5"
      />
    </button>
  );
};
