import { CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  return (
    <footer className="border-t border-[#DCE5E5] bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-medium text-[#0F2C2D]">{CLINIC_INFO.name}</p>
          <p className="mt-1 text-xs sm:text-sm text-[#5A7576] tabular-nums">
            {CLINIC_INFO.doctorName} · {CLINIC_INFO.fullLocation} · {CLINIC_INFO.whatsappDisplay}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-[#4B6667]"
        >
          <a href="#treatments" className="hover:text-[#0F2C2D] transition-colors">
            Treatments
          </a>
          <a href="#doctor" className="hover:text-[#0F2C2D] transition-colors">
            Dr. Shinde
          </a>
          <a href="#hours" className="hover:text-[#0F2C2D] transition-colors">
            Clinic Hours
          </a>
          <a href="#visit" className="hover:text-[#0F2C2D] transition-colors">
            Book Visit
          </a>
        </nav>
      </div>
    </footer>
  );
}
