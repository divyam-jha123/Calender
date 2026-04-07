import { PhotoSection } from './components/PhotoSection';
import { CalendarSection } from './components/CalendarSection';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const App = () => {
  // Default to January 2022 to match the reference design
  const year = 2022;
  const monthIndex = 0; // January

  return (
    <div className="w-[600px] h-[700px] bg-white shadow-2xl flex flex-col overflow-hidden">
      <PhotoSection
        imageSrc="/calendar-photo.png"
        month={MONTH_NAMES[monthIndex]}
        year={year}
      />
      <CalendarSection year={year} month={monthIndex} />
    </div>
  );
};