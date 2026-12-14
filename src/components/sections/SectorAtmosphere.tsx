import React from 'react';
import { useDiscovery, type SectorId } from '../../context/DiscoveryContext';

const VICE_TEXTURES: Partial<Record<SectorId, string>> = {
  '01': '/assets/images/miami-bay-aerial-sunset.webp',
  '02': '/assets/images/ocean-drive-cars-neon.webp',
  '03': '/assets/images/colony-hotel-neon.webp',
  '04': '/assets/images/oceanview-hotel-night.webp',
  '05': '/assets/images/datacenter-racks.webp',
  '06': '/assets/images/vice-palms-reflection.webp',
  '07': '/assets/images/vicecity-street-neon.webp',
};

const RETRO_2002_TEXTURES: Partial<Record<SectorId, string>> = {
  '01': '/assets/images/vicecity-convertible.webp',
  '02': '/assets/images/vicefm-dashboard-sunset.webp',
  '03': '/assets/images/vice-2002-palms.webp',
  '04': '/assets/images/oceanview-hotel-night.webp',
  '05': '/assets/images/vicefm-dashboard-night.webp',
  '06': '/assets/images/vicecity-street-neon.webp',
  '07': '/assets/images/boulevard-neon.webp',
};

export const SectorAtmosphere: React.FC<{ sectorId: SectorId }> = ({ sectorId }) => {
  const { theme } = useDiscovery();
  const isAlt = Number(sectorId) % 2 === 1;

  const textureUrl =
    theme === '2002'
      ? RETRO_2002_TEXTURES[sectorId] ?? '/assets/images/vice-2002-palms.webp'
      : theme === 'lux'
      ? '/assets/images/lux-piano.webp'
      : theme === 'grid'
      ? isAlt
        ? '/assets/images/tron-grid-horizon.webp'
        : '/assets/backgrounds/atlas-grid.svg'
      : theme === 'upside-down'
      ? '/assets/images/lost-memories-forest.webp'
      : VICE_TEXTURES[sectorId];

  const glowStyle: React.CSSProperties =
    theme === '2002'
      ? {
          background: isAlt
            ? 'radial-gradient(ellipse 65% 55% at 88% 18%, rgba(255, 89, 199, 0.13), transparent 70%), radial-gradient(ellipse 55% 45% at 12% 85%, rgba(255, 179, 71, 0.10), transparent 70%)'
            : 'radial-gradient(ellipse 65% 55% at 15% 22%, rgba(44, 230, 224, 0.11), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 80%, rgba(255, 89, 199, 0.10), transparent 70%)',
        }
      : theme === 'lux'
      ? {
          background: isAlt
            ? 'radial-gradient(ellipse 65% 55% at 85% 20%, rgba(225, 29, 72, 0.13), transparent 70%), radial-gradient(ellipse 55% 45% at 15% 85%, rgba(234, 179, 8, 0.09), transparent 70%)'
            : 'radial-gradient(ellipse 65% 55% at 18% 20%, rgba(234, 179, 8, 0.10), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 80%, rgba(225, 29, 72, 0.11), transparent 70%)',
        }
      : theme === 'grid'
      ? {
          background: isAlt
            ? 'radial-gradient(ellipse 65% 55% at 85% 20%, rgba(0, 229, 255, 0.12), transparent 70%), radial-gradient(ellipse 55% 45% at 15% 80%, rgba(255, 122, 0, 0.07), transparent 70%)'
            : 'radial-gradient(ellipse 65% 55% at 15% 20%, rgba(56, 189, 248, 0.11), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 80%, rgba(0, 229, 255, 0.08), transparent 70%)',
        }
      : theme === 'upside-down'
      ? {
          background: isAlt
            ? 'radial-gradient(ellipse 65% 55% at 85% 20%, rgba(220, 38, 38, 0.14), transparent 70%), radial-gradient(ellipse 55% 45% at 15% 85%, rgba(249, 115, 22, 0.08), transparent 70%)'
            : 'radial-gradient(ellipse 65% 55% at 15% 25%, rgba(239, 68, 68, 0.12), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 80%, rgba(156, 163, 175, 0.06), transparent 70%)',
        }
      : {
          background: isAlt
            ? 'radial-gradient(ellipse 65% 55% at 88% 18%, rgba(255, 79, 163, 0.10), transparent 70%), radial-gradient(ellipse 55% 45% at 12% 85%, rgba(0, 229, 255, 0.08), transparent 70%)'
            : 'radial-gradient(ellipse 65% 55% at 14% 22%, rgba(255, 153, 85, 0.09), transparent 70%), radial-gradient(ellipse 55% 45% at 86% 80%, rgba(255, 79, 163, 0.08), transparent 70%)',
        };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={glowStyle}
      />
      {textureUrl && (
        <img
          src={textureUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full object-cover opacity-[0.06] mix-blend-screen transition-opacity duration-500"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--void)]/75 via-transparent to-[var(--void)]/85"
      />
    </>
  );
};
