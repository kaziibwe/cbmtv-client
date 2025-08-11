'use client'

import { useEffect, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { FaPlay } from "react-icons/fa";
import ChannelCarousel from "@/components/ChannelCarousel";
import ProgramCarousel from "@/components/ProgramCarousel";

const slides = [
  {
    image: "/images/prog9.jpeg",
    title: "Winning Proposal",
    description: "A story of rivalry, support, and success as Emily and Sarah compete for a promotion with Alex's unwavering help.",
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
    description: "A dynamic music streaming experience with diverse genres, live shows, and exclusive content.",
  },
  {
    image: "/images/program6.png",
    title: "Sports",
    description: "Stream live sports games and shows with nonstop action and expert insights.",
  },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance slides every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Swipe handlers for mobile
  const swipeHandlers = useSwipeable({
    onSwipedLeft: () =>
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      ),
    onSwipedRight: () =>
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? slides.length - 1 : prevIndex - 1
      ),
    preventScrollOnSwipe: true,
    trackMouse: true, // for desktop testing
  });

  return (
    <main className="home-container" style={{ position: 'relative' }}>
      <div className="slideshow-container" {...swipeHandlers}>
        {slides.map((slide, index) => (
          <div
            className={`slide ${index === currentIndex ? "active" : ""}`}
            key={index}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-content">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <a href="/programs" className="watch-button">
                <FaPlay style={{ marginRight: "8px" }} />
                Watch Trailer
              </a>
            </div>
          </div>
        ))}

        <div className="dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active-dot" : ""}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>

      <a href="/channels" className="attention-link">EXPLORE ALL CHANNELS</a>
      <ChannelCarousel />
      <div className="horizontal-menu">
        <a href="/programs" className="attention-link2">EXPLORE YOUR FAVORITE PROGRAMS</a>
        <span>TV Shows</span>
        <span>Movies</span>
        <span>Documentaries</span>
        <span>Music Videos</span>
      </div>
      <ProgramCarousel />
    </main>
  );
}
