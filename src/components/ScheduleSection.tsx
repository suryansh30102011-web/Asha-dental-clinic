import { Calendar, Clock } from 'lucide-react';
import { DayName, WEEKLY_SCHEDULE } from '../data/clinicData';
import { getAvailableSessionsForDay, getScheduleForDay, SessionType } from '../utils/clinicSchedule';

interface ScheduleSectionProps {
  selectedDay: DayName;
  onSelectDay: (day: DayName) => void;
  onBookDaySession: (day: DayName, session: SessionType) => void;
}

export function ScheduleSection({
  selectedDay,
  onSelectDay,
  onBookDaySession,
}: ScheduleSectionProps) {
  const activeDaySchedule = getScheduleForDay(selectedDay);
  const availableSessions = getAvailableSessionsForDay(selectedDay);

  return (
    <section id="hours" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#E3EBEB] bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 min-w-0">
            <p className="text-sm font-medium text-[#0F4C4C] mb-2">Weekly Schedule</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-medium text-[#0F2C2D] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Clinic Hours
            </h2>
            <p className="mt-3 text-base text-[#4B6667] leading-relaxed">
              Morning and late-evening sessions accommodate work and school schedules in Ambegaon
              Budruk, Pune. Select any day to check open slots.
            </p>

            <div className="mt-6 p-5 rounded-xl border border-[#DCE5E5] bg-[#F7F9F9]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2C2D]">
                <Calendar className="w-4 h-4 text-[#0F4C4C]" aria-hidden="true" />
                <span>Selected Day: {activeDaySchedule.day}</span>
              </div>

              {activeDaySchedule.isClosed ? (
                <p className="mt-2.5 text-sm text-[#5A7576]">
                  Asha Dental Clinic is closed on Sundays. Please choose Monday through Saturday to
                  book an appointment.
                </p>
              ) : (
                <div className="mt-3 space-y-2.5">
                  <div className="text-xs text-[#4B6667] space-y-1 tabular-nums">
                    <p>
                      <span className="font-medium text-[#0F2C2D]">Morning:</span>{' '}
                      {activeDaySchedule.morning}
                    </p>
                    <p>
                      <span className="font-medium text-[#0F2C2D]">Evening:</span>{' '}
                      {activeDaySchedule.evening}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {availableSessions.map((session) => (
                      <button
                        key={session.type}
                        type="button"
                        onClick={() => onBookDaySession(activeDaySchedule.day, session.type)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0F4C4C] hover:bg-[#0B393A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                      >
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Book {session.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 min-w-0">
            <div className="overflow-x-auto rounded-xl border border-[#DCE5E5] bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#DCE5E5] bg-[#F3F7F7]">
                    <th scope="col" className="py-3.5 px-3.5 sm:px-5 text-xs font-semibold text-[#3D5758]">
                      Day
                    </th>
                    <th scope="col" className="py-3.5 px-3 sm:px-5 text-xs font-semibold text-[#3D5758]">
                      Morning
                    </th>
                    <th scope="col" className="py-3.5 px-3 sm:px-5 text-xs font-semibold text-[#3D5758]">
                      Evening
                    </th>
                    <th
                      scope="col"
                      className="hidden sm:table-cell py-3.5 px-5 text-xs font-semibold text-[#3D5758] text-right"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EFEF] text-xs sm:text-sm">
                  {WEEKLY_SCHEDULE.map((row) => {
                    const isSelected = row.day === selectedDay;
                    return (
                      <tr
                        key={row.day}
                        className={`transition-colors ${
                          isSelected ? 'bg-[#EFF6F6]' : 'hover:bg-[#FAFBFB]'
                        }`}
                      >
                        <td className="py-3.5 px-3.5 sm:py-4 sm:px-5 font-medium text-[#0F2C2D]">
                          <button
                            type="button"
                            onClick={() => onSelectDay(row.day)}
                            className="text-left hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C] rounded-sm"
                          >
                            {row.day}
                          </button>
                        </td>
                        <td
                          className={`py-3.5 px-3 sm:py-4 sm:px-5 tabular-nums ${
                            row.morningOpen ? 'text-[#1E3B3C]' : 'text-[#6A8182]'
                          }`}
                        >
                          {row.morning}
                        </td>
                        <td
                          className={`py-3.5 px-3 sm:py-4 sm:px-5 tabular-nums ${
                            row.eveningOpen ? 'text-[#1E3B3C]' : 'text-[#6A8182]'
                          }`}
                        >
                          {row.evening}
                        </td>
                        <td className="hidden sm:table-cell py-4 px-5 text-right">
                          {row.isClosed ? (
                            <span className="text-xs font-medium text-[#6A8182] whitespace-nowrap">
                              Closed
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const firstAvailable = getAvailableSessionsForDay(row.day)[0];
                                if (firstAvailable) {
                                  onBookDaySession(row.day, firstAvailable.type);
                                }
                              }}
                              aria-label={`Request appointment for ${row.day}`}
                              className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-[#0F4C4C] bg-[#EDF4F4] hover:bg-[#0F4C4C] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C4C]"
                            >
                              Select day
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
