import { NotesSection } from './NotesSection';
import { CalendarGrid, buildCalendarGrid } from './CalendarGrid';
import type { DateValue, Note } from '../App';

interface CalendarSectionProps {
  year: number;
  /** 0-indexed month: 0 = January, 11 = December */
  month: number;
  startDate: DateValue | null;
  endDate: DateValue | null;
  hoverDate: DateValue | null;
  onDateSelect: (date: DateValue) => void;
  onDateHover: (date: DateValue | null) => void;
  onAddNote: (message: string) => void;
  onAddManualNote: (message: string) => void;
  onDeleteNote: (id: number) => void;
  onClearSelection: () => void;
  notes: Note[];
  isMobile?: boolean;
}

export const CalendarSection = ({
  year,
  month,
  startDate,
  endDate,
  hoverDate,
  onDateSelect,
  onDateHover,
  onAddNote,
  onAddManualNote,
  onDeleteNote,
  onClearSelection,
  notes,
  isMobile,
}: CalendarSectionProps) => {
  const weeksCount = buildCalendarGrid(year, month).length;

  // ─── Mobile: just the calendar grid, no side notes ───
  if (isMobile) {
    return (
      <CalendarGrid
        year={year}
        month={month}
        startDate={startDate}
        endDate={endDate}
        hoverDate={hoverDate}
        onDateSelect={onDateSelect}
        onDateHover={onDateHover}
        onAddNote={onAddNote}
        onClearSelection={onClearSelection}
      />
    );
  }

  // ─── Desktop: side-by-side notes + grid ───
  return (
    <div className="relative w-full h-[45%] bg-white px-5 pt-4 pb-4 flex gap-4">
      {/* Left column — Notes (~30%) */}
      <div className="w-[28%] flex-shrink-0">
        <NotesSection
          notes={notes}
          onDeleteNote={onDeleteNote}
          onAddManualNote={onAddManualNote}
          totalLines={weeksCount}
        />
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
          onAddNote={onAddNote}
          onClearSelection={onClearSelection}
        />
      </div>
    </div>
  );
};
