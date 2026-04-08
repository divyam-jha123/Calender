interface PhotoSectionProps {
  imageSrc: string;
  month: string;
  year: number;
  onPrev?: () => void;
  onNext?: () => void;
  onToday?: () => void;
}

export const PhotoSection = ({ imageSrc, month, year, onPrev, onNext, onToday }: PhotoSectionProps) => {
  return (
    <div className="relative w-[600px] bg-white overflow-hidden font-sans shadow-lg">

      {/* Main Image Layer */}
      <div className="relative h-[87%] w-full">
        <img
          src={imageSrc}
          alt="Calendar Cover"
          className="w-full h-full object-cover"
        />

        {/* Navigation Controls */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <button
            onClick={onPrev}
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 flex items-center justify-center hover:bg-white transition-all shadow-md cursor-pointer text-sm font-bold"
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            onClick={onToday}
            className="px-3 h-8 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 text-[11px] font-semibold hover:bg-white transition-all shadow-md cursor-pointer tracking-wide"
          >
            TODAY
          </button>
          <button
            onClick={onNext}
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 flex items-center justify-center hover:bg-white transition-all shadow-md cursor-pointer text-sm font-bold"
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        {/* We use clip-path to create the specific geometric cutout */}
        <div
          className="absolute bottom-0 left-77 w-full h-100 bg-[#2a92d4] flex items-end justify-end pr-85 pb-5"
          style={{
            clipPath: "polygon(100% 0, 0% 100%, 100% 100%)"
          }}
        >
          <div className="text-white text-right leading-tight">
            <p className="text-2xl font-light opacity-90">{year}</p>
            <h1 className="text-4xl font-black tracking-tight">{month}</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

