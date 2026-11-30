import {
  DayName,
  DaySchedule,
  Treatment,
  TreatmentCategory,
  WEEKLY_SCHEDULE,
} from '../data/clinicData';

export type SessionType = 'morning' | 'evening';

export interface SessionOption {
  type: SessionType;
  label: string;
  hours: string;
}

export interface AppointmentFormInput {
  patientName: string;
  phone: string;
  treatmentId: string;
  day: DayName;
  session: SessionType | '';
  notes: string;
}

export interface AppointmentRecord {
  id: string;
  reference: string;
  patientName: string;
  phone: string;
  treatmentId: string;
  treatmentName: string;
  day: DayName;
  sessionLabel: string;
  notes: string;
  createdAt: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AppointmentFormInput, string>>;
}

export function getScheduleForDay(day: DayName): DaySchedule {
  const found = WEEKLY_SCHEDULE.find((item) => item.day === day);
  if (!found) {
    return WEEKLY_SCHEDULE[0];
  }
  return found;
}

export function getAvailableSessionsForDay(day: DayName): SessionOption[] {
  const schedule = getScheduleForDay(day);
  const sessions: SessionOption[] = [];

  if (schedule.morningOpen) {
    sessions.push({
      type: 'morning',
      label: `Morning (${schedule.morning})`,
      hours: schedule.morning,
    });
  }

  if (schedule.eveningOpen) {
    sessions.push({
      type: 'evening',
      label: `Evening (${schedule.evening})`,
      hours: schedule.evening,
    });
  }

  return sessions;
}

export function filterTreatments(
  treatments: Treatment[],
  category: TreatmentCategory,
): Treatment[] {
  if (category === 'all') {
    return treatments;
  }
  return treatments.filter((treatment) => treatment.category === category);
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateAppointmentInput(
  input: AppointmentFormInput,
  availableTreatmentIds: string[],
): ValidationResult {
  const errors: Partial<Record<keyof AppointmentFormInput, string>> = {};
  const trimmedName = input.patientName.trim();

  if (trimmedName.length < 2) {
    errors.patientName = 'Please enter the patient name (at least 2 characters).';
  }

  const normalizedPhone = normalizeIndianPhone(input.phone);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!availableTreatmentIds.includes(input.treatmentId)) {
    errors.treatmentId = 'Please select a dental treatment.';
  }

  const schedule = getScheduleForDay(input.day);
  if (schedule.isClosed) {
    errors.day = 'The clinic is closed on Sunday. Please choose Monday–Saturday.';
  } else {
    const sessions = getAvailableSessionsForDay(input.day);
    const matchesSession = sessions.some((item) => item.type === input.session);
    if (!input.session || !matchesSession) {
      errors.session =
        input.day === 'Thursday'
          ? 'Thursday morning hours are not listed. Please select the Evening (5:30–9 PM) session.'
          : 'Please choose an available morning or evening session.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createBookingReference(day: DayName, sequenceNumber: number): string {
  const shortDay = getScheduleForDay(day).shortDay.toUpperCase();
  const padded = String(100 + sequenceNumber).padStart(3, '0');
  return `ADC-${shortDay}-${padded}`;
}

export function buildWhatsAppBookingUrl(
  record: AppointmentRecord,
  clinicWhatsappDigits: string,
): string {
  const lines = [
    `Hello Dr. Suyash T. Shinde (Asha Dental Clinic),`,
    `I would like to request an appointment:`,
    `Reference: ${record.reference}`,
    `Patient Name: ${record.patientName}`,
    `Mobile: ${record.phone}`,
    `Treatment: ${record.treatmentName}`,
    `Preferred Day: ${record.day}`,
    `Session: ${record.sessionLabel}`,
  ];

  if (record.notes.trim().length > 0) {
    lines.push(`Notes: ${record.notes.trim()}`);
  }

  return `https://wa.me/${clinicWhatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildGeneralWhatsAppUrl(clinicWhatsappDigits: string): string {
  const message =
    'Hello Dr. Suyash T. Shinde (Asha Dental Clinic, Ambegaon Budruk, Pune), I would like to enquire about an appointment.';
  return `https://wa.me/${clinicWhatsappDigits}?text=${encodeURIComponent(message)}`;
}
