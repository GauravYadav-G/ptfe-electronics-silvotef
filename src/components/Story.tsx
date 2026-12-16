import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger, SplitText, useIsoLayoutEffect } from "@/lib/anim";
import { IMG } from "@/data/site";

const CHAPTERS = [
  {
    n: "01",
    title: "Leading manufacturer & exporter of PTFE wires and cables",
    body: "PTFE Electronics (P) Ltd. manufactures premium P.T.F.E. (Teflon*) insulated electrical wires, hookup & equipment wires, multicore cables, high temperature cables, sleeves and tapes meeting Indian standard JSS-51034 and international standards MIL-W-16878 & BS3G210.",
    image: IMG.mill,
    caption: "Our Profile · Ghaziabad",
  },
  {
    n: "02",
    title: "Superior raw materials: Copper, PTFE resin & Silver",
    body: "We procure superior grade copper, PTFE resin and silver from reliable, renowned brands. Our wire products deliver heat resistance, chemical inertness, fire resistance, flame retardancy, halogen-free insulation & sheath, and high shelf life (−200 °C to +260 °C).",
    image: IMG.conveyor,
    caption: "Raw Material & Salient Features",
  },
  {
    n: "03",
    title: "30+ years of promoter expertise & R&D innovation",
    body: "Our promoters are qualified technocrats with over 30 years of experience designing and manufacturing PTFE wires and cables. Supported by our R&D Labs, our engineers custom design cost-effective, high-efficiency cables for clients across the globe.",
    image: IMG.braid,
    caption: "Our Skilled Team & R&D Labs",
  },
  {
    n: "04",
    title: "100% production tested in our dedicated laboratory",
    body: "To be a preferred supplier of quality products, 100% of production is tested in a laboratory specially designed for the purpose, with full test reports prepared and kept on record for every batch shipped.",
    image: IMG.radarMast,
    caption: "100% Lab Tested & Archived",
  },
];

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 65%",
          end: "bottom 35%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-story-line]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const chapter = CHAPTERS[active];

  return (
    <section ref={root} id="story" className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-copper/80" />
              <span className="eyebrow text-copper/90">Our Profile</span>
            </div>
            <h2 className="mt-7 max-w-2xl display-xl text-[clamp(2.3rem,5.4vw,4.8rem)] text-bone">
              <SplitText text="Built to survive" as="span" className="block" />
              <SplitText text="what comes after" as="span" className="block italic text-bone/65" stagger={0.03} />
            </h2>
          </div>
          <p className="max-w-xs font-sans text-[13px] font-light leading-relaxed text-bone/50">
            PTFE Electronics (P) Ltd. — delivering cost-effective, high-efficiency PTFE insulated
            wires, cables, sleeves and tapes from Ghaziabad, India.
          </p>
        </div>

        <div className="mt-16 grid gap-14 md:mt-28 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="md:sticky md:top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={chapter.image}
                    src={chapter.image}
                    alt={chapter.caption}
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    className="img-cover absolute inset-0"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/10" />
                <div className="absolute inset-0 border border-bone/10" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
                  <span className="mono-label text-bone/60">{chapter.caption}</span>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-copper">{chapter.n}/04</span>
                </div>
              </div>

              <div className="mt-4 flex gap-1.5">
                {CHAPTERS.map((c, i) => (
                  <button
                    key={c.n}
                    onClick={() => {
                      const el = document.getElementById(`chapter-${i}`);
                      el?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    aria-label={`Chapter ${c.n}`}
                    className="h-[2px] flex-1 bg-bone/15"
                  >
                    <span
                      className={`block h-full origin-left bg-copper transition-transform duration-[900ms] ${
                        i === active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            {CHAPTERS.map((c, i) => (
              <div
                key={c.n}
                id={`chapter-${i}`}
                data-chapter
                className="border-b border-bone/10 py-10 first:pt-0 md:py-14"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-3xl font-light text-copper/70 md:text-4xl">{c.n}</span>
                  <h3 className="max-w-md font-display text-[clamp(1.5rem,2.9vw,2.3rem)] font-light leading-tight text-bone">
                    {c.title}
                  </h3>
                </div>
                <span data-story-line className="mt-6 block h-px w-full origin-left bg-bone/15" />
                <p className="mt-6 max-w-xl font-sans text-[15px] font-light leading-[1.85] text-bone/60">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
