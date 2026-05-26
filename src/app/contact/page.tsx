import type { Metadata } from "next";
import SectionTitle from "@/components/section-title";
import { faqItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Pyunli for volunteering, partnerships, donations, and community support in Uttarakhand.",
};

export default function ContactPage() {
  return (
    <section className="section-shell py-10 sm:py-14">
      <SectionTitle
        eyebrow="Contact"
        title="Let us walk together for stronger villages"
        description="Reach out for volunteering, partnerships, donations, and local collaboration."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Send a Message</h3>
          <form className="mt-4 space-y-3">
            <input className="w-full rounded-xl border border-[#ebdca2] px-4 py-2.5" placeholder="Your name" />
            <input className="w-full rounded-xl border border-[#ebdca2] px-4 py-2.5" placeholder="Email" type="email" />
            <input className="w-full rounded-xl border border-[#ebdca2] px-4 py-2.5" placeholder="Phone" />
            <textarea className="h-28 w-full rounded-xl border border-[#ebdca2] px-4 py-2.5" placeholder="Your message" />
            <button type="button" className="rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-5 py-2.5 text-sm font-semibold text-white">
              Send Message
            </button>
          </form>
        </article>

        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Contact Details</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#7b6a3d]">
            <li>Email: <a href="mailto:hello@pyunli.org" className="text-[#b8860b]">hello@pyunli.org</a></li>
            <li>Phone: <a href="tel:+919876543210" className="text-[#b8860b]">+91 98765 43210</a></li>
            <li>WhatsApp: <a href="https://wa.me/919876543210" className="text-[#b8860b]">Chat on WhatsApp</a></li>
            <li>Address: Dehradun, Uttarakhand, India</li>
          </ul>

          <div className="mt-5 overflow-hidden rounded-xl border border-[#ecdea8]">
            <iframe
              title="Pyunli map"
              src="https://www.google.com/maps?q=Dehradun,Uttarakhand&output=embed"
              className="h-56 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-5">
            <p className="text-sm font-semibold text-[#5d4b1f]">Social Media</p>
            <div className="mt-2 flex gap-4 text-sm text-[#b8860b]">
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">YouTube</a>
            </div>
          </div>
        </article>
      </div>

      <div className="mt-8 rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
        <h3 className="font-heading text-2xl text-[#5d4b1f]">Frequently Asked Questions</h3>
        <div className="mt-4 space-y-3">
          {faqItems.map((item) => (
            <details key={item.question} className="rounded-xl border border-[#f1e6ba] px-4 py-3">
              <summary className="cursor-pointer text-sm font-semibold text-[#6a5422]">{item.question}</summary>
              <p className="mt-2 text-sm text-[#7b6a3d]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
