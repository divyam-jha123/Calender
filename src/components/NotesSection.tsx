interface NotesSectionProps {
  lineCount?: number;
}

export const NotesSection = ({ lineCount = 5 }: NotesSectionProps) => {
  return (
    <div className="flex flex-col pt-1">
      <span className="text-[11px] font-medium text-gray-500 mb-4">Notes</span>
      <div className="flex flex-col gap-[22px]">
        {Array.from({ length: lineCount }).map((_, i) => (
          <input type="text" className="border-b text-gray-700 border-gray-300 h-3 outline-none" />
        ))}
      </div>
    </div>
  );
};
