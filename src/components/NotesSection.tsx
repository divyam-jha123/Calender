interface NotesSectionProps {
  lineCount?: number;
}

export const NotesSection = ({ lineCount = 5 }: NotesSectionProps) => {
  return (
    <div className="flex flex-col pt-1">
      <span className="text-[11px] font-medium text-gray-500 mb-4">Notes</span>
      <div className="flex flex-col gap-[22px]">
        {Array.from({ length: lineCount }).map((_, i) => (
          <div
            key={i}
            className="w-full border-b border-gray-300"
          />
        ))}
      </div>
    </div>
  );
};
