import { useState } from 'react';
import type { Note } from '../App';

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface NotesSectionProps {
  notes: Note[];
  onDeleteNote: (id: number) => void;
  onAddManualNote: (message: string) => void;
  totalLines: number;
}

/** Single empty input line that commits on Enter or blur */
const NoteInputLine = ({ onSubmit }: { onSubmit: (text: string) => void }) => {
  const [value, setValue] = useState('');

  const commit = () => {
    if (value.trim()) {
      onSubmit(value.trim());
      setValue('');
    }
  };

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit();
      }}
      onBlur={commit}
      className="border-b text-gray-700 border-gray-300 h-3 outline-none text-[11px] w-full bg-transparent"
      placeholder=""
    />
  );
};

export const NotesSection = ({ notes, onDeleteNote, onAddManualNote, totalLines }: NotesSectionProps) => {
  const emptyLineCount = Math.max(0, totalLines - notes.length);

  return (
    <div className="flex flex-col pt-1 h-full">
      <span className="text-[11px] font-medium text-gray-500 mb-3">Notes</span>

      <div className="flex flex-col gap-[10px]">
        {/* Saved notes */}
        {notes.map((note) => (
          <div
            key={note.id}
            className="group relative bg-accent/5 border border-accent/15 rounded-md px-2 py-1.5 transition-all hover:bg-accent/10"
          >
            {/* Date range badge (only if dates exist) */}
            {note.startDate && note.endDate && (
              <div className="text-[8px] font-semibold text-accent tracking-wide uppercase mb-0.5">
                {note.startDate.day} {MONTH_SHORT[note.startDate.month]} → {note.endDate.day} {MONTH_SHORT[note.endDate.month]}
              </div>
            )}

            {/* Note message */}
            <p className="text-[10px] text-gray-700 leading-snug break-words">
              {note.message}
            </p>

            {/* Delete button — visible on hover */}
            <button
              onClick={() => onDeleteNote(note.id)}
              className="absolute top-1 right-1 w-3.5 h-3.5 flex items-center justify-center rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all cursor-pointer text-[9px]"
              aria-label="Delete note"
            >
              ✕
            </button>
          </div>
        ))}

        {/* Remaining empty input lines */}
        {Array.from({ length: emptyLineCount }).map((_, i) => (
          <NoteInputLine key={`empty-${i}`} onSubmit={onAddManualNote} />
        ))}
      </div>
    </div>
  );
};
