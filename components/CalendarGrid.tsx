"use client";

import { useState } from "react";

export default function CalendarGrid({
  setSelectedDate,
  setRange,
  events,
  setEvents,
  month,
  year,
}: {
  setSelectedDate: (date: string) => void;
  setRange: (range: { start: number; end: number } | null) => void;
  events: { [key: string]: string[] };
  setEvents: React.Dispatch<React.SetStateAction<{ [key: string]: string[] }>>;
  month: number;
  year: number;
}) {
  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);

  const [modalDay, setModalDay] = useState<number | null>(null);
  const [eventText, setEventText] = useState("");

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // FIXED: avoid repeated heavy calculations
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isPast = (day: number) => {
    const current = new Date(year, month, day);
    return current < today;
  };

  const handleClick = (day: number) => {
    if (start === null) {
      setStart(day);
      setEnd(null);
      setRange(null);
    } else if (end === null && day > start) {
      setEnd(day);
      setRange({ start, end: day });
    } else {
      setStart(day);
      setEnd(null);
      setRange(null);
    }

    setSelectedDate(day.toString());
    setModalDay(day);
  };

  const isInRange = (day: number) => {
    return start !== null && end !== null && day >= start && day <= end;
  };

  const isStart = (day: number) => start === day;
  const isEnd = (day: number) => end === day;

  // ✅ FIXED: NO functional setState (prevents freeze)
  const addEvent = () => {
    if (!modalDay || !eventText.trim()) return;

    const key = `${year}-${month}-${modalDay}`;

    const updatedEvents = {
      ...events,
      [key]: [...(events[key] || []), eventText],
    };

    setEvents(updatedEvents);
    setEventText("");
  };

  // ✅ SAFE extraction (no inline heavy logic)
  const currentEvents = modalDay
    ? events[`${year}-${month}-${modalDay}`] || []
    : [];

  return (
    <>
      {/* WEEK LABELS */}
      <div className="grid grid-cols-7 text-[10px] sm:text-xs font-semibold text-gray-500 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {/* Empty slots */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Days */}
        {days.map((day) => {
          const key = `${year}-${month}-${day}`;
          const hasEvent = events[key]?.length > 0;

          return (
            <button
              key={day}
              disabled={isPast(day)}
              onClick={() => handleClick(day)}
              className={`relative p-1 sm:p-2 text-xs sm:text-sm border rounded transition font-medium
                ${isStart(day)
                  ? "bg-blue-600 text-white scale-105"
                  : isEnd(day)
                  ? "bg-blue-500 text-white scale-105"
                  : isInRange(day)
                  ? "bg-blue-200"
                  : isPast(day)
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black"}
                hover:bg-blue-500 hover:text-white`}
            >
              {day}

              {/* Event dot */}
              {hasEvent && (
                <span className="absolute bottom-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* MODAL */}
      {modalDay !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg w-80 shadow-lg">
            <h2 className="font-semibold mb-2">
              Events - {modalDay}
            </h2>

            <input
              value={eventText}
              onChange={(e) => setEventText(e.target.value)}
              className="w-full border p-2 mb-2 rounded"
              placeholder="Add event"
            />

            <button
              onClick={addEvent}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Add
            </button>

            <ul className="mt-3 text-sm max-h-32 overflow-y-auto">
              {currentEvents.map((e, i) => (
                <li key={i}>• {e}</li>
              ))}
            </ul>

            <button
              onClick={() => setModalDay(null)}
              className="mt-3 text-red-500 hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}