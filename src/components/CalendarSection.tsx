import { NotesSection } from './NotesSection';
import { CalendarGrid } from './CalendarGrid';

interface CalendarSectionProps {
  year: number;
  /** 0-indexed month: 0 = January, 11 = December */
  month: number;
}

export const CalendarSection = ({ year, month }: CalendarSectionProps) => {
  return (
    <div className="relative w-full h-[45%] bg-white px-5 pt-4 pb-4 flex gap-4">
      {/* Left column — Notes (~30%) */}
      <div className="w-[28%] flex-shrink-0">
        <NotesSection lineCount={5} />
      </div>

      {/* Right column — Calendar Grid (~70%) */}
      <div className="flex-1">
        <CalendarGrid year={year} month={month} />
      </div>
    </div>
  );
};
