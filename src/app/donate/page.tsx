import type { Metadata } from "next";
import SectionTitle from "@/components/section-title";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Pyunli through UPI and Razorpay. Your contribution supports education, awareness, and Himalayan village welfare.",
};

export default function DonatePage() {
  return (
    <section className="section-shell py-10 sm:py-14">
      <SectionTitle
        eyebrow="Donate"
        title="Your support can change a village story"
        description="Every contribution, small or big, strengthens learning, dignity, and resilience in Uttarakhand's rural communities."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Where your donation goes</h3>
          <ul className="mt-3 space-y-2 text-sm text-[#7b6a3d]">
            <li>Rs 500 helps educational support for children.</li>
            <li>Rs 2000 supports awareness and village outreach campaigns.</li>
            <li>Rs 5000 strengthens women-led livelihood and community programs.</li>
          </ul>

          <div className="mt-6 rounded-xl bg-[#fff5de] p-4">
            <p className="text-sm font-semibold text-[#664f1f]">UPI Payment</p>
            <p className="mt-1 text-sm text-[#7b6a3d]">UPI ID: pyunli@upi</p>
            <p className="text-xs text-[#9a8756]">Scan QR placeholder below or pay directly via any UPI app.</p>
            <div className="mt-4 h-44 w-44 rounded-lg border border-dashed border-[#d4b75c] bg-[#ffe8b8]/80" />
          </div>
        </article>

        <article className="rounded-2xl border border-[#ecdea8] bg-[#fff5de] p-6">
          <h3 className="font-heading text-2xl text-[#5d4b1f]">Secure Online Contribution</h3>
          <p className="mt-2 text-sm text-[#7b6a3d]">
            Razorpay integration placeholder for quick and secure donations using cards, net banking, and UPI.
          </p>
          <button type="button" className="mt-5 rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-5 py-2.5 text-sm font-semibold text-white">
            Donate via Razorpay (Placeholder)
          </button>

          <div className="mt-8 rounded-xl border border-[#ecdea8] bg-[#fff5de] p-4">
            <p className="font-semibold text-[#6a5422]">Thank you for standing with Pyunli.</p>
            <p className="mt-1 text-sm text-[#7b6a3d]">Your kindness reaches children, women, and families in the Himalayan villages we serve.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
