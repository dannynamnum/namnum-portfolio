/**
 * Editorial Monochrome — Work index.
 * A visual-first selected-designs gallery sits above the full case-study list.
 */
import { useState } from "react";
import SEO from "@/components/site/SEO";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { ContactSection } from "@/components/site/ContactSection";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { A } from "@/lib/assets";
import { caseStudies } from "@/lib/caseStudies";

const filters = [
  { id: "all", label: "All" },
  { id: "real-estate", label: "Real Estate" },
  { id: "hospitality", label: "Hospitality" },
  { id: "saas", label: "SaaS" },
  { id: "kiosks", label: "Kiosks" },
] as const;

const selectedDesigns = [
  {
    slug: "babcock-ranch",
    title: "Babcock Ranch",
    category: "Real Estate · Web",
    image: "/assets/babcock-gallery.png",
    alt: "Babcock Ranch website shown across desktop and tablet displays",
  },
  {
    slug: "gl-homes",
    title: "GL Homes",
    category: "Real Estate · Web",
    image: "/assets/gl-homes-gallery.png",
    alt: "GL Homes website shown across a laptop and phone",
  },
  {
    slug: "penn-entertainment",
    title: "PENN Entertainment",
    category: "Hospitality · Kiosk",
    image: "/assets/penn-gallery-redacted.png",
    alt: "PENN Play loyalty and casino offer screens displayed across three phones",
  },
  {
    slug: "payology-app",
    title: "Payology App",
    category: "SaaS · Product",
    image: A.payAppIpads,
    alt: "Payology financial platform interface designs shown across tablets",
  },
];

export default function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const shown = caseStudies.filter((c) => filter === "all" || c.tags.includes(filter));

  return (
    <div className="min-h-screen bg-paper">
      <SEO
        title="Portfolio — Real Estate & Kiosk Design Work"
        description="Selected visual design work and case studies across real estate, hospitality, SaaS, and kiosks. See how better design drives real outcomes."
        ogUrl="/work"
      />
      <Nav />
      <main className="pt-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal>
            <SectionLabel index="01">Portfolio</SectionLabel>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.7rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-ink">
              Selected work<span className="text-coral">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-ink/60 md:text-lg leading-relaxed">
              Websites and digital products for real estate, hospitality, and
              fintech. Each one built to convert.
            </p>
          </Reveal>

          <section aria-labelledby="selected-designs-heading" className="mt-16 md:mt-24">
            <Reveal>
              <SectionLabel index="02">Visual index</SectionLabel>
              <h2
                id="selected-designs-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink md:text-4xl"
              >
                Selected designs<span className="text-coral">.</span>
              </h2>
            </Reveal>

            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
              {selectedDesigns.map((design, i) => (
                <Reveal
                  key={design.slug}
                  as="li"
                  delay={(i % 4) * 55}
                  className="group min-w-0"
                >
                  <Link
                    href={`/work/${design.slug}`}
                    aria-label={`View ${design.title} case study`}
                    className="block"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-ink/[0.045]">
                      <img
                        src={design.image}
                        alt={design.alt}
                        loading={i < 4 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.025] sm:p-3"
                      />
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-2 sm:mt-4">
                      <div className="min-w-0">
                        <h3 className="font-display text-[15px] font-extrabold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-coral sm:text-xl">
                          {design.title}
                        </h3>
                        <p className="mt-1.5 font-meta text-[9px] leading-relaxed text-ink/45 sm:text-[10px]">
                          {design.category}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-coral transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </section>

          <section aria-labelledby="case-studies-heading" className="mt-24 md:mt-32">
            <Reveal>
              <SectionLabel index="03">Case studies</SectionLabel>
              <h2
                id="case-studies-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink md:text-4xl"
              >
                The stories behind the work<span className="text-coral">.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    aria-pressed={filter === f.id}
                    className={`border px-4 py-2 font-meta text-[11px] transition-all duration-200 active:scale-[0.97] ${
                      filter === f.id
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="mt-12 grid gap-x-10 gap-y-16 pb-24 md:mt-14 md:grid-cols-2">
              {shown.map((cs, i) => (
                <Reveal
                  key={cs.slug}
                  delay={(i % 2) * 80}
                  className={i % 3 === 0 ? "md:col-span-2" : ""}
                >
                  <Link href={`/work/${cs.slug}`} className="group block">
                    <div className="overflow-hidden bg-ink/5">
                      <img
                        src={cs.cardImage}
                        alt={cs.heroAlt}
                        loading="lazy"
                        style={{ objectPosition: cs.heroPosition }}
                        className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.025] ${cs.heroFit === "contain" ? "bg-white object-contain" : "object-cover"} ${
                          i % 3 === 0 ? "aspect-[16/8.5]" : "aspect-[4/3]"
                        }`}
                      />
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-meta text-[11px] text-ink/45">{cs.index}</span>
                          <span className="border border-ink/15 px-2.5 py-1 font-meta text-[11px] text-ink/60">
                            {cs.industry}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-ink md:text-3xl">
                          {cs.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60 md:text-base">
                          {cs.oneLiner}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-2 h-6 w-6 shrink-0 text-coral transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </main>
      <ContactSection />
    </div>
  );
}
