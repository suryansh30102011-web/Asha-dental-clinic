import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { FallbackImage } from './FallbackImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#3D5F60] mb-4">
                <span>{CLINIC_INFO.area}, {CLINIC_INFO.city}</span>
                <span aria-hidden="true" className="mx-2 text-[#90A8A9]">·</span>
                <span>{CLINIC_INFO.doctorName}</span>
              </p>

              <h1
                className="font-display font-medium text-[#0F2C2D] tracking-tight leading-[1.12] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Thoughtful, gentle dental care for your family.
              </h1>

              <p className="text-base sm:text-lg text-[#455F60] leading-relaxed max-w-xl mb-8">
                At Asha Dental Clinic in Ambegaon Budruk, Pune, {CLINIC_INFO.doctorName} provides
                root canal treatment, dental implants, custom crowns, fillings, teeth cleaning, and
                whitening in a calm, hygienic setting.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#hours"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0F3D3E] bg-white border border-[#D4E0E0] hover:border-[#0F4C4C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
              >
                <Clock className="w-4 h-4 text-[#0F4C4C]" aria-hidden="true" />
                <span>View Clinic Hours</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl overflow-hidden border border-[#DCE5E5] bg-[#EBF2F2] aspect-[16/10] lg:aspect-auto lg:min-h-[410px]">
              <FallbackImage
                src={CLINIC_INFO.heroImage}
                alt="Bright modern dental treatment room at Asha Dental Clinic in Ambegaon Budruk, Pune"
                fallbackTitle="Asha Dental Clinic · Ambegaon Budruk"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DCE5E5] rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E6EDED]">
          <div className="p-5">
            <p className="text-xs font-medium text-[#5A7576] mb-1">Lead Doctor</p>
            <p className="text-sm font-semibold text-[#0F2C2D]">{CLINIC_INFO.doctorName}</p>
            <p className="text-xs text-[#5A7576] mt-0.5">Dental Surgeon</p>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium text-[#5A7576] mb-1">Main Location</p>
            <p className="text-sm font-semibold text-[#0F2C2D] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0F4C4C] shrink-0" aria-hidden="true" />
              <span>{CLINIC_INFO.area}, {CLINIC_INFO.city}</span>
            </p>
            <p className="text-xs text-[#5A7576] mt-0.5">Maharashtra 411046</p>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium text-[#5A7576] mb-1">Morning Hours</p>
            <p className="text-sm font-semibold text-[#0F2C2D] tabular-nums">10 AM–2 PM</p>
            <p className="text-xs text-[#5A7576] mt-0.5">Mon–Wed, Fri–Sat (Thu not listed)</p>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium text-[#5A7576] mb-1">Evening Hours</p>
            <p className="text-sm font-semibold text-[#0F2C2D] tabular-nums">5:30–9:30 PM</p>
            <p className="text-xs text-[#5A7576] mt-0.5">Mon–Sat (Mon & Thu till 9 PM)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
