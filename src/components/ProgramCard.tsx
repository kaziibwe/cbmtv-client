import Link from "next/link";
import Image from "next/image";

interface ProgramCardProps {
  src: string;
  alt: string;
  slug: string;
}

export const ProgramCard = ({ src, alt, slug }: ProgramCardProps) => {
  return (
    <div className="w-full aspect-3/4 rounded-lg hover:border-4 hover:scale-105 duration-300 border-chart-4 overflow-hidden z-0">
      <Link href={`/programs/${slug}`}>
        <Image
          src={src}
          alt={alt}
          width={500}
          height={500}
          className="w-full h-full  object-cover"
        />
      </Link>
    </div>
  );
};
