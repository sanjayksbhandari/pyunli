import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/section-title";
import { workAreas } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore Pyunli programs across education, women empowerment, environment, village development, and social welfare.",
};

export default function WorkPage() {
  return (
    <section className="section-shell py-10 sm:py-14">
      <SectionTitle
        eyebrow="Our Work"
        title="Programs rooted in community needs"
        description="Each initiative is practical, local, and human-centered."
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {workAreas.map((area) => (
          <article key={area.title} className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-4">
            <Image src={area.image} alt={area.title} width={1200} height={800} className="h-44 w-full rounded-xl object-cover" />
            <h3 className="mt-4 font-heading text-2xl text-[#5d4b1f]">{area.title}</h3>
            <p className="mt-2 text-sm text-[#7b6a3d]">{area.description}</p>
            <p className="mt-3 text-sm font-semibold text-[#b8860b]">{area.impact}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
