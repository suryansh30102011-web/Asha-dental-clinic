import { Check } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { FallbackImage } from './FallbackImage';

interface DoctorSectionProps {
  onBookClick: () => void;
}

const CARE_PRINCIPLES = [
  {
    title: 'Clear diagnosis first',
    description:
      'Every consultation begins with a thorough oral check and plain-language explanation of options before any treatment starts.',
  },
  {
    title: 'Tooth-preserving focus',
    description:
      'Root canal therapy, composite fillings, and custom crowns prioritize keeping your natural teeth healthy and functional.',
  },
  {
    title: 'Strict sterilization protocol',
    description:
      'Autoclave-sterilized instruments and single-use consumables for every patient visit in Ambegaon Budruk.',
  },
];

export function DoctorSection({ onBookClick }: DoctorSectionProps) {
  return (
    <section id="doctor" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#E3EBEB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 min-w-0">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-[#DCE5E5] bg-[#EBF2F2] aspect-[3/4] lg:aspect-auto lg:min-h-[460px] max-h-[520px] lg:max-h-[560px]">
              <FallbackImage
                src={CLINIC_INFO.doctorImage}
                alt="Dr. Suyash T. Shinde at Asha Dental Clinic in Ambegaon Budruk, Pune"
                fallbackTitle={CLINIC_INFO.doctorName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#0F4C4C] mb-2">
                {CLINIC_INFO.doctorTitle} · {CLINIC_INFO.area}, {CLINIC_INFO.city}
              </p>

              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#0F2C2D] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {CLINIC_INFO.doctorName}
              </h2>

              <p className="mt-4 text-base text-[#455F60] leading-relaxed max-w-2xl">
                Serving families, students, and working professionals across Ambegaon Budruk and
                nearby Katraj, {CLINIC_INFO.doctorName} combines restorative precision with a calm,
                unhurried chairside manner—ideal for patients who feel anxious about dental visits.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#DCE5E5] pt-7">
                {CARE_PRINCIPLES.map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#E6F0F0] text-[#0F4C4C] shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0F2C2D]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#4B6667] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCE5E5] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#4B6667]">
                Morning and evening consultation slots available Monday to Saturday.
              </p>
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
              >
                Schedule with Dr. Shinde
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
