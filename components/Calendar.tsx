"use client";

import { useState, useEffect } from "react";
import CalendarGrid from "./CalendarGrid";

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [notes, setNotes] = useState<{ [key: string]: string }>({});
  const [range, setRange] = useState<{ start: number; end: number } | null>(null);

  const [events, setEvents] = useState<{ [key: string]: string[] }>({});
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  // Load from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    const savedEvents = localStorage.getItem("events");

    if (savedNotes) setNotes(JSON.parse(savedNotes));
    if (savedEvents) setEvents(JSON.parse(savedEvents));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-0 bg-white rounded-xl shadow-lg overflow-hidden">

      {/* HERO */}
      <div className="h-56 relative">
        <img
          src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe"
          alt="hero"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        {/* Navigation */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={handlePrevMonth} className="bg-white/20 px-2 py-1 rounded text-white">←</button>
          <button onClick={handleNextMonth} className="bg-white/20 px-2 py-1 rounded text-white">→</button>
        </div>

        {/* Text */}
        <div className="absolute bottom-4 left-4 sm:left-6 text-white">
          <h2 className="text-sm sm:text-xl font-semibold">{year}</h2>
          <h1 className="text-xl sm:text-3xl font-bold">{monthNames[month]}</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-col md:flex-row">

        {/* NOTES */}
        <div className="w-full md:w-1/3 p-4 md:border-r border-b md:border-b-0">
          <h3 className="font-semibold mb-2">Notes</h3>

          {selectedDate ? (
            <>
              <p className="text-sm mb-2">
                {range
                  ? `Selected: ${monthNames[month]} ${range.start} → ${range.end}`
                  : `Selected: ${selectedDate}`}
              </p>

              <textarea
                className="w-full h-32 md:h-40 border rounded-md p-2 text-sm"
                value={notes[selectedDate] || ""}
                onChange={(e) =>
                  setNotes({
                    ...notes,
                    [selectedDate]: e.target.value,
                  })
                }
              />
            </>
          ) : (
            <p className="text-sm text-gray-500">
              Select a date or range to add notes
            </p>
          )}
        </div>

        {/* CALENDAR */}
        <div className="w-full md:w-2/3 p-4">
          <h3 className="font-semibold mb-4">Calendar</h3>

          <CalendarGrid
            setSelectedDate={setSelectedDate}
            setRange={setRange}
            events={events}
            setEvents={setEvents}
            month={month}
            year={year}
          />
        </div>

      </div>
    </div>
  );
}