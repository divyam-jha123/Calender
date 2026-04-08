import { useState } from 'react';
import { PhotoSection } from './components/PhotoSection';
import { CalendarSection } from './components/CalendarSection';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export interface DateValue {
  year: number;
  month: number;
  day: number;
}

function dateToTs(d: DateValue): number {
  return new Date(d.year, d.month, d.day).getTime();
}

export const App = () => {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [monthIndex, setMonthIndex] = useState(today.getMonth());

  // Range selection state
  const [startDate, setStartDate] = useState<DateValue | null>(null);
  const [endDate, setEndDate] = useState<DateValue | null>(null);
  const [hoverDate, setHoverDate] = useState<DateValue | null>(null);

  const handleDateSelect = (date: DateValue) => {
    if (!startDate || (startDate && endDate)) {
      // First click or reset — set new start
      setStartDate(date);
      setEndDate(null);
    } else {
      // Second click — set end, swap if needed
      const startTs = dateToTs(startDate);
      const clickTs = dateToTs(date);
      if (clickTs < startTs) {
        setEndDate(startDate);
        setStartDate(date);
      } else if (clickTs === startTs) {
        // Clicked same day — deselect
        setStartDate(null);
      } else {
        setEndDate(date);
      }
    }
  };

  const handleDateHover = (date: DateValue | null) => {
    setHoverDate(date);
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

  return (
    <div className="w-[600px] h-[700px] bg-white shadow-2xl flex flex-col overflow-hidden">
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
      />
    </div>
  );
};