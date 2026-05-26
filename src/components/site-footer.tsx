import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#9eb77a] bg-gradient-to-r from-[#dce9bf] via-[#c6daa3] to-[#adc98a] shadow-[0_-10px_28px_rgba(102,132,64,0.28)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Pyunli</h3>
          <p className="mt-3 text-sm leading-6 text-[#7b6a3d]">
            A nonprofit from Uttarakhand working for education, dignity, and resilient Himalayan villages.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#5d4b1f]">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#7b6a3d]">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/work">Our Work</Link></li>
            <li><Link href="/donate">Donate</Link></li>
            <li><Link href="/events-gallery">Events & Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#5d4b1f]">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#7b6a3d]">
            <li>Email: hello@pyunli.org</li>
            <li>Phone: +91 98765 43210</li>
            <li>WhatsApp: +91 98765 43210</li>
            <li>Dehradun, Uttarakhand, India</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#5d4b1f]">Follow Us</h4>
          <div className="mt-3 flex gap-3 text-sm text-[#7b6a3d]">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="YouTube">YouTube</a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#9eb77a] px-4 py-4 text-center text-xs text-[#7a6733]">
        Copyright {new Date().getFullYear()} Pyunli. All rights reserved.
      </div>
    </footer>
  );
}
