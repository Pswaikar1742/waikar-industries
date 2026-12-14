import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface CreditItem {
  asset: string;
  author: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
  modifications: string;
}

const CREDITS: CreditItem[] = [
  {
    asset: 'miami-sunset-hero.webp / -mobile.webp',
    author: 'Joe deSousa',
    license: 'CC0 1.0 Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Miami_Sunset_(45863661094).jpg',
    modifications: 'Resized (1440px / 800px) and converted to WebP',
  },
  {
    asset: 'ocean-drive-neon.webp',
    author: 'Radomianin',
    license: 'Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Carlyle_(neon_sign),_Miami_Beach,_east_view_up,_2018-08-21.jpg',
    modifications: 'Resized (1400px) and converted to WebP',
  },
  {
    asset: 'boulevard-neon.webp',
    author: 'Radomianin',
    license: 'Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Boulevard_Hotel_(Neon_sign),_Miami_Beach.jpg',
    modifications: 'Resized (1600px) and converted to WebP',
  },
  {
    asset: 'miami-aerial-night.webp',
    author: 'Murray Foubister',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Downtown_Miami_from_the_air_at_night_(12259733223).jpg',
    modifications: 'Resized (1600px) and converted to WebP',
  },
  {
    asset: 'vice-2002-palms.webp',
    author: 'Barry haynes',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_sunset_from_Key_Biscayne_off_the_causeway_with_the_shore_and_water_in_the_foreground_with_coconut_trees_and_the_Miami,_FL_skyline_and_storm_clouds_to_the_west_lit_up_by_the_setting_sun_2014-04-25.jpg',
    modifications: 'Resized (1200px) and converted to WebP',
  },
  {
    asset: 'lux-piano.webp',
    author: 'Rhona-Mae Arca',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Grand_piano_action_-_Behind_the_Keys,_at_piano_shop_Steinway_Pianos_of_Calgary.jpg',
    modifications: 'Resized (1200px) and converted to WebP',
  },
  {
    asset: 'vintage-typewriter.webp',
    author: 'Florian Klauer (Unsplash)',
    license: 'CC0 1.0 Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vintage_typewriter_(Unsplash).jpg',
    modifications: 'Resized (900px) and converted to WebP',
  },
  {
    asset: 'datacenter-racks.webp',
    author: 'Carl Lender',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg',
    modifications: 'Resized (1400px) and converted to WebP',
  },
  {
    asset: 'raven-perched.webp',
    author: 'Diliff',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Corvus_corax_(Common_Raven),_Yosemite_NP,_CA,_US_-_Diliff.jpg',
    modifications: 'Resized (900px) and converted to WebP',
  },
  {
    asset: 'lost-memories-forest.webp',
    author: 'Mick Garratt (Geograph Britain and Ireland)',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunlight_peeks_through_the_ethereal_mist,_through_the_towering_columns_of_trees_-_geograph.org.uk_-_7706553.jpg',
    modifications: 'Resized (900px) and converted to WebP',
  },
  {
    asset: 'bamc-seminar-1..3.webp',
    author: 'Prathmesh Waikar (BAMC JNEC)',
    license: 'Owner Event Photos — Authorized for Publication',
    sourceUrl: 'https://www.linkedin.com/company/blackbox-ai-mavericks-club-jnec/',
    modifications: 'Resized (1200px), converted to WebP; audience non-identifiable',
  },
  {
    asset: 'spotify-wrapped-1..2.webp & gta-vi-memorabilia.webp',
    author: 'Prathmesh Waikar',
    license: 'Personal Memorabilia — Owner Authorized',
    sourceUrl: 'https://github.com/Pswaikar1742/waikar-industries',
    modifications: 'Cropped status bar, share UI, and identifiers; converted to WebP',
  },
];

export const CreditsModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Asset Credits and Licenses"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#10141E] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--grid)]">
              Open Attribution
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-[var(--text)]">
              Asset Credits & Licenses
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 p-1.5 text-[var(--muted)] hover:text-white"
            aria-label="Close credits"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          {CREDITS.map((c) => (
            <div key={c.asset} className="rounded-xl bg-white/[0.03] p-3.5 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[var(--text)] font-medium">{c.asset}</span>
                {c.licenseUrl ? (
                  <a
                    href={c.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--gold)] hover:underline"
                  >
                    {c.license}
                  </a>
                ) : (
                  <span className="text-[var(--gold)]">{c.license}</span>
                )}
              </div>
              <p className="text-[var(--muted)]">
                Author: <span className="text-[var(--text)]/90">{c.author}</span> •{' '}
                {c.modifications}
              </p>
              <a
                href={c.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--grid)] hover:underline"
              >
                Original Source <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
