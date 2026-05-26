import type { Metadata } from "next";
import SectionTitle from "@/components/section-title";
import GalleryAlbum from "@/components/gallery-album";

export const metadata: Metadata = {
  title: "Events and Gallery",
  description: "Explore Pyunli events and a memory-style gallery from education camps, plantation drives, and village activities.",
};

export default function EventsGalleryPage() {
  return (
    <section className="section-shell py-10 sm:py-14">
      <SectionTitle
        eyebrow="Events & Gallery"
        title="A memory album of hope and participation"
        description="From learning camps to plantation drives, each event reflects community effort and shared joy."
      />
      <div className="mt-8 rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-5 sm:p-6">
        <GalleryAlbum />
      </div>
    </section>
  );
}
