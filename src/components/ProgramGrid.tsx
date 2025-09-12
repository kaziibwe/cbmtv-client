import { ProgramCard } from "./ProgramCard";

interface Program {
  src: string;
  alt: string;
  width: number;
  height: number;
  slug: string;
}

export const ProgramGrid = () => {
  const programs: Program[] = [
    { src: '/images/program4.png', alt: 'Image 1', width: 400, height: 400, slug: 'program1' },
    { src: '/images/program6.png', alt: 'Image 2', width: 400, height: 400, slug: 'program2' },
    { src: '/images/program7.png', alt: 'Image 3', width: 400, height: 400, slug: 'program3' },
    { src: '/images/program4.png', alt: 'Image 4', width: 400, height: 400, slug: 'program4' },
    { src: '/images/program5.png', alt: 'Image 5', width: 400, height: 400, slug: 'program5' },
    { src: '/images/program6.png', alt: 'Image 6', width: 400, height: 400, slug: 'program6' },
    { src: '/images/program7.png', alt: 'Image 7', width: 400, height: 400, slug: 'program7' },
    { src: '/images/program8.png', alt: 'Image 8', width: 400, height: 400, slug: 'program8' },
  ];

  return (
    <>
      <div className="flex items-center space-x-7 px-4 sm:px-12 mb-10 sm:mb-20 mt-16 overflow-x-auto py-2">
        <span className="font-semibold text-[#ffd700] whitespace-nowrap">Latest</span>
        <span className="font-light cursor-pointer hover:font-semibold text-white text-white/70 whitespace-nowrap">TV Shows</span>
        <span className="font-light cursor-pointer hover:font-semibold text-white text-white/70 whitespace-nowrap">Documentaries</span>
        <span className="font-light cursor-pointer hover:font-semibold text-white text-white/70 whitespace-nowrap">Movies</span>
        <span className="font-light cursor-pointer hover:font-semibold text-white text-white/70 whitespace-nowrap">Music Videos</span>
      </div>
      <section className="grid grid-cols-2 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-10 px-4 sm:px-12 mb-24">
        {programs.map((program, index) => (
          <ProgramCard key={index} {...program} />
        ))}
      </section>
    </>
  );
};