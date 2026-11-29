import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#doctor', label: 'Dr. Shinde' },
  { href: '#hours', label: 'Hours' },
  { href: '#visit', label: 'Visit' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F9F9]/95 backdrop-blur-sm border-b border-[#DCE5E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0F3D3E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C4C] rounded-sm"
        >
          {CLINIC_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D5758]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#0F3D3E] hover:underline underline-offset-4 decoration-[#0F4C4C]/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C4C] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE5E5] bg-white text-[#0F3D3E] hover:bg-[#EEF4F4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#DCE5E5] bg-white px-4 py-4 space-y-2"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#1E3B3C] hover:bg-[#F1F6F6] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleBookClick}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
