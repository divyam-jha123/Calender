import { NotesSection } from './NotesSection';
import { CalendarGrid } from './CalendarGrid';
import type { DateValue } from '../App';

interface CalendarSectionProps {
  year: number;
  /** 0-indexed month: 0 = January, 11 = December */
  month: number;
  startDate: DateValue | null;
  endDate: DateValue | null;
  hoverDate: DateValue | null;
  onDateSelect: (date: DateValue) => void;
  onDateHover: (date: DateValue | null) => void;
}

export const CalendarSection = ({
  year,
  month,
  startDate,
  endDate,
  hoverDate,
  onDateSelect,
  onDateHover,
}: CalendarSectionProps) => {
  return (
    <div className="relative w-full h-[45%] bg-white px-5 pt-4 pb-4 flex gap-4">
      {/* Left column — Notes (~30%) */}
      <div className="w-[28%] flex-shrink-0">
        <NotesSection lineCount={5} />
      </div>

      {/* Right column — Calendar Grid (~70%) */}
      <div className="flex-1">
        <CalendarGrid
          year={year}
          month={month}
          startDate={startDate}
          endDate={endDate}
          hoverDate={hoverDate}
          onDateSelect={onDateSelect}
          onDateHover={onDateHover}
        />
      </div>
    </div>
  );
};

