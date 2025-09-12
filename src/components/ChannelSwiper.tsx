// components/CardSlider.js
"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Button } from "./ui/button";
import {ArrowLeft, ArrowRight} from "lucide-react";

const Swiper = ({ posters, slidesToShow = 3, slidesToScroll = 1 }) => {
  // Custom Arrow Components
  const NextArrow = ({ onClick }) => (
    <div
      className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-white opacity-40 hover:opacity-100 text-2xl h-12 w-12 flex items-center justify-center rounded-lg hover:bg-white/10 "
      onClick={onClick}
    >
      <ArrowRight/>
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div
      className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-white opacity-40 hover:opacity-100 text-2xl h-12 w-12 flex items-center justify-center  hover:bg-white/10  rounded-lg"
      onClick={onClick}
    >
      <ArrowLeft/>
    </div>
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow,
    slidesToScroll,
    autoplay: true,
    autoplaySpeed: 2500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <div className="relative">
      <Slider {...settings}>
        {posters.map((poster, index) => (
          <div key={index} className="px-2">
            <img
              src={poster.src}
              alt={poster.slug || `Poster ${index + 1}`}
              className="w-full h-auto object-cover rounded-lg shadow-md"
            />
          </div>
        ))}
      </Slider>
      <Button
                      variant="outline"
                      className="absolute -top-24  left-1/2 -translate-x-1/2 rounded-lg bg-[#ffd700]/80 border border-[#ffd700]/50 text-black font-semibold h-12 py-6 px-8 capitalize cursor-pointer mt-3"
                    >
                      <span className=" space-x-3 flex items-center">
                       
                        <span className="text-md">
                          Explore All Channels
                        </span>
                      </span>
                    </Button>
    </div>
  );
};

export default Swiper;
