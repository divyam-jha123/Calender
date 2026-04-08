import { useState } from 'react';
import type { Note } from '../App';

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface MobileNotesSectionProps {
  notes: Note[];
  onDeleteNote: (id: number) => void;
  onAddManualNote: (message: string) => void;
}

export const MobileNotesSection = ({ notes, onDeleteNote, onAddManualNote }: MobileNotesSectionProps) => {
  const [showInput, setShowInput] = useState(false);
  const [inputText, setInputText] = useState('');

  const handleSave = () => {
    if (inputText.trim()) {
      onAddManualNote(inputText.trim());
      setInputText('');
      setShowInput(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    else if (e.key === 'Escape') {
      setShowInput(false);
      setInputText('');
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[15px] font-bold text-accent tracking-tight">Journal Notes</h3>
        <button
          onClick={() => setShowInput(true)}
          className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center shadow-lg hover:bg-accent-dark transition-all cursor-pointer text-lg font-bold"
          aria-label="Add note"
        >
          +
        </button>
      </div>

      {/* Inline input (shown when + is tapped) */}
      {showInput && (
        <div className="flex items-center gap-2 mb-3">
          <input
            autoFocus
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write a note..."
            className="flex-1 px-3 py-2 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all placeholder:text-gray-400"
          />
          <button
            onClick={handleSave}
            disabled={!inputText.trim()}
            className="px-3 py-2 text-xs font-semibold text-white bg-accent rounded-lg cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
          >
            Save
          </button>
        </div>
      )}

      {/* Notes list */}
      {notes.length === 0 ? (
        <p className="text-[13px] text-gray-400 italic">No notes for this month yet...</p>
      ) : (
        <div className="flex flex-col gap-2">
          {notes.map((note) => (
            <div
              key={note.id}
              className="group flex items-start gap-2.5 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 transition-all hover:bg-accent/5 hover:border-accent/15"
            >

              <div className="flex-1 min-w-0">
                {/* Date range badge (if range note) */}
                {note.startDate && note.endDate && (
                  <div className="text-[9px] font-semibold text-accent tracking-wide uppercase mb-0.5">
                    {note.startDate.day} {MONTH_SHORT[note.startDate.month]} → {note.endDate.day} {MONTH_SHORT[note.endDate.month]}
                  </div>
                )}

                <p className="text-[13px] text-gray-600 leading-snug truncate">
                  {note.message}
                </p>
              </div>

              {/* Delete — visible on hover / always visible on touch */}
              <button
                onClick={() => onDeleteNote(note.id)}
                className="w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full text-gray-300 hover:text-red-500 hover:bg-red-50 md:opacity-0 md:group-hover:opacity-100 transition-all cursor-pointer text-[10px] mt-0.5"
                aria-label="Delete note"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
