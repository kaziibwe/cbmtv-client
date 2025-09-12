"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Fade from "embla-carousel-fade";
import Image from "next/image";
import { Button } from "./ui/button";
import { Play } from "lucide-react";

export const LanderCarousel = () => {
  const [emblaRef] = useEmblaCarousel({ loop: false }, [Autoplay(), Fade()]);

  const slides = [
    {
      image: "/images/prog9.jpeg",
      title: "Winning Proposal",
      description:
        "A story of rivalry, support, and success as Emily and Sarah compete for a promotion with Alex's unwavering help.",
    },
    {
      image: "/images/program2.png",
      title: "",
      description: ".",
    },
    {
      image: "/images/program3.png",
      title: "",
      description: ".",
    },
    {
      image: "/images/program4.png",
      title: "",
      description: "",
    },
    {
      image: "/images/program5.png",
      title: "Music",
      description:
        "A dynamic music streaming experience with diverse genres, live shows, and exclusive content.",
    },
    {
      image: "/images/program6.png",
      title: "Sports",
      description:
        "Stream live sports games and shows with nonstop action and expert insights.",
    },
  ];

  return (
    <>
      <div
        className="overflow-hidden w-full mx-auto flex items-center justify-center h-[70vh]"
        ref={emblaRef}
      >
        <div className="flex w-full h-full">
          {slides?.map((slide, index) => {
            return (
              <div className="embla__slide relative h-full w-full" key={index}>
                {/* the image */}
                <Image
                  width={800}
                  height={450}
                  className="w-full h-full object-cover object-center"
                  src={slide?.image}
                  alt={slide?.description}
                />

                {/* title/subtitle */}
                <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent text-white p-4 sm:p-8 md:p-12 py-10 sm:py-16 md:py-20 w-full">
                  <div className="w-full md:w-3/5 lg:w-2/5">
                    <h1 className="text-white text-xl sm:text-2xl md:text-3xl capitalize font-semibold">
                      {slide.title}
                    </h1>
                    <p className="text-white/60 text-base sm:text-lg my-4 font-normal">
                      {slide.description}
                    </p>
                    <Button
                      variant="outline"
                      className="rounded-lg bg-transaprent  hover:bg-[#ffd700]/50 border border-[#ffd700]/50 text-[#ffd700] h-12 py-6  capitalize cursor-pointer mt-3"
                    >
                      <span className=" space-x-3 flex items-center">
                        <Play />
                        <span className="text-md font-light">
                          Watch Trailer
                        </span>
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
