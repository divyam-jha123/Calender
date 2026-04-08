import type { DateValue } from '../App';

interface CalendarGridProps {
  year: number;
  month: number;
  startDate: DateValue | null;
  endDate: DateValue | null;
  hoverDate: DateValue | null;
  onDateSelect: (date: DateValue) => void;
  onDateHover: (date: DateValue | null) => void;
}

interface DayCell {
  day: number;
  isCurrentMonth: boolean;
  dayOfWeek: number;
  /** The actual year this cell belongs to */
  actualYear: number;
  /** The actual 0-indexed month this cell belongs to */
  actualMonth: number;
}

const DAY_HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;

function toTimestamp(d: DateValue): number {
  return new Date(d.year, d.month, d.day).getTime();
}

function buildCalendarGrid(year: number, month: number): DayCell[][] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  let startWeekday = firstDay.getDay() - 1;
  if (startWeekday < 0) startWeekday = 6;

  const cells: DayCell[] = [];

  // Previous month fill
  const prevDate = new Date(year, month, 0); // last day of prev month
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

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isCurrentMonth: true,
      dayOfWeek: cells.length % 7,
      actualYear: year,
      actualMonth: month,
    });
  }

  // Next month fill — fill up to complete 6 rows (42 cells)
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

  // Split into rows of 7
  const rows: DayCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7));
  }

  // Remove trailing rows that are entirely next-month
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
}: CalendarGridProps) => {
  const rows = buildCalendarGrid(year, month);

  // Determine today's date for highlighting
  const now = new Date();
  const todayDay = now.getDate();
  const todayMonth = now.getMonth();
  const todayYear = now.getFullYear();
  const isViewingCurrentMonth = year === todayYear && month === todayMonth;

  // Precompute range timestamps
  const startTs = startDate ? toTimestamp(startDate) : null;
  const endTs = endDate ? toTimestamp(endDate) : null;
  const hoverTs = hoverDate ? toTimestamp(hoverDate) : null;

  // Calculate effective range for visual display
  // If only start is selected, use hover as provisional end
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
    <div className="flex flex-col select-none" onMouseLeave={() => onDateHover(null)}>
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

            // Range classification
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
            const isProvisionalRange = endTs === null; // using hover

            // Position in row for rounded edges on range band
            const isRangeStart =
              rangeMinTs !== null && cellTs === rangeMinTs;
            const isRangeEnd =
              rangeMaxTs !== null && cellTs === rangeMaxTs;

            // --- Build class names ---

            // Text colour
            let textColor = 'text-gray-800';
            if (!cell.isCurrentMonth) {
              textColor = 'text-muted';
            } else if (isWeekend) {
              textColor = 'text-accent';
            }

            // Cell wrapper — holds the background band for range
            let bandClass = '';
            if (isInRange || isRangeStart || isRangeEnd) {
              if (isProvisionalRange) {
                bandClass = 'bg-accent/8p';
              } else {
                bandClass = 'bg-accent/25';
              }
              // Round the left edge on range start, right edge on range end
              if (isRangeStart && isRangeEnd) {
                bandClass += ' rounded-full';
              } else if (isRangeStart) {
                bandClass += ' rounded-l-full';
              } else if (isRangeEnd) {
                bandClass += ' rounded-r-full';
              }
            }

            // Inner circle for start/end/today/hover
            // Every cell gets w-7 h-7 to prevent layout shift
            let circleClass = 'w-7 h-7';
            if (isStart || isEnd) {
              circleClass =
                'bg-accent text-white rounded-full w-7 h-7 font-bold';
              textColor = ''; // override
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
    </div>
  );
};
