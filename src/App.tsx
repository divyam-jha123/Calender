import { useState } from 'react';
import { PhotoSection } from './components/PhotoSection';
import { CalendarSection } from './components/CalendarSection';
import { MobileNotesSection } from './components/MobileNotesSection';
import { BottomNav } from './components/BottomNav';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export interface DateValue {
  year: number;
  month: number;
  day: number;
}

export interface Note {
  id: number;
  startDate?: DateValue;
  endDate?: DateValue;
  associatedMonth?: number;
  associatedYear?: number;
  message: string;
}

function dateToTs(d: DateValue): number {
  return new Date(d.year, d.month, d.day).getTime();
}

let noteIdCounter = 0;

export const App = () => {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [monthIndex, setMonthIndex] = useState(today.getMonth());

  // Range selection state
  const [startDate, setStartDate] = useState<DateValue | null>(null);
  const [endDate, setEndDate] = useState<DateValue | null>(null);
  const [hoverDate, setHoverDate] = useState<DateValue | null>(null);

  // Notes state
  const [notes, setNotes] = useState<Note[]>([]);

  const handleDateSelect = (date: DateValue) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else {
      const startTs = dateToTs(startDate);
      const clickTs = dateToTs(date);
      if (clickTs < startTs) {
        setEndDate(startDate);
        setStartDate(date);
      } else if (clickTs === startTs) {
        setStartDate(null);
      } else {
        setEndDate(date);
      }
    }
  };

  const handleDateHover = (date: DateValue | null) => {
    setHoverDate(date);
  };

  const handleAddNote = (message: string) => {
    if (!startDate || !endDate || !message.trim()) return;
    setNotes((prev) => [
      ...prev,
      {
        id: ++noteIdCounter,
        startDate,
        endDate,
        message: message.trim(),
      },
    ]);
    setStartDate(null);
    setEndDate(null);
  };

  const handleAddManualNote = (message: string) => {
    if (!message.trim()) return;
    setNotes((prev) => [
      ...prev,
      {
        id: ++noteIdCounter,
        associatedMonth: monthIndex,
        associatedYear: year,
        message: message.trim(),
      },
    ]);
  };

  const handleDeleteNote = (id: number) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const clearSelection = () => {
    setStartDate(null);
    setEndDate(null);
  };

  const goToPreviousMonth = () => {
    if (monthIndex === 0) {
      setMonthIndex(11);
      setYear((y) => y - 1);
    } else {
      setMonthIndex((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (monthIndex === 11) {
      setMonthIndex(0);
      setYear((y) => y + 1);
    } else {
      setMonthIndex((m) => m + 1);
    }
  };

  const goToToday = () => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonthIndex(now.getMonth());
  };

  const visibleNotes = notes.filter((n) => {
    if (n.startDate && n.endDate) {
      const currentMonthStart = new Date(year, monthIndex, 1).getTime();
      const currentMonthEnd = new Date(year, monthIndex + 1, 0, 23, 59, 59).getTime();

      const noteStart = dateToTs(n.startDate);
      const noteEnd = dateToTs(n.endDate);

      const minStart = Math.min(noteStart, noteEnd);
      const maxEnd = Math.max(noteStart, noteEnd);

      return minStart <= currentMonthEnd && maxEnd >= currentMonthStart;
    }
    return n.associatedMonth === monthIndex && n.associatedYear === year;
  });

  return (
    <>
      {/* ─── DESKTOP VIEW ─── */}
      <div className="hidden md:flex w-[600px] h-[700px] bg-white shadow-2xl flex-col overflow-hidden rounded-lg">
        <PhotoSection
          imageSrc="/calendar-photo.png"
          month={MONTH_NAMES[monthIndex]}
          year={year}
          onPrev={goToPreviousMonth}
          onNext={goToNextMonth}
          onToday={goToToday}
        />
        <CalendarSection
          year={year}
          month={monthIndex}
          startDate={startDate}
          endDate={endDate}
          hoverDate={hoverDate}
          onDateSelect={handleDateSelect}
          onDateHover={handleDateHover}
          onAddNote={handleAddNote}
          onAddManualNote={handleAddManualNote}
          onDeleteNote={handleDeleteNote}
          onClearSelection={clearSelection}
          notes={visibleNotes}
        />
      </div>

      {/* ─── MOBILE VIEW ─── */}
      <div className="flex md:hidden w-full max-w-[420px] min-h-screen bg-white flex-col overflow-hidden shadow-2xl relative">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-white z-10">
          <div className="flex items-center gap-3">
            <button className="text-gray-600 text-xl leading-none">☰</button>
            <span className="text-[15px] font-bold text-gray-800 tracking-tight">Calendar</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        </div>

        {/* Photo Section — shorter on mobile */}
        <PhotoSection
          imageSrc="/calendar-photo.png"
          month={MONTH_NAMES[monthIndex]}
          year={year}
          onPrev={goToPreviousMonth}
          onNext={goToNextMonth}
          onToday={goToToday}
          isMobile
        />

        {/* Calendar Grid — full width, wrapped in the rounded card */}
        <div className="relative mt-3 mx-3 bg-white rounded-2xl shadow-lg px-4 pt-4 pb-3 z-10">
          <CalendarSection
            year={year}
            month={monthIndex}
            startDate={startDate}
            endDate={endDate}
            hoverDate={hoverDate}
            onDateSelect={handleDateSelect}
            onDateHover={handleDateHover}
            onAddNote={handleAddNote}
            onAddManualNote={handleAddManualNote}
            onDeleteNote={handleDeleteNote}
            onClearSelection={clearSelection}
            notes={visibleNotes}
            isMobile
          />
        </div>

        {/* Journal Notes Section */}
        <div className="flex-1 px-4 pt-4 pb-20">
          <MobileNotesSection
            notes={visibleNotes}
            onDeleteNote={handleDeleteNote}
            onAddManualNote={handleAddManualNote}
          />
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </>
  );
};