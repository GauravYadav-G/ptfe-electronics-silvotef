import { motion } from "framer-motion";
import { GALLERY, NOTES } from "@/data/site";
import { SplitText } from "@/lib/anim";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Gallery() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-copper/90">The Works</span>
            <h2 className="mt-6 display-xl text-[clamp(2.1rem,4.8vw,4.3rem)] text-bone">
              <SplitText text="Inside the" as="span" className="block" />
              <SplitText text="factory floor" as="span" className="block italic text-bone/65" />
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[13.5px] font-light leading-relaxed text-bone/50">
            Drawing, plating, extrusion, lay-up, braiding and test — photographed between batches.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-12 md:auto-rows-[260px]">
          {GALLERY.map((g, i) => (
            <motion.figure
              key={g.caption}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, ease: EASE, delay: (i % 3) * 0.08 }}
              className={`group relative col-span-2 overflow-hidden bg-ink-soft ${g.span}`}
              data-cursor="Zoom"
            >
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                className="img-cover absolute inset-0 h-full w-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
              <figcaption className="absolute bottom-4 left-4 flex items-center gap-3">
                <span className="block h-px w-6 bg-copper/85" />
                <span className="mono-label text-bone/75">{g.caption}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* ---- technical notes ---- */}
      <div className="mx-auto mt-28 max-w-[1500px] px-5 md:px-10">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-copper/80" />
          <span className="eyebrow text-copper/90">Technical Notes</span>
        </div>
        <div className="mt-10 grid gap-px bg-bone/10 md:grid-cols-4">
          {NOTES.map((j, i) => (
            <motion.a
              key={j.title}
              href="#enquiry"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
              className="group relative overflow-hidden bg-ink p-7 md:p-8"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-bone/[0.04] transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-copper/85">{j.tag}</span>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-bone/35">{j.date}</span>
                </div>
                <h3 className="mt-6 font-display text-[1.55rem] font-light leading-[1.2] text-bone">
                  {j.title}
                </h3>
                <div className="mt-10 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-bone/35">
                    {j.read} read
                  </span>
                  <span className="block h-px w-8 bg-bone/30 transition-all duration-700 group-hover:w-16 group-hover:bg-copper" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
