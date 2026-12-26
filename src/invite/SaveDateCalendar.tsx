// "Save the date" section:
// Soft cream-to-mint transition, arched Lake Pichola calendar card with S&K wax seal,
// animated hand-drawn heart hopping across days and settling around 16, plus .ics download.
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { CALENDAR, COUPLE } from './data';
import { FadeRise } from './motion';
import { DrawnHeart, FloralCorner } from './ornaments';

export function downloadIcs(filename: string, title: string, start: string, end: string | undefined, location: string) {
  const allDay = !start.includes('T');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sakshi & Kevin//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    allDay ? `DTSTART;VALUE=DATE:${start}` : `DTSTART;TZID=Asia/Kolkata:${start}`,
    ...(end ? [`DTEND;TZID=Asia/Kolkata:${end}`] : []),
    `SUMMARY:${title}`,
    `LOCATION:${location.replace(/,/g, '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SaveDateCalendar({ palaceSrc }: { palaceSrc: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [activeDay, setActiveDay] = useState<number>(CALENDAR.sequenceDays[0]);

  useEffect(() => {
    if (!inView) return;
    const t1 = window.setTimeout(() => setActiveDay(CALENDAR.sequenceDays[1]), 620);
    const t2 = window.setTimeout(() => setActiveDay(CALENDAR.sequenceDays[2]), 1320);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView]);

  const cells: (number | null)[] = [
    ...Array.from({ length: CALENDAR.startDay }, () => null),
    ...Array.from({ length: CALENDAR.daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <section
      id="save-the-date"
      className="relative overflow-hidden bg-gradient-to-b from-[#faf7f0] via-[#edf5ef] to-[#edf6f1] pt-10 pb-20 text-center"
    >
      <FloralCorner flipX className="pointer-events-none absolute top-4 -right-2 w-24 opacity-85 sm:right-8 sm:w-28" />

      <div className="mx-auto max-w-[540px] px-5">
        <FadeRise>
          <h2 className="heading-pair">
            Save the <em>date</em>
          </h2>
        </FadeRise>

        {/* Arched Lake Calendar Card */}
        <FadeRise delay={0.1}>
          <div
            ref={ref}
            className="mx-auto mt-8 max-w-[348px] overflow-hidden rounded-t-[175px] rounded-b-lg border border-[#e3dcc8] bg-[#fbf9f2] shadow-[0_24px_48px_-22px_rgba(35,65,58,0.28)]"
          >
            {/* Top Watercolor Lake Pichola Arch Header */}
            <div className="relative h-36 overflow-hidden sm:h-40">
              <img src={palaceSrc} alt="A palace across the lake" className="h-full w-full object-cover object-center" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#fbf9f2]" />
            </div>

            {/* Overlapping S&K Crimson-Gold Wax Seal */}
            <div className="relative z-10 -mt-9 flex justify-center">
              <div className="gold-shimmer grid h-14 w-14 place-items-center rounded-full border-2 border-[#e9c46c] bg-[radial-gradient(circle_at_35%_30%,#d42352,#8f0f32_78%)] text-white shadow-[0_6px_14px_rgba(120,15,45,0.42)]">
                <span className="font-serif text-[1.15rem] italic font-medium tracking-tight">{COUPLE.monogram}</span>
              </div>
            </div>

            {/* Month & Calendar Grid */}
            <div className="px-6 pt-2 pb-8">
              <p className="flex items-baseline justify-center gap-2">
                <span className="font-script text-[2.4rem] leading-none text-[#9e2152]">{CALENDAR.month}</span>
                <span className="font-serif text-[1.18rem] tracking-wide text-[#5e5b52]">{CALENDAR.year}</span>
              </p>

              <div className="mt-5 grid grid-cols-7 gap-y-2.5 text-center font-serif">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                  <span key={d} className="text-[0.88rem] font-medium text-[#6f6b60]">
                    {d}
                  </span>
                ))}

                {cells.map((day, idx) => {
                  const isHeart = day === activeDay;
                  return (
                    <div key={idx} className="relative flex h-9 items-center justify-center">
                      {day && (
                        <>
                          <span
                            className={`relative z-10 text-[1.06rem] transition-colors duration-300 ${
                              isHeart ? 'font-semibold text-[#6e1f3a]' : 'text-[#35342e]'
                            }`}
                          >
                            {day}
                          </span>
                          {isHeart && (
                            <motion.div
                              layoutId="calendar-heart"
                              className="pointer-events-none absolute inset-0 flex items-center justify-center"
                              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                            >
                              <DrawnHeart className="h-11 w-11" />
                            </motion.div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeRise>

        {/* Add to calendar link */}
        <button
          type="button"
          onClick={() => downloadIcs('Sakshi-Kevin-Wedding.ics', CALENDAR.icsTitle, CALENDAR.icsStart, CALENDAR.icsEnd, CALENDAR.location)}
          className="mt-7 inline-block font-serif text-[1.05rem] text-[#3a3832] underline underline-offset-4 transition hover:text-[#9e2152]"
        >
          Add to calendar
        </button>
      </div>
    </section>
  );
}
