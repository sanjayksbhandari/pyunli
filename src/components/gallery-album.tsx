"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryItems } from "@/lib/site-data";

const categories = [
  "All",
  "Education camps",
  "Plantation drives",
  "Women workshops",
  "Village activities",
  "Awareness programs",
];

export default function GalleryAlbum() {
  const [category, setCategory] = useState("All");
  const [activeId, setActiveId] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category)),
    [category]
  );

  const activeIndex = filtered.findIndex((item) => item.id === activeId);
  const activeItem = activeIndex >= 0 ? filtered[activeIndex] : null;

  const goNext = () => {
    if (activeIndex < 0) return;
    setActiveId(filtered[(activeIndex + 1) % filtered.length].id);
  };

  const goPrev = () => {
    if (activeIndex < 0) return;
    setActiveId(filtered[(activeIndex - 1 + filtered.length) % filtered.length].id);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-full px-4 py-2 text-sm ${
              category === item ? "bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] text-white" : "bg-[#fff1bf] text-[#3a5842]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className="overflow-hidden rounded-2xl border border-[#ecdea8] bg-[#fff5de] text-left shadow-sm transition hover:-translate-y-0.5"
          >
            <Image src={item.image} alt={item.title} width={640} height={420} className="h-48 w-full object-cover" />
            <div className="p-3">
              <p className="text-xs uppercase tracking-wide text-[#9a8756]">{item.category}</p>
              <p className="mt-1 text-sm font-semibold text-[#6a5422]">{item.title}</p>
            </div>
          </button>
        ))}
      </div>

      {activeItem ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setActiveId(null)}>
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#fff5de] p-4"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const delta = event.changedTouches[0].clientX - touchStart;
              if (delta > 40) goPrev();
              if (delta < -40) goNext();
              setTouchStart(null);
            }}
          >
            <Image src={activeItem.image} alt={activeItem.title} width={1024} height={768} className="h-auto w-full rounded-xl" />
            <div className="mt-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs text-[#9a8756]">{activeItem.category}</p>
                <p className="text-sm font-semibold text-[#6a5422]">{activeItem.title}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={goPrev} className="rounded-full bg-[#fff1bf] px-3 py-1.5 text-sm text-[#6a5422]">
                  Prev
                </button>
                <button type="button" onClick={goNext} className="rounded-full bg-[#fff1bf] px-3 py-1.5 text-sm text-[#6a5422]">
                  Next
                </button>
                <button type="button" onClick={() => setActiveId(null)} className="rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-3 py-1.5 text-sm text-white">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
