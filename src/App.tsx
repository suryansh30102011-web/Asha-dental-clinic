import { useState } from 'react';
import { DayName, TREATMENTS } from './data/clinicData';
import { getAvailableSessionsForDay, SessionType } from './utils/clinicSchedule';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DoctorSection } from './components/DoctorSection';
import { ScheduleSection } from './components/ScheduleSection';
import { VisitAndBookingSection } from './components/VisitAndBookingSection';
import { Footer } from './components/Footer';

function scrollToBookingForm() {
  const target = document.getElementById('visit');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const nameInput = document.getElementById('patient-name');
  if (nameInput instanceof HTMLInputElement) {
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 250);
  }
}

export default function App() {
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(TREATMENTS[0].id);
  const [selectedDay, setSelectedDay] = useState<DayName>('Monday');
  const [selectedSession, setSelectedSession] = useState<SessionType | ''>('morning');

  const handleDayChange = (day: DayName) => {
    setSelectedDay(day);
    const sessions = getAvailableSessionsForDay(day);
    if (sessions.length === 0) {
      setSelectedSession('');
    } else if (!sessions.some((s) => s.type === selectedSession)) {
      setSelectedSession(sessions[0].type);
    }
  };

  const handleSelectTreatmentAndBook = (treatmentId: string) => {
    setSelectedTreatmentId(treatmentId);
    scrollToBookingForm();
  };

  const handleBookDaySession = (day: DayName, session: SessionType) => {
    setSelectedDay(day);
    setSelectedSession(session);
    scrollToBookingForm();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F9] text-[#112425]">
      <Header onBookClick={scrollToBookingForm} />
      <main className="flex-1">
        <HeroSection onBookClick={scrollToBookingForm} />
        <TreatmentsSection
          selectedTreatmentId={selectedTreatmentId}
          onSelectTreatment={handleSelectTreatmentAndBook}
        />
        <DoctorSection onBookClick={scrollToBookingForm} />
        <ScheduleSection
          selectedDay={selectedDay}
          onSelectDay={handleDayChange}
          onBookDaySession={handleBookDaySession}
        />
        <VisitAndBookingSection
          selectedTreatmentId={selectedTreatmentId}
          selectedDay={selectedDay}
          selectedSession={selectedSession}
          onTreatmentChange={setSelectedTreatmentId}
          onDayChange={handleDayChange}
          onSessionChange={setSelectedSession}
        />
      </main>
      <Footer />
    </div>
  );
}
