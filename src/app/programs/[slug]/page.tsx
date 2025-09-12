import { programs } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const program = programs.find(p => p.slug === params.slug);

  if (!program) {
    notFound();
  }

  return (
    <>
      <div className="aspect-video mb-8 w-screen">
        <iframe
          className="w-full h-full rounded-none"
          src={`https://www.youtube.com/embed/${program.youtubeId}`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="container mx-auto px-4 mt-14 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-3">
            <h2 className="text-3xl font-bold mb-6 text-white/80">Synopsis</h2>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              {program.description} In a world where rival tech companies compete for dominance, a brilliant but disgraced programmer gets a second chance. He is hired by a mysterious benefactor to lead a secret project that could change humanity forever. But as he delves deeper, he uncovers a dangerous conspiracy that puts him and his team in the crosshairs of powerful enemies.
            </p>

            <h2 className="text-3xl font-bold mb-6 text-white/80">Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white/80">Director</h3>
                <p className="text-white/70 mt-1 text-white/60">John Doe</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white/80">Writer</h3>
                <p className="text-white/70 mt-1 text-white/60">Jane Smith</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white/80">Genre</h3>
                <p className="text-white/70 mt-1 text-white/60">Sci-Fi, Thriller</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white/80">Rating</h3>
                <p className="text-white/70 mt-1">PG-13</p>
              </div>
            </div>
            <div className="mt-10">
                <h3 className="text-xl font-semibold mb-4">Main Cast</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4">
                  <p className="text-white/70">Actor One</p>
                  <p className="text-white/70">Actor Two</p>
                  <p className="text-white/70">Actor Three</p>
                  <p className="text-white/70">Actor Four</p>
                  <p className="text-white/70">Actor Five</p>
                </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="flex items-start h-fit w-full border-b border-white/10 pb-10 mb-10">
              <div className="flex flex-col sm:flex-row items-start w-full space-y-6 sm:space-y-0 sm:space-x-6">
                <Image 
                  src={program.src} 
                  alt={`${program.alt} poster`} 
                  width={300} 
                  height={450} 
                  className="h-40 aspect-3/4 w-auto rounded-md"
                />
                <div className="w-full">
                  <h1 className="text-3xl sm:text-4xl font-bold mb-4">{program.alt}</h1>
                  <p className="text-lg text-white/70">{program.description}</p>
                  <p className="text-sm text-white/70 flex flex-col space-y-2 mt-3">
                    <span>
                      <span className="text-white font-semibold">Duration:</span> 2hrs 10min
                    </span>
                    <span>
                      <span className="text-white font-semibold">Release Date:</span> 31st Dec, 2013
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <Button className="rounded-lg bg-gradient-to-tr to-chart-5/60 from-chart-4/60 h-12 py-8 w-full text-lg text-black uppercase cursor-pointer m-0">
                Watch now
              </Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 mt-6 w-full">
                <Button className="rounded-lg hover:bg-white/60 bg-transparent to-chart-5 from-chart-4 h-12 w-full text-md text-white/40 font-light uppercase cursor-pointer border border-white/20">
                  Save
                </Button>
                <Button className="rounded-lg hover:bg-white/60 bg-transparent to-chart-5 from-chart-4 h-12 w-full text-md text-white/40 font-light uppercase cursor-pointer border border-white/20">
                  Share
                </Button>
              </div>
          </div>
        </div>
      </div>
    </>
  );
}
