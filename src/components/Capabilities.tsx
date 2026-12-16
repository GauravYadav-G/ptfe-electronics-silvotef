import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, SplitText, useIsoLayoutEffect } from "@/lib/anim";
import { APPROVALS, IMG, PROCESS } from "@/data/site";
import { Magnetic } from "@/lib/anim";

const EASE = [0.16, 1, 0.3, 1] as const;
const STAGES = PROCESS.map((p) => p.stage);

export default function Capabilities() {
  const [tab, setTab] = useState(0);
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cap-img",
        { yPercent: -10, scale: 1.16 },
        {
          yPercent: 10,
          scale: 1.04,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ============ CAPABILITIES ============ */}
      <section ref={root} id="capabilities" className="relative bg-ink py-24 md:py-36">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft lg:aspect-[3/4]">
                <img
                  src={IMG.automation}
                  alt="Cable manufacturing equipment"
                  loading="lazy"
                  className="cap-img absolute inset-0 h-full w-full object-cover will-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
                <div className="absolute inset-0 border border-bone/10" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="mono-label text-bone/55">Ghaziabad works</span>
                    <p className="mt-2 font-display text-2xl font-light text-bone">
                      Drawing, extrusion &amp; lay-up
                    </p>
                  </div>
                  <span className="mono-label text-copper">In-house</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-5">
                {[
                  ["Conductor", "AWG 26 – 4/0, plated"],
                  ["Insulation", "PTFE · FEP · PFA"],
                  ["Screening", "Braid · foil · overbraid"],
                  ["Testing", "HIPOT · IR · spark"],
                ].map(([a, b]) => (
                  <div key={a} className="border-t border-bone/15 pt-4">
                    <p className="font-sans text-[13px] font-light text-bone/85">{a}</p>
                    <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-bone/40">{b}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-copper/80" />
                <span className="eyebrow text-copper/90">Capabilities</span>
              </div>
              <h2 className="mt-7 display-xl text-[clamp(2.1rem,4.4vw,3.9rem)] text-bone">
                <SplitText text="Everything happens" as="span" className="block" />
                <SplitText text="under one roof" as="span" className="block italic text-bone/65" />
              </h2>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-bone/15">
                {STAGES.map((s, i) => (
                  <button key={s} onClick={() => setTab(i)} className="relative pb-4">
                    <span
                      className={`eyebrow transition-colors duration-500 ${
                        tab === i ? "text-bone" : "text-bone/40 hover:text-bone/70"
                      }`}
                    >
                      {s}
                    </span>
                    {tab === i && (
                      <motion.span
                        layoutId="cap-tab"
                        transition={{ duration: 0.6, ease: EASE }}
                        className="absolute -bottom-px left-0 h-[2px] w-full bg-copper"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="relative min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={tab}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="mt-8 space-y-7"
                  >
                    {PROCESS[tab].items.map(([name, sub], i) => (
                      <motion.li
                        key={name}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.08 }}
                        className="group"
                      >
                        <div className="flex items-baseline justify-between gap-6">
                          <h4 className="font-sans text-[15px] font-light text-bone">{name}</h4>
                          <span className="h-px flex-1 translate-y-[-4px] bg-bone/15" />
                        </div>
                        <p className="mt-2 font-mono text-[10.5px] tracking-[0.14em] text-bone/40">
                          {sub}
                        </p>
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Magnetic strength={0.28}>
                  <a
                    href="#enquiry"
                    data-cursor="Send"
                    className="group relative overflow-hidden bg-bone px-8 py-4 text-ink"
                  >
                    <span className="eyebrow relative z-10 transition-colors duration-500 group-hover:text-bone">
                      Send a specification
                    </span>
                    <span className="absolute inset-0 origin-left scale-x-0 bg-copper transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                  </a>
                </Magnetic>
                <a href="#quality" className="link-sweep eyebrow text-bone/60 hover:text-bone">
                  How we test
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ QUALITY & APPROVALS ============ */}
      <section id="quality" className="relative overflow-hidden bg-ink-soft py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <img src={IMG.steelBraid} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative mx-auto grid max-w-[1500px] gap-10 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <span className="eyebrow text-copper/90">Testing &amp; Approvals</span>
            <h2 className="mt-6 display-xl text-[clamp(1.9rem,4.2vw,3.5rem)] text-bone">
              Tested on every reel,
              <br />
              <span className="italic text-bone/65">documented every batch.</span>
            </h2>
            <p className="mt-7 max-w-md font-sans text-[14px] font-light leading-[1.9] text-bone/55">
              One hundred percent of supplies are electrically tested — HIPOT, insulation resistance,
              spark and continuity — against MIL-W-16878, BS 3G 210 and JSS 51034. First-article
              inspection and full batch traceability on request.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {APPROVALS.map(([t, s]) => (
                <div
                  key={t}
                  data-cursor="View"
                  className="group border-t border-bone/15 pt-5 transition-colors duration-500 hover:border-copper/70"
                >
                  <p className="font-display text-[15px] font-normal text-bone">{t}</p>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-bone/40">{s}</p>
                  <span className="mt-4 block h-px w-8 bg-copper/60 transition-all duration-700 group-hover:w-16" />
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-12 flex items-end gap-4 border-t border-bone/15 pt-8"
            >
              <div className="flex-1">
                <label className="eyebrow text-bone/45">Catalogue by email</label>
                <input type="email" placeholder="your@company.com" className="field mt-2" />
              </div>
              <button
                type="submit"
                data-cursor="Send"
                className="shrink-0 border border-bone/25 px-6 py-3 transition-colors duration-500 hover:border-copper hover:text-copper"
              >
                <span className="eyebrow">Request</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
