interface CalendarGridProps {
  year: number;
  /** 0-indexed month: 0 = January, 11 = December */
  month: number;
}

interface DayCell {
  day: number;
  isCurrentMonth: boolean;
  /** 0=Mon … 6=Sun */
  dayOfWeek: number;
}

const DAY_HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;

/**
 * Build a 6-row grid of day cells for the given month.
 * Week starts on Monday (ISO style).
 */
function buildCalendarGrid(year: number, month: number): DayCell[][] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  // JS getDay(): 0=Sun … 6=Sat  →  convert to 0=Mon … 6=Sun
  let startWeekday = firstDay.getDay() - 1;
  if (startWeekday < 0) startWeekday = 6;

  const cells: DayCell[] = [];

  // Previous month fill
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = startWeekday - 1; i >= 0; i--) {
    cells.push({
      day: prevMonthLastDay - i,
      isCurrentMonth: false,
      dayOfWeek: cells.length % 7,
    });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isCurrentMonth: true,
      dayOfWeek: cells.length % 7,
    });
  }

  // Next month fill — fill up to complete 6 rows (42 cells)
  let nextDay = 1;
  while (cells.length < 42) {
    cells.push({
      day: nextDay++,
      isCurrentMonth: false,
      dayOfWeek: cells.length % 7,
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

export const CalendarGrid = ({ year, month }: CalendarGridProps) => {
  const rows = buildCalendarGrid(year, month);

  return (
    <div className="flex flex-col">
      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAY_HEADERS.map((header, idx) => {
          const isWeekend = idx >= 5; // SAT=5, SUN=6
          return (
            <span
              key={header}
              className={`text-[11px] font-bold uppercase text-center tracking-wide ${isWeekend ? 'text-accent' : 'text-gray-800'
                }`}
            >
              {header}
            </span>
          );
        })}
      </div>

      {/* Date rows */}
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="grid grid-cols-7 py-[7px]">
          {row.map((cell, cellIdx) => {
            const isWeekend = cell.dayOfWeek >= 5;
            let colorClass = 'text-gray-800';
            if (!cell.isCurrentMonth) {
              colorClass = 'text-muted';
            } else if (isWeekend) {
              colorClass = 'text-accent';
            }

            return (
              <span
                key={cellIdx}
                className={`text-sm text-center font-medium ${colorClass}`}
              >
                {cell.day}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
