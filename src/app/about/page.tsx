import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/section-title";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Pyunli, our journey, mission, values, and people working for Himalayan villages.",
};

const timeline = [
  { year: "2018", text: "Pyunli began as a volunteer effort supporting school children in remote hamlets." },
  { year: "2020", text: "Women self-help and livelihood circles were launched in three villages." },
  { year: "2022", text: "Environment and awareness programs expanded across districts." },
  { year: "2025", text: "Integrated village support now reaches multiple Himalayan communities." },
];

const values = ["Compassion", "Dignity", "Community leadership", "Transparency", "Sustainability"];

export default function AboutPage() {
  return (
    <section className="section-shell py-10 sm:py-14">
      <SectionTitle
        eyebrow="About Pyunli"
        title="A people-first journey from the hills"
        description="Pyunli was born from a simple belief: every village carries strength, wisdom, and hope. With care and collaboration, that hope can flourish."
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Our Story</h3>
          <p className="mt-3 text-[#7b6a3d]">
            What started with a few notebooks and evening classes has become a broader movement for human dignity in
            Uttarakhand. Pyunli listens first, then works with families, youth, and local women leaders to design
            meaningful action.
          </p>
          <p className="mt-3 text-[#7b6a3d]">
            We are not here to impose solutions. We are here to walk together, village by village.
          </p>
        </article>
        <Image
          src="/images/community.svg"
          alt="Pyunli team with village community"
          width={1200}
          height={800}
          className="h-full w-full rounded-2xl border border-[#ecdea8] object-cover"
        />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Mission</h3>
          <p className="mt-2 text-[#7b6a3d]">To nurture equitable opportunities in Himalayan villages through education, empowerment, and community-led development.</p>
          <h3 className="mt-5 font-heading text-2xl text-[#5d4b1f]">Vision</h3>
          <p className="mt-2 text-[#7b6a3d]">A resilient Uttarakhand where every child learns, every woman leads, and every village thrives with dignity.</p>
        </article>

        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Our Values</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-[#7b6a3d]">
            {values.map((value) => (
              <li key={value} className="rounded-lg bg-[#fff5de] px-3 py-2">{value}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="mt-8 rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
        <h3 className="font-heading text-2xl text-[#5d4b1f]">Our Journey</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {timeline.map((entry) => (
            <div key={entry.year} className="rounded-xl border border-[#f1e6ba] p-4">
              <p className="text-sm font-semibold text-[#b8860b]">{entry.year}</p>
              <p className="mt-1 text-sm text-[#7b6a3d]">{entry.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
        <h3 className="font-heading text-2xl text-[#5d4b1f]">Team & Volunteers</h3>
        <p className="mt-2 text-[#7b6a3d]">
          Our team includes educators, social workers, grassroots volunteers, and village champions who understand local
          realities and work with empathy every day.
        </p>
      </div>
    </section>
  );
}
