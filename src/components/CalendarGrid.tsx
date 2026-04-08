import { useState, useRef, useEffect } from 'react';
import type { DateValue } from '../App';

interface CalendarGridProps {
  year: number;
  month: number;
  startDate: DateValue | null;
  endDate: DateValue | null;
  hoverDate: DateValue | null;
  onDateSelect: (date: DateValue) => void;
  onDateHover: (date: DateValue | null) => void;
  onAddNote: (message: string) => void;
  onClearSelection: () => void;
}

interface DayCell {
  day: number;
  isCurrentMonth: boolean;
  dayOfWeek: number;
  actualYear: number;
  actualMonth: number;
}

const DAY_HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toTimestamp(d: DateValue): number {
  return new Date(d.year, d.month, d.day).getTime();
}

function formatDate(d: DateValue): string {
  return `${d.day} ${MONTH_SHORT[d.month]}`;
}

export function buildCalendarGrid(year: number, month: number): DayCell[][] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  let startWeekday = firstDay.getDay() - 1;
  if (startWeekday < 0) startWeekday = 6;

  const cells: DayCell[] = [];

  const prevDate = new Date(year, month, 0);
  const prevMonthLastDay = prevDate.getDate();
  const prevMonth = prevDate.getMonth();
  const prevYear = prevDate.getFullYear();
  for (let i = startWeekday - 1; i >= 0; i--) {
    cells.push({
      day: prevMonthLastDay - i,
      isCurrentMonth: false,
      dayOfWeek: cells.length % 7,
      actualYear: prevYear,
      actualMonth: prevMonth,
    });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isCurrentMonth: true,
      dayOfWeek: cells.length % 7,
      actualYear: year,
      actualMonth: month,
    });
  }

  const nextDate = new Date(year, month + 1, 1);
  const nextMonth = nextDate.getMonth();
  const nextYear = nextDate.getFullYear();
  let nextDay = 1;
  while (cells.length < 42) {
    cells.push({
      day: nextDay++,
      isCurrentMonth: false,
      dayOfWeek: cells.length % 7,
      actualYear: nextYear,
      actualMonth: nextMonth,
    });
  }

  const rows: DayCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7));
  }

  while (
    rows.length > 5 &&
    rows[rows.length - 1].every((c) => !c.isCurrentMonth)
  ) {
    rows.pop();
  }

  return rows;
}

