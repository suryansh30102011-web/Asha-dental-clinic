import { useEffect, useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { CLINIC_INFO, DayName, TREATMENTS, WEEKLY_SCHEDULE } from '../data/clinicData';
import {
  AppointmentFormInput,
  AppointmentRecord,
  buildGeneralWhatsAppUrl,
  buildWhatsAppBookingUrl,
  createBookingReference,
  getAvailableSessionsForDay,
  normalizeIndianPhone,
  SessionType,
  validateAppointmentInput,
} from '../utils/clinicSchedule';

interface VisitAndBookingSectionProps {
  selectedTreatmentId: string;
  selectedDay: DayName;
  selectedSession: SessionType | '';
  onTreatmentChange: (treatmentId: string) => void;
  onDayChange: (day: DayName) => void;
  onSessionChange: (session: SessionType | '') => void;
}

const STORAGE_KEY = 'asha_dental_appointment_requests_v1';

export function VisitAndBookingSection({
  selectedTreatmentId,
  selectedDay,
  selectedSession,
  onTreatmentChange,
  onDayChange,
  onSessionChange,
}: VisitAndBookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormInput, string>>>({});
  const [latestConfirmation, setLatestConfirmation] = useState<AppointmentRecord | null>(null);
  const [requests, setRequests] = useState<AppointmentRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AppointmentRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedLocation, setCopiedLocation] = useState(false);

  const availableSessions = getAvailableSessionsForDay(selectedDay);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [requests]);

  const handleCopyLocation = async () => {
    const text = `${CLINIC_INFO.name}, ${CLINIC_INFO.fullLocation}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback copy state still confirms action cleanly without window.alert
    }
    setCopiedLocation(true);
    window.setTimeout(() => setCopiedLocation(false), 2500);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const input: AppointmentFormInput = {
      patientName,
      phone,
      treatmentId: selectedTreatmentId,
      day: selectedDay,
      session: selectedSession,
      notes,
    };

    const validation = validateAppointmentInput(
      input,
      TREATMENTS.map((t) => t.id),
    );

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const treatment = TREATMENTS.find((t) => t.id === selectedTreatmentId)!;
    const sessionOption = availableSessions.find((s) => s.type === selectedSession)!;
    const nextCount = requests.length + 1;

    const record: AppointmentRecord = {
      id: `${Date.now()}-${nextCount}`,
      reference: createBookingReference(selectedDay, nextCount),
      patientName: patientName.trim(),
      phone: normalizeIndianPhone(phone),
      treatmentId: treatment.id,
      treatmentName: treatment.name,
      day: selectedDay,
      sessionLabel: sessionOption.label,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setRequests((prev) => [record, ...prev]);
    setLatestConfirmation(record);
    setErrors({});
    setPatientName('');
    setPhone('');
    setNotes('');
  };

  const handleRemoveRequest = (id: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    if (latestConfirmation?.id === id) {
      setLatestConfirmation(null);
    }
  };

  const generalWhatsAppUrl = buildGeneralWhatsAppUrl(CLINIC_INFO.whatsappDigits);

  return (
    <section id="visit" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#E3EBEB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#0F4C4C] mb-2">Location & Visit</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#0F2C2D] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Visit us in Ambegaon Budruk, Pune
              </h2>
              <p className="mt-3 text-base text-[#4B6667] leading-relaxed">
                Conveniently located for patients across Ambegaon Budruk, Katraj, and nearby
                neighbourhoods. Request your preferred morning or evening slot online or via
                WhatsApp.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#DCE5E5] bg-white space-y-5">
              <div>
                <p className="text-xs font-medium text-[#5A7576] mb-1">Main Clinic</p>
                <p className="text-base font-semibold text-[#0F2C2D]">{CLINIC_INFO.name}</p>
                <p className="text-sm text-[#455F60] mt-0.5">{CLINIC_INFO.doctorName}</p>
              </div>

              <div className="pt-4 border-t border-[#E8EFEF] flex items-start justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#0F4C4C] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#1E3B3C]">
                    <p className="font-medium">Ambegaon Budruk</p>
                    <p className="text-[#4B6667]">Pune, Maharashtra 411046</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLocation}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F4C4C] bg-[#EDF4F4] hover:bg-[#DFECEC] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                >
                  {copiedLocation ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Location</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 border-t border-[#E8EFEF] flex items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#0F4C4C] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#1E3B3C]">
                    <p className="font-medium tabular-nums">{CLINIC_INFO.whatsappDisplay}</p>
                    <p className="text-xs text-[#4B6667]">Clinic Phone & WhatsApp</p>
                  </div>
                </div>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#E8EFEF] text-xs text-[#4B6667] space-y-1.5">
                <p className="font-semibold text-[#0F2C2D]">Before your visit</p>
                <p>
                  Please carry any recent dental X-rays or ongoing medication list if visiting for
                  root canal evaluation, dental crowns, or implants.
                </p>
                <p>
                  Thursday morning hours are not listed—Thursday appointments are scheduled during
                  the evening session (5:30–9 PM).
                </p>
              </div>
            </div>

            {requests.length > 0 && (
              <div className="p-6 rounded-xl border border-[#DCE5E5] bg-white">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm font-semibold text-[#0F2C2D]">
                    Your Requested Visits ({requests.length})
                  </h3>
                </div>
                <ul className="space-y-3">
                  {requests.map((item) => (
                    <li
                      key={item.id}
                      className="p-3.5 rounded-lg border border-[#E6EDED] bg-[#FAFBFB] flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#0F4C4C] tabular-nums">
                          {item.reference} · {item.day}
                        </p>
                        <p className="text-sm font-semibold text-[#0F2C2D] truncate">
                          {item.treatmentName}
                        </p>
                        <p className="text-xs text-[#4B6667] mt-0.5 tabular-nums">
                          {item.patientName} · {item.sessionLabel}
                        </p>
                        <a
                          href={buildWhatsAppBookingUrl(item, CLINIC_INFO.whatsappDigits)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C4C] hover:underline underline-offset-4"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveRequest(item.id)}
                        aria-label={`Cancel request ${item.reference} for ${item.patientName}`}
                        className="p-2 text-[#5A7576] hover:text-[#9F2D2D] hover:bg-[#F9ECEC] rounded-md transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-[#DCE5E5] bg-white">
              <div className="mb-6">
                <h3 className="font-display text-2xl font-medium text-[#0F2C2D]">
                  Request an Appointment
                </h3>
                <p className="mt-1.5 text-sm text-[#4B6667]">
                  Choose a treatment and preferred session with {CLINIC_INFO.doctorName}.
                </p>
              </div>

              {latestConfirmation && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 p-5 rounded-xl border border-[#B7D6D6] bg-[#EFF7F7] space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#0F4C4C] tabular-nums">
                        Request Prepared · Ref {latestConfirmation.reference}
                      </p>
                      <p className="mt-1 text-base font-semibold text-[#0F2C2D]">
                        {latestConfirmation.patientName} — {latestConfirmation.treatmentName}
                      </p>
                      <p className="mt-1 text-sm text-[#3D5758] tabular-nums">
                        {latestConfirmation.day} · {latestConfirmation.sessionLabel}
                      </p>
                      <p className="mt-2 text-xs text-[#4B6667]">
                        Send this booking summary to {CLINIC_INFO.whatsappDisplay} on WhatsApp so
                        the clinic receives your request immediately.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLatestConfirmation(null)}
                      className="px-3 py-1.5 text-xs font-medium text-[#0F4C4C] bg-white border border-[#CBD9D9] hover:border-[#0F4C4C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppBookingUrl(
                        latestConfirmation,
                        CLINIC_INFO.whatsappDigits,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Booking on WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-[#0F2C2D] mb-1.5"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="patient-name"
                      name="patientName"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errors.patientName) {
                          setErrors((prev) => ({ ...prev, patientName: undefined }));
                        }
                      }}
                      placeholder="e.g. Aarav Kulkarni"
                      aria-invalid={Boolean(errors.patientName)}
                      aria-describedby={errors.patientName ? 'patient-name-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD9D9] bg-[#FAFBFB] text-[#0F2C2D] placeholder:text-[#7D9394] focus:bg-white focus:outline-2 focus:outline-[#0F4C4C] focus:border-transparent"
                    />
                    {errors.patientName && (
                      <p id="patient-name-error" role="alert" className="mt-1.5 text-xs text-[#9F2D2D]">
                        {errors.patientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-[#0F2C2D] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="e.g. 98220 12345"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'patient-phone-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD9D9] bg-[#FAFBFB] text-[#0F2C2D] placeholder:text-[#7D9394] tabular-nums focus:bg-white focus:outline-2 focus:outline-[#0F4C4C] focus:border-transparent"
                    />
                    {errors.phone && (
                      <p id="patient-phone-error" role="alert" className="mt-1.5 text-xs text-[#9F2D2D]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="treatment-select"
                      className="block text-sm font-medium text-[#0F2C2D] mb-1.5"
                    >
                      Treatment Needed
                    </label>
                    <select
                      id="treatment-select"
                      name="treatmentId"
                      value={selectedTreatmentId}
                      onChange={(e) => {
                        onTreatmentChange(e.target.value);
                        if (errors.treatmentId) {
                          setErrors((prev) => ({ ...prev, treatmentId: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.treatmentId)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD9D9] bg-[#FAFBFB] text-[#0F2C2D] focus:bg-white focus:outline-2 focus:outline-[#0F4C4C] focus:border-transparent"
                    >
                      {TREATMENTS.map((treatment) => (
                        <option key={treatment.id} value={treatment.id}>
                          {treatment.name}
                        </option>
                      ))}
                    </select>
                    {errors.treatmentId && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9F2D2D]">
                        {errors.treatmentId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="day-select"
                      className="block text-sm font-medium text-[#0F2C2D] mb-1.5"
                    >
                      Preferred Day
                    </label>
                    <select
                      id="day-select"
                      name="day"
                      value={selectedDay}
                      onChange={(e) => {
                        onDayChange(e.target.value as DayName);
                        setErrors((prev) => ({
                          ...prev,
                          day: undefined,
                          session: undefined,
                        }));
                      }}
                      aria-invalid={Boolean(errors.day)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD9D9] bg-[#FAFBFB] text-[#0F2C2D] focus:bg-white focus:outline-2 focus:outline-[#0F4C4C] focus:border-transparent"
                    >
                      {WEEKLY_SCHEDULE.map((item) => (
                        <option key={item.day} value={item.day}>
                          {item.day} {item.isClosed ? '(Closed)' : ''}
                        </option>
                      ))}
                    </select>
                    {errors.day && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9F2D2D]">
                        {errors.day}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset>
                  <legend className="block text-sm font-medium text-[#0F2C2D] mb-2">
                    Preferred Session ({selectedDay})
                  </legend>

                  {availableSessions.length === 0 ? (
                    <div className="p-3.5 rounded-lg border border-[#E2D4D4] bg-[#FBF6F6] text-xs text-[#7D2929]">
                      The clinic is closed on Sunday. Please select Monday through Saturday.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {availableSessions.map((option) => {
                        const isChecked = selectedSession === option.type;
                        return (
                          <button
                            key={option.type}
                            type="button"
                            aria-pressed={isChecked}
                            onClick={() => {
                              onSessionChange(option.type);
                              if (errors.session) {
                                setErrors((prev) => ({ ...prev, session: undefined }));
                              }
                            }}
                            className={`px-4 py-3 text-sm font-medium rounded-lg border text-left transition-colors tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C] ${
                              isChecked
                                ? 'border-[#0F4C4C] bg-[#EDF5F5] text-[#0F2C2D]'
                                : 'border-[#CBD9D9] bg-[#FAFBFB] text-[#455F60] hover:border-[#8EAEAF]'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {selectedDay === 'Thursday' && (
                    <p className="mt-2 text-xs text-[#5A7576]">
                      Note: Thursday morning hours are not listed; evening visits run 5:30–9 PM.
                    </p>
                  )}

                  {errors.session && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9F2D2D]">
                      {errors.session}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-sm font-medium text-[#0F2C2D] mb-1.5"
                  >
                    Symptoms or Notes (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any tooth sensitivity, pain duration, or questions for Dr. Shinde..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD9D9] bg-[#FAFBFB] text-[#0F2C2D] placeholder:text-[#7D9394] focus:bg-white focus:outline-2 focus:outline-[#0F4C4C] focus:border-transparent"
                  />
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                  >
                    Confirm Appointment Request
                  </button>
                  <p className="text-xs text-[#5A7576]">
                    Prepares your booking summary with a one-tap WhatsApp link to{' '}
                    <span className="tabular-nums">{CLINIC_INFO.whatsappDisplay}</span>.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
