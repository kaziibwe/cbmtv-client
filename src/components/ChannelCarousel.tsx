// app/page.js or any component

import Swiper from "./ChannelSwiper";
import { Button } from "./ui/button";

const channels = [
  { src: "/images/channel1.png", slug: "channels/music" },
  { src: "/images/channel2.png", slug: "channels/discovery" },
  { src: "/images/channel3.png", slug: "channels/fashion" },
  { src: "/images/channel4.png", slug: "channels/voices" },
  { src: "/images/channel5.png", slug: "channels/nature" },
  { src: "/images/channel6.png", slug: "channels/gospel" },
  { src: "/images/channel7.png", slug: "channels/ent" },
  { src: "/images/channel8.png", slug: "channels/movies" },
  { src: "/images/channel9.png", slug: "channels/comic" },
  { src: "/images/channel10.png", slug: "channels/sports" },
];

export default function ChannelCarousel() {
  return (
    <div className="px-10 py-24 mt-10">
      <Swiper posters={channels} slidesToShow={5} slidesToScroll={1} />
    </div>
  );
}
