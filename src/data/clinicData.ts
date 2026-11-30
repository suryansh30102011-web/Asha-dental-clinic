export type DayName =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export type TreatmentCategory = 'all' | 'restorative' | 'preventive';

export interface Treatment {
  id: string;
  number: string;
  name: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  details: string;
  visitEstimate: string;
  image?: string;
  imageAlt?: string;
}

export interface DaySchedule {
  day: DayName;
  shortDay: string;
  morning: string;
  evening: string;
  morningOpen: boolean;
  eveningOpen: boolean;
  isClosed: boolean;
}

export const CLINIC_INFO = {
  name: 'Asha Dental Clinic',
  doctorName: 'Dr. Suyash T. Shinde',
  doctorTitle: 'Lead Dental Surgeon',
  area: 'Ambegaon Budruk',
  city: 'Pune',
  region: 'Maharashtra 411046',
  fullLocation: 'Ambegaon Budruk, Pune, Maharashtra 411046',
  whatsappDisplay: '+91 93700 89720',
  whatsappDigits: '919370089720',
  heroImage: './src/assets/images/hero_dental_clinic_1795943193111.jpg',
  doctorImage: './src/assets/images/doctor_consultation_1795943193145.jpg',
} as const;

export const TREATMENTS: Treatment[] = [
  {
    id: 'root-canal-treatment',
    number: '01',
    name: 'Root Canal Treatment',
    category: 'restorative',
    categoryLabel: 'Endodontic Care',
    summary:
      'Gentle, precise endodontic therapy to relieve toothache, clear infection, and preserve your natural tooth structure.',
    details:
      'Performed under effective local anesthesia with rotary instrumentation and digital imaging to clean, disinfect, and seal root canals comfortably.',
    visitEstimate: '1–2 visits · 45–60 min',
    image: './src/assets/images/dental_care_equipment_1795943193896.jpg',
    imageAlt: 'Precision stainless steel dental mirror and ceramic tooth crown model on a clinical tray',
  },
  {
    id: 'dental-crowns',
    number: '02',
    name: 'Dental Crowns',
    category: 'restorative',
    categoryLabel: 'Prosthodontics',
    summary:
      'Custom-fitted ceramic, zirconia, and porcelain-fused crowns that restore full chewing strength and natural tooth shade.',
    details:
      'Recommended after root canal therapy or for fractured, heavily restored teeth to protect enamel and match surrounding dentition.',
    visitEstimate: '2 visits · Precision fit',
  },
  {
    id: 'dental-implants',
    number: '03',
    name: 'Dental Implants',
    category: 'restorative',
    categoryLabel: 'Implantology',
    summary:
      'Long-lasting titanium root replacements topped with custom prosthetics for single or multiple missing teeth.',
    details:
      'Carefully planned placement that preserves jawbone integrity and restores natural biting stability without altering adjacent healthy teeth.',
    visitEstimate: 'Staged care · Assessment first',
  },
  {
    id: 'dental-fillings',
    number: '04',
    name: 'Dental Fillings',
    category: 'restorative',
    categoryLabel: 'Restorative Care',
    summary:
      'Tooth-colored composite restorations that seal cavities seamlessly and halt decay before deeper nerves are affected.',
    details:
      'Shade-matched resin bonding designed to blend invisibly with natural enamel while restoring smooth, durable tooth contours.',
    visitEstimate: 'Single visit · 30–45 min',
  },
  {
    id: 'teeth-cleaning',
    number: '05',
    name: 'Teeth Cleaning',
    category: 'preventive',
    categoryLabel: 'Preventive Hygiene',
    summary:
      'Ultrasonic scaling and gentle polishing to remove plaque, tartar buildup, and surface stains for healthier gums.',
    details:
      'Routine six-month prophylaxis paired with a full periodontal and cavity check by Dr. Suyash T. Shinde.',
    visitEstimate: 'Single visit · 30–40 min',
    image: './src/assets/images/cosmetic_smile_care_1795943194248.jpg',
    imageAlt: 'Patient with a healthy, bright natural smile in soft morning daylight',
  },
  {
    id: 'teeth-whitening',
    number: '06',
    name: 'Teeth Whitening',
    category: 'preventive',
    categoryLabel: 'Cosmetic Care',
    summary:
      'Clinically supervised shade brightening that lifts deep coffee, tea, and everyday discoloration while protecting enamel.',
    details:
      'Controlled clinical bleaching protocols tailored to minimize tooth sensitivity and achieve even, natural-looking brightness.',
    visitEstimate: 'Single visit · 45–60 min',
  },
];

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  {
    day: 'Monday',
    shortDay: 'Mon',
    morning: '10 AM–2 PM',
    evening: '5:30–9 PM',
    morningOpen: true,
    eveningOpen: true,
    isClosed: false,
  },
  {
    day: 'Tuesday',
    shortDay: 'Tue',
    morning: '10 AM–2 PM',
    evening: '5:30–9:30 PM',
    morningOpen: true,
    eveningOpen: true,
    isClosed: false,
  },
  {
    day: 'Wednesday',
    shortDay: 'Wed',
    morning: '10 AM–2 PM',
    evening: '5:30–9:30 PM',
    morningOpen: true,
    eveningOpen: true,
    isClosed: false,
  },
  {
    day: 'Thursday',
    shortDay: 'Thu',
    morning: 'Not listed',
    evening: '5:30–9 PM',
    morningOpen: false,
    eveningOpen: true,
    isClosed: false,
  },
  {
    day: 'Friday',
    shortDay: 'Fri',
    morning: '10 AM–2 PM',
    evening: '5:30–9:30 PM',
    morningOpen: true,
    eveningOpen: true,
    isClosed: false,
  },
  {
    day: 'Saturday',
    shortDay: 'Sat',
    morning: '10 AM–2 PM',
    evening: '5:30–9:30 PM',
    morningOpen: true,
    eveningOpen: true,
    isClosed: false,
  },
  {
    day: 'Sunday',
    shortDay: 'Sun',
    morning: 'Closed',
    evening: 'Closed',
    morningOpen: false,
    eveningOpen: false,
    isClosed: true,
  },
];
