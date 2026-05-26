"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site-data";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#9eb77a] bg-gradient-to-r from-[#dce9bf]/95 via-[#c6daa3]/95 to-[#adc98a]/95 shadow-[0_10px_30px_rgba(102,132,64,0.34)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#fff8d1] to-[#ffd96e] text-lg font-bold text-[#6a5422] shadow-[0_6px_18px_rgba(184,134,11,0.25)]">
            P
          </span>
          <div>
            <p className="font-heading text-xl font-semibold text-[#5d4b1f]">Pyunli</p>
            <p className="text-xs text-[#8a784a]">Uttarakhand, India</p>
          </div>
        </Link>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <nav className="flex items-center gap-1 rounded-full border border-[#a6be86] bg-[#edf5d8]/80 px-2 py-1 shadow-[0_4px_14px_rgba(102,132,64,0.2)]">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#ffe189] text-[#8d6708] shadow-[0_4px_12px_rgba(184,134,11,0.22)]"
                      : "text-[#6f5b2a] hover:bg-[#f7f0c9] hover:text-[#8d6708]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/donate"
            className="rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#258549]"
          >
            Donate
          </Link>
        </div>

        <Link
          href="/donate"
          className="rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#258549] md:hidden"
        >
          Donate
        </Link>
      </div>

      <nav className="mx-auto flex max-w-6xl gap-3 overflow-x-auto px-4 pb-3 md:hidden sm:px-6 lg:px-8">
        {navLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs ${active ? "bg-[#ffe189] text-[#b8860b] shadow-[0_4px_12px_rgba(184,134,11,0.22)]" : "bg-[#fff5c6] text-[#7b6a3d]"}`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
