import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONTACT } from '../config/travelData';

interface NavbarProps {
  onBookClick: () => void;
  savedCount: number;
  onOpenBookings: () => void;
}

const NAV_LINKS = [
  { label: 'Routes', href: '#routes' },
  { label: 'Spiritual Tours', href: '#spiritual-tours' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Trust', href: '#trust' },
  { label: 'QR Code', href: '#qr-studio' },
];

export function Navbar({ onBookClick, savedCount, onOpenBookings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E4E2DC] bg-[#FBFBF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#171A19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85A17]"
        >
          {BRAND_CONTACT.brandName}
        </a>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#525855]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#171A19] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85A17]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#C85A17] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A9490F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
          >
            Book a Cab
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E4E2DC] text-[#171A19] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C85A17]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E4E2DC] bg-[#FBFBF9] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-md px-3 text-base font-medium text-[#171A19] hover:bg-[#F3F2EE]"
              >
                {link.label}
              </a>
            ))}
            {savedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBookings();
                }}
                className="flex h-11 items-center rounded-md px-3 text-left text-base font-medium text-[#525855] hover:bg-[#F3F2EE]"
              >
                My Bookings ({savedCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 flex h-11 w-full items-center justify-center rounded-md bg-[#C85A17] px-4 text-sm font-medium text-white hover:bg-[#A9490F]"
            >
              Book a Cab
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
