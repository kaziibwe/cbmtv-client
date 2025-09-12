'use client';
import { ProgramCard } from '@/components/ProgramCard';
import { programs } from '@/lib/data';

export default function ProgramsPage() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-10 px-4 sm:px-12 mb-24">
      {programs.map((program, index) => (
        <ProgramCard key={index} {...program} />
      ))}
    </section>
  );
}
