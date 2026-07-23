import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.services.title,
  description: site.pageMeta.services.description,
};

const DETAILS: Record<string, string[]> = {
  "Box Braids": [
    "Small, medium & jumbo sizes",
    "Even, consistent parts",
    "Quality braiding hair included",
    "Upfront price before we start",
  ],
  "Knotless Braids": [
    "Feed-in technique from the root",
    "Less tension on your scalp",
    "Natural, seamless finish",
    "Small, medium & large sizes",
  ],
  Cornrows: [
    "Straight-back & freestyle patterns",
    "Braided close to the scalp",
    "Clean, long-lasting hold",
    "Great for kids & adults alike",
  ],
  "Kids' Braiding": [
    "Gentle, patient appointments",
    "Fun, school-ready styles",
    "Age-appropriate scheduling",
    "Comfortable, unrushed sessions",
  ],
  "Braid Styling & Updos": [
    "Ponytails, buns & half-ups",
    "Special-occasion styling",
    "Works with your existing braids",
    "Quick refresh appointments",
  ],
  "Hair Extensions & Installs": [
    "Quality braiding hair & extensions",
    "Matched length, color & fullness",
    "Careful, damage-conscious install",
    "Consultation before every install",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Our services"
        title="Braids, styling & kids' care — styled with care."
        desc="From box braids to knotless installs, cornrows to kids' styles — every appointment starts with a real conversation about the style you want."
      />

      <section className="container-x py-16 md:py-20">
        <div className="space-y-16">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 overflow-hidden rounded-lg md:h-80">
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div>
                  <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-bark">{s.desc}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {(DETAILS[s.title] || []).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm font-semibold text-char">
                        <Check size={16} className="mt-0.5 shrink-0 text-ember" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-grad mt-6 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle size={15} /> Ask about {s.title.toLowerCase()}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">How it works</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              From your message to your new style.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div>
                  <span className="font-display text-5xl font-bold text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
