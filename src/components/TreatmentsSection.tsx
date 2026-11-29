import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { TREATMENTS, Treatment, TreatmentCategory } from '../data/clinicData';
import { filterTreatments } from '../utils/clinicSchedule';
import { FallbackImage } from './FallbackImage';

interface TreatmentsSectionProps {
  selectedTreatmentId: string;
  onSelectTreatment: (treatmentId: string) => void;
}

const FILTER_OPTIONS: { id: TreatmentCategory; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'restorative', label: 'Restorative' },
  { id: 'preventive', label: 'Preventive & Cosmetic' },
];

export function TreatmentsSection({
  selectedTreatmentId,
  onSelectTreatment,
}: TreatmentsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<TreatmentCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('root-canal-treatment');

  const visibleTreatments = filterTreatments(TREATMENTS, activeFilter);

  const toggleDetails = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section id="treatments" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#E3EBEB] bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl min-w-0">
            <p className="text-sm font-medium text-[#0F4C4C] mb-2">Clinical Services</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#0F2C2D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Six core treatments under one roof
            </h2>
            <p className="mt-3 text-base text-[#4B6667] leading-relaxed">
              From saving aching teeth with root canal therapy to preventive scaling, whitening,
              crowns, fillings, and implants—every procedure is clearly explained beforehand.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter dental treatments"
            className="inline-flex max-w-full md:shrink-0 overflow-x-auto items-center gap-1 p-1 rounded-lg bg-[#EFF4F4] border border-[#DCE5E5] self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C] ${
                    isActive
                      ? 'bg-white text-[#0F2C2D] shadow-xs'
                      : 'text-[#4B6667] hover:text-[#0F2C2D]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTreatments.map((treatment: Treatment) => {
            const isExpanded = expandedId === treatment.id;
            const isSelected = selectedTreatmentId === treatment.id;

            return (
              <article
                key={treatment.id}
                className={`flex flex-col justify-between rounded-xl border transition-colors bg-[#FAFBFB] ${
                  isSelected
                    ? 'border-[#0F4C4C] bg-[#F3F8F8]'
                    : 'border-[#DCE5E5] hover:border-[#B6CACA]'
                }`}
              >
                <div>
                  {treatment.image ? (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#DCE5E5] bg-[#EBF2F2]">
                      <FallbackImage
                        src={treatment.image}
                        alt={treatment.imageAlt || treatment.name}
                        fallbackTitle={treatment.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full rounded-t-xl border-b border-[#DCE5E5] bg-[#EFF5F5] px-6 py-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[#0F4C4C]">
                        <span className="font-display text-3xl font-medium tracking-tight tabular-nums">
                          {treatment.number}
                        </span>
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="opacity-70"
                        >
                          <path d="M7 3c-2.2 0-4 1.9-4 4.5 0 2.1.7 4 1.4 6 .8 2.2 1.4 5.5 2.6 5.5 1.1 0 1.4-2.8 2.5-4.3.6-.8 1.5-1.2 2.5-1.2s1.9.4 2.5 1.2c1.1 1.5 1.4 4.3 2.5 4.3 1.2 0 1.8-3.3 2.6-5.5.7-2 1.4-3.9 1.4-6C21 4.9 19.2 3 17 3c-1.8 0-3.2 1-5 1S8.8 3 7 3z" />
                        </svg>
                      </div>
                      <p className="text-xs font-medium text-[#4B6667]">
                        {treatment.categoryLabel} · {treatment.visitEstimate}
                      </p>
                    </div>
                  )}

                  <div className="p-6">
                    {treatment.image && (
                      <p className="text-xs font-medium text-[#5A7576] tabular-nums mb-2">
                        {treatment.number} · {treatment.categoryLabel}
                      </p>
                    )}

                    <h3 className="text-xl font-semibold text-[#0F2C2D] tracking-tight">
                      {treatment.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#4B6667] leading-relaxed">
                      {treatment.summary}
                    </p>

                    <p className="mt-3 text-xs font-medium text-[#3D5F60] tabular-nums">
                      {treatment.visitEstimate}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#E6EDED]">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleDetails(treatment.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C4C] hover:text-[#0A3334] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C] rounded-sm"
                      >
                        <span>{isExpanded ? 'Hide clinical note' : 'What to expect'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <p className="mt-2.5 text-xs sm:text-sm text-[#455F60] leading-relaxed">
                          {treatment.details}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#CBD9D9] bg-white text-[#0F3D3E] hover:bg-[#0F4C4C] hover:text-white hover:border-[#0F4C4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                  >
                    <span>Book {treatment.name}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
