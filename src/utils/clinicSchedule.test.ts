import test from 'node:test';
import assert from 'node:assert/strict';
import { TREATMENTS, WEEKLY_SCHEDULE } from '../data/clinicData';
import {
  buildGeneralWhatsAppUrl,
  buildWhatsAppBookingUrl,
  createBookingReference,
  filterTreatments,
  getAvailableSessionsForDay,
  getScheduleForDay,
  normalizeIndianPhone,
  validateAppointmentInput,
} from './clinicSchedule';

const treatmentIds = TREATMENTS.map((item) => item.id);

test('weekly schedule matches all 7 days accurately', () => {
  assert.equal(WEEKLY_SCHEDULE.length, 7);

  const mon = getScheduleForDay('Monday');
  assert.equal(mon.morning, '10 AM–2 PM');
  assert.equal(mon.evening, '5:30–9 PM');

  const thu = getScheduleForDay('Thursday');
  assert.equal(thu.morning, 'Not listed');
  assert.equal(thu.morningOpen, false);
  assert.equal(thu.evening, '5:30–9 PM');
  assert.equal(thu.eveningOpen, true);

  const sun = getScheduleForDay('Sunday');
  assert.equal(sun.morning, 'Closed');
  assert.equal(sun.evening, 'Closed');
  assert.equal(sun.isClosed, true);
});

test('available sessions exclude Thursday morning and Sunday completely', () => {
  const tuesdaySessions = getAvailableSessionsForDay('Tuesday');
  assert.equal(tuesdaySessions.length, 2);
  assert.equal(tuesdaySessions[1].hours, '5:30–9:30 PM');

  const thursdaySessions = getAvailableSessionsForDay('Thursday');
  assert.equal(thursdaySessions.length, 1);
  assert.equal(thursdaySessions[0].type, 'evening');
  assert.equal(thursdaySessions[0].hours, '5:30–9 PM');

  const sundaySessions = getAvailableSessionsForDay('Sunday');
  assert.equal(sundaySessions.length, 0);
});

test('treatment filtering returns exact subsets', () => {
  assert.equal(filterTreatments(TREATMENTS, 'all').length, 6);
  assert.equal(filterTreatments(TREATMENTS, 'restorative').length, 4);
  assert.equal(filterTreatments(TREATMENTS, 'preventive').length, 2);
});

test('phone normalization handles +91, 0 prefix, and formatting spaces', () => {
  assert.equal(normalizeIndianPhone('+91 98220 12345'), '9822012345');
  assert.equal(normalizeIndianPhone('09822012345'), '9822012345');
  assert.equal(normalizeIndianPhone('98220-12345'), '9822012345');
});

test('appointment validation enforces name, phone, open day, and session availability', () => {
  const invalidEmpty = validateAppointmentInput(
    {
      patientName: '',
      phone: '123',
      treatmentId: 'root-canal-treatment',
      day: 'Sunday',
      session: '',
      notes: '',
    },
    treatmentIds,
  );
  assert.equal(invalidEmpty.valid, false);
  assert.ok(invalidEmpty.errors.patientName);
  assert.ok(invalidEmpty.errors.phone);
  assert.ok(invalidEmpty.errors.day);

  const invalidThursdayMorning = validateAppointmentInput(
    {
      patientName: 'Aarav Kulkarni',
      phone: '9822012345',
      treatmentId: 'root-canal-treatment',
      day: 'Thursday',
      session: 'morning',
      notes: '',
    },
    treatmentIds,
  );
  assert.equal(invalidThursdayMorning.valid, false);
  assert.ok(invalidThursdayMorning.errors.session);

  const validBooking = validateAppointmentInput(
    {
      patientName: 'Aarav Kulkarni',
      phone: '+91 98220 12345',
      treatmentId: 'root-canal-treatment',
      day: 'Thursday',
      session: 'evening',
      notes: 'Tooth sensitivity on upper left',
    },
    treatmentIds,
  );
  assert.equal(validBooking.valid, true);
  assert.deepEqual(validBooking.errors, {});
});

test('booking reference formats predictably', () => {
  assert.equal(createBookingReference('Tuesday', 1), 'ADC-TUE-101');
  assert.equal(createBookingReference('Saturday', 12), 'ADC-SAT-112');
});

test('WhatsApp booking URL encodes clinic digits and booking details', () => {
  const url = buildWhatsAppBookingUrl(
    {
      id: '1',
      reference: 'ADC-THU-101',
      patientName: 'Aarav Kulkarni',
      phone: '9822012345',
      treatmentId: 'root-canal-treatment',
      treatmentName: 'Root Canal Treatment',
      day: 'Thursday',
      sessionLabel: 'Evening (5:30–9 PM)',
      notes: 'Tooth pain',
      createdAt: '30 Nov 2026',
    },
    '919370089720',
  );

  assert.ok(url.startsWith('https://wa.me/919370089720?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('ADC-THU-101'));
  assert.ok(decoded.includes('Aarav Kulkarni'));
  assert.ok(decoded.includes('9822012345'));
  assert.ok(decoded.includes('Root Canal Treatment'));
  assert.ok(decoded.includes('Thursday'));
  assert.ok(decoded.includes('Evening (5:30–9 PM)'));
  assert.ok(decoded.includes('Tooth pain'));
});

test('general WhatsApp URL targets clinic number', () => {
  const url = buildGeneralWhatsAppUrl('919370089720');
  assert.ok(url.startsWith('https://wa.me/919370089720?text='));
});
