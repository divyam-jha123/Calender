interface PhotoSectionProps {
  imageSrc: string;
  month: string;
  year: number;
}

export const PhotoSection = ({ imageSrc, month, year }: PhotoSectionProps) => {
  return (
    <div className="relative w-[600px] bg-white overflow-hidden font-sans shadow-lg">

      {/* Main Image Layer */}
      <div className="relative h-[87%] w-full">
        <img
          src={imageSrc}
          alt="Glacier Climbing"
          className="w-full h-full object-cover"
        />

        {/* We use clip-path to create the specific geometric cutout */}
        <div
          className="absolute bottom-0 left-80 w-full h-100 bg-[#2a92d4] flex items-end justify-end pr-90 pb-5"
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

      {/* Bottom Notes Section
      <div className="bg-white px-10 py-6">
        <p className="text-gray-600 font-bold text-sm mb-2">Notes</p>
        <div className="w-full h-[1px] bg-gray-200" />
      </div> */}

    </div>
  );
};