export const CalendarGrid = ({
  year,
  month,
  startDate,
  endDate,
  hoverDate,
  onDateSelect,
  onDateHover,
  onAddNote,
  onClearSelection,
}: CalendarGridProps) => {
  const rows = buildCalendarGrid(year, month);

  // Popup state
  const [showPopup, setShowPopup] = useState(false);
  const [noteText, setNoteText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Show popup when both start and end are set
  const rangeComplete = startDate !== null && endDate !== null;

  // Auto-show popup when range completes
  useEffect(() => {
    if (rangeComplete) {
      setShowPopup(true);
      setNoteText('');
      // Focus input after render
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setShowPopup(false);
    }
  }, [rangeComplete, startDate, endDate]);

  const handleSaveNote = () => {
    if (noteText.trim()) {
      onAddNote(noteText);
      setShowPopup(false);
      setNoteText('');
    }
  };

  const handleDismissPopup = () => {
    setShowPopup(false);
    onClearSelection();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveNote();
    } else if (e.key === 'Escape') {
      handleDismissPopup();
    }
  };

  // Today
  const now = new Date();
  const todayDay = now.getDate();
  const todayMonth = now.getMonth();
  const todayYear = now.getFullYear();
  const isViewingCurrentMonth = year === todayYear && month === todayMonth;

  // Range timestamps
  const startTs = startDate ? toTimestamp(startDate) : null;
  const endTs = endDate ? toTimestamp(endDate) : null;
  const hoverTs = hoverDate ? toTimestamp(hoverDate) : null;

  let rangeMinTs: number | null = null;
  let rangeMaxTs: number | null = null;

  if (startTs !== null && endTs !== null) {
    rangeMinTs = Math.min(startTs, endTs);
    rangeMaxTs = Math.max(startTs, endTs);
  } else if (startTs !== null && hoverTs !== null && hoverTs !== startTs) {
    rangeMinTs = Math.min(startTs, hoverTs);
    rangeMaxTs = Math.max(startTs, hoverTs);
  }

  return (
    <div className="flex flex-col select-none relative" onMouseLeave={() => onDateHover(null)}>
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAY_HEADERS.map((header, idx) => {
          const isWeekend = idx >= 5;
          return (
            <span
              key={header}
              className={`text-[11px] font-bold uppercase text-center tracking-wide ${
                isWeekend ? 'text-accent' : 'text-gray-800'
              }`}
            >
              {header}
            </span>
          );
        })}
      </div>

      {/* Date rows */}
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="grid grid-cols-7">
          {row.map((cell, cellIdx) => {
            const cellDate: DateValue = {
              year: cell.actualYear,
              month: cell.actualMonth,
              day: cell.day,
            };
            const cellTs = toTimestamp(cellDate);

            const isWeekend = cell.dayOfWeek >= 5;
            const isToday =
              isViewingCurrentMonth &&
              cell.isCurrentMonth &&
              cell.day === todayDay;

            const isStart = startTs !== null && cellTs === startTs;
            const isEnd = endTs !== null && cellTs === endTs;
            const isHoverEnd =
              endTs === null &&
              startTs !== null &&
              hoverTs !== null &&
              cellTs === hoverTs &&
              hoverTs !== startTs;
            const isInRange =
              rangeMinTs !== null &&
              rangeMaxTs !== null &&
              cellTs > rangeMinTs &&
              cellTs < rangeMaxTs;
            const isProvisionalRange = endTs === null;

            const isRangeStart =
              rangeMinTs !== null && cellTs === rangeMinTs;
            const isRangeEnd =
              rangeMaxTs !== null && cellTs === rangeMaxTs;

            let textColor = 'text-gray-800';
            if (!cell.isCurrentMonth) {
              textColor = 'text-muted';
            } else if (isWeekend) {
              textColor = 'text-accent';
            }

            let bandClass = '';
            if (isInRange || isRangeStart || isRangeEnd) {
              if (isProvisionalRange) {
                bandClass = 'bg-accent/8';
              } else {
                bandClass = 'bg-accent/15';
              }
              if (isRangeStart && isRangeEnd) {
                bandClass += ' rounded-full';
              } else if (isRangeStart) {
                bandClass += ' rounded-l-full';
              } else if (isRangeEnd) {
                bandClass += ' rounded-r-full';
              }
            }

            let circleClass = 'w-7 h-7';
            if (isStart || isEnd) {
              circleClass =
                'bg-accent text-white rounded-full w-7 h-7 font-bold';
              textColor = '';
            } else if (isHoverEnd) {
              circleClass =
                'border-2 border-accent/40 rounded-full w-7 h-7';
            } else if (isToday && !isInRange) {
              circleClass =
                'bg-accent text-white rounded-full w-7 h-7 font-bold';
              textColor = '';
            } else if (isToday && isInRange) {
              circleClass =
                'ring-2 ring-accent rounded-full w-7 h-7 font-bold';
            }

            return (
              <div
                key={cellIdx}
                className={`flex items-center justify-center py-[6px] h-8 cursor-pointer transition-colors duration-150 ${bandClass}`}
                onClick={() => onDateSelect(cellDate)}
                onMouseEnter={() => onDateHover(cellDate)}
              >
                <span
                  className={`text-sm text-center font-medium flex items-center justify-center transition-all duration-150 ${textColor} ${circleClass}`}
                >
                  {cell.day}
                </span>
              </div>
            );
          })}
        </div>
      ))}

      {/* Add Note Popup — appears when range is fully selected */}
      {showPopup && startDate && endDate && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-lg">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden w-[260px]">
            {/* Header */}
            <div className="bg-accent/10 px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-accent tracking-wide uppercase">Add Note</span>
              </div>
              <span className="text-[11px] text-gray-500 font-medium">
                {formatDate(startDate)} → {formatDate(endDate)}
              </span>
            </div>

            {/* Input */}
            <div className="p-3">
              <input
                ref={inputRef}
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your note..."
                className="w-full px-3 py-2 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-gray-400"
              />

              {/* Buttons */}
              <div className="flex items-center justify-end gap-2 mt-2.5">
                <button
                  onClick={handleDismissPopup}
                  className="px-3 py-1.5 text-[12px] font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNote}
                  disabled={!noteText.trim()}
                  className="px-4 py-1.5 text-[12px] font-semibold text-white bg-accent hover:bg-accent-dark rounded-md transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
