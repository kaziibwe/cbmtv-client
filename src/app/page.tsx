import ChannelCarousel from "@/components/ChannelCarousel";
import { LanderCarousel } from "@/components/LanderCarousel";
import {ProgramGrid} from "@/components/ProgramGrid";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <LanderCarousel />
      <ProgramGrid/>
      <ChannelCarousel />
    </>
  );
}
