import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/section-title";
import { events, impactStats, testimonials, workAreas } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Pyunli is a nonprofit from Uttarakhand supporting education, women empowerment, village development, and environmental awareness.",
};

export default function HomePage() {
  return (
    <>
      <section className="section-shell py-10 sm:py-14">
        <div className="grid items-center gap-8 rounded-3xl bg-[#fff5cc] p-6 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#866f33]">Pyunli NGO</p>
            <h1 className="mt-3 font-heading text-4xl leading-tight text-[#5d4b1f] sm:text-5xl">
              Together for Better Villages and Brighter Futures
            </h1>
            <p className="mt-4 max-w-xl text-[#7b6a3d]">
              Pyunli works hand in hand with families in Uttarakhand to support child education, women-led livelihoods,
              environmental care, and stronger village communities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/donate" className="rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-5 py-2.5 text-sm font-semibold text-white">
                Donate Now
              </Link>
              <Link href="/contact" className="rounded-full border border-[#d0b155] px-5 py-2.5 text-sm font-semibold text-[#6a5422]">
                Volunteer with Us
              </Link>
            </div>
          </div>
          <Image
            src="/images/hero.svg"
            alt="Pyunli working with Himalayan villages"
            width={1200}
            height={800}
            className="w-full rounded-2xl border border-[#ecdca3]"
            priority
          />
        </div>
      </section>

      <section className="section-shell py-10">
        <SectionTitle
          eyebrow="Our Mission"
          title="A simple promise: no village left behind"
          description="We believe every child deserves learning, every woman deserves opportunity, and every village deserves respect and support."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat) => (
            <article key={stat.label} className="rounded-2xl border border-[#ebdca2] bg-[#fff5de] p-5">
              <p className="font-heading text-3xl text-[#b8860b]">{stat.value}</p>
              <p className="mt-1 text-sm text-[#7b6a3d]">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-10">
        <SectionTitle
          eyebrow="Featured Activities"
          title="Grounded in real village needs"
          description="Our initiatives are designed with community voices and local participation at the center."
        />
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {workAreas.slice(0, 3).map((area) => (
            <article key={area.title} className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-4">
              <Image src={area.image} alt={area.title} width={1200} height={800} className="h-44 w-full rounded-xl object-cover" />
              <h3 className="mt-4 font-heading text-2xl text-[#5d4b1f]">{area.title}</h3>
              <p className="mt-2 text-sm text-[#7b6a3d]">{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-10">
        <SectionTitle eyebrow="Upcoming Events" title="Moments of hope, learning, and participation" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {events.map((event) => (
            <article key={event.title} className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-5">
              <p className="text-xs uppercase tracking-wide text-[#927f50]">{event.date}</p>
              <h3 className="mt-2 font-heading text-2xl text-[#5d4b1f]">{event.title}</h3>
              <p className="mt-1 text-sm font-semibold text-[#7a6733]">{event.location}</p>
              <p className="mt-2 text-sm text-[#7b6a3d]">{event.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-10">
        <SectionTitle eyebrow="Voices" title="Stories that keep us going" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-5 text-sm text-[#7a6733]">
              <p>&quot;{item.quote}&quot;</p>
              <footer className="mt-3 border-t border-[#f3e8be] pt-3">
                <p className="font-semibold text-[#6a5422]">{item.name}</p>
                <p className="text-xs text-[#8a784a]">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}
