import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Contact Shree Masale for organic spices, wholesale masala supply, export enquiries, and worldwide spice delivery.",
  "/contact"
);

export default function ContactPage() {
  return (
    <section className="bg-spice-radial py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's talk spices, sourcing, and supply"
          text="Send an enquiry for retail, wholesale, export, or custom packaging support."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal>
            <div className="grid gap-5">
              <div className="rounded-[1.5rem] bg-white p-6 shadow-soft dark:bg-white/8">
                <MapPin className="h-7 w-7 text-deep-red dark:text-saffron" />
                <h2 className="mt-4 font-black text-masala-ink dark:text-white">Address</h2>
                <p className="mt-2 text-sm leading-7 text-stone-700 dark:text-stone-300">Pune, Maharashtra, India</p>
              </div>
              <div className="rounded-[1.5rem] bg-white p-6 shadow-soft dark:bg-white/8">
                <Phone className="h-7 w-7 text-deep-red dark:text-saffron" />
                <h2 className="mt-4 font-black text-masala-ink dark:text-white">Phone</h2>
                <a href="tel:+919999999999" className="mt-2 block text-sm font-semibold text-stone-700 hover:text-deep-red dark:text-stone-300">+91 99999 99999</a>
              </div>
              <div className="rounded-[1.5rem] bg-white p-6 shadow-soft dark:bg-white/8">
                <Mail className="h-7 w-7 text-deep-red dark:text-saffron" />
                <h2 className="mt-4 font-black text-masala-ink dark:text-white">Email</h2>
                <a href="mailto:sales@shreemasale.com" className="mt-2 block text-sm font-semibold text-stone-700 hover:text-deep-red dark:text-stone-300">sales@shreemasale.com</a>
              </div>
              <div className="grid min-h-64 place-items-center rounded-[1.5rem] border border-dashed border-deep-red/30 bg-white p-6 text-center shadow-soft dark:border-white/20 dark:bg-white/8">
                <div>
                  <MapPin className="mx-auto h-10 w-10 text-saffron" />
                  <p className="mt-3 font-black text-masala-ink dark:text-white">Google Maps placeholder</p>
                  <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">Embed your live business location before launch.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
