import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, SplitText, useIsoLayoutEffect } from "@/lib/anim";
import { IMG, RANGE } from "@/data/site";
import { Magnetic } from "@/lib/anim";

const EASE = [0.16, 1, 0.3, 1] as const;

const DETAILS = [
  ["Contact", "Mr. M. K. Agarwal"],
  ["Registered Office", "M-179, Maharana Pratap Nagar, Shastri Nagar, Ghaziabad 201002, U.P., India"],
  ["Works", "F 3, Sector 17, Kavi Nagar Ind. Area, Ghaziabad 201002, U.P., India"],
  ["Mobile", "+91-98913 46111 · +91-98913 44111"],
  ["Telephone", "+91-120-6484111"],
  ["Email", "info@ptfeelectronics.com · ptfeelectronics@gmail.com"],
  ["Website", "www.ptfeelectronics.com"],
];

export default function Enquiry() {
  const [qty, setQty] = useState(100);
  const [sent, setSent] = useState(false);
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".enq-img",
        { yPercent: -8, scale: 1.14 },
        {
          yPercent: 8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="enquiry" className="relative overflow-hidden bg-ink py-24 md:py-36">
      <div className="pointer-events-none absolute right-0 top-0 h-[60vh] w-[60vw] opacity-[0.07]">
        <img src={IMG.copperBright} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="relative mx-auto grid max-w-[1500px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow text-copper/90">Enquiry</span>
          <h2 className="mt-7 display-xl text-[clamp(2.2rem,4.8vw,4.3rem)] text-bone">
            <SplitText text="Send us the" as="span" className="block" />
            <SplitText text="specification" as="span" className="block italic text-bone/65" />
          </h2>
          <p className="mt-8 max-w-md font-sans text-[14.5px] font-light leading-[1.9] text-bone/55">
            A drawing, a part number, or just the environment it has to survive. We will come back
            with a construction, a price and a lead time — and small lots are genuinely welcome.
          </p>

          <dl className="mt-12">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="flex items-baseline gap-6 border-t border-bone/12 py-5">
                <dt className="w-32 shrink-0 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/40">
                  {k}
                </dt>
                <dd className="font-sans text-[14px] font-light text-bone/80">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="relative mt-12 aspect-[16/10] overflow-hidden border border-bone/10">
            <img
              src={IMG.hall}
              alt="The extrusion hall"
              loading="lazy"
              className="enq-img absolute inset-0 h-full w-full object-cover will-transform"
            />
            <div className="absolute inset-0 bg-ink/25" />
            <span className="mono-label absolute bottom-4 left-4 text-bone/70">
              28.6692° N · 77.4538° E
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative border border-bone/12 bg-ink-soft/70 p-7 backdrop-blur-sm md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="flex min-h-[440px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0.6, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease: EASE }}
                    className="mb-8 block size-14 rounded-full border border-copper/70"
                  />
                  <h3 className="font-display text-3xl font-light text-bone">
                    Your enquiry is with the works.
                  </h3>
                  <p className="mt-4 max-w-sm font-sans text-[13.5px] font-light leading-relaxed text-bone/55">
                    We will reply with a proposed construction, unit price and lead time. Anything
                    urgent, call the works directly and quote the reference.
                  </p>
                  <button onClick={() => setSent(false)} className="link-sweep mt-10 eyebrow text-copper/90">
                    Submit another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <div className="grid gap-8 md:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-bone/45">Company</span>
                      <input required placeholder="Company name" className="field mt-1" />
                    </label>
                    <label className="block">
                      <span className="eyebrow text-bone/45">Email</span>
                      <input required type="email" placeholder="your@company.com" className="field mt-1" />
                    </label>
                  </div>

                  <div className="grid gap-8 md:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-bone/45">Product family</span>
                      <select className="field mt-1 text-bone/80" defaultValue={RANGE[0].name}>
                        {RANGE.map((p) => (
                          <option key={p.name} value={p.name} className="bg-ink">
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="eyebrow text-bone/45">Standard</span>
                      <select className="field mt-1 text-bone/80" defaultValue="MIL-W-16878">
                        {["MIL-W-16878", "BS 3G 210", "JSS 51034", "Customer drawing", "Other"].map(
                          (s) => (
                            <option key={s} value={s} className="bg-ink">
                              {s}
                            </option>
                          ),
                        )}
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-8 md:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-bone/45">Conductor size</span>
                      <input placeholder="e.g. AWG 20, 19-strand" className="field mt-1" />
                    </label>
                    <label className="block">
                      <span className="eyebrow text-bone/45">Voltage rating</span>
                      <input placeholder="e.g. 600 V" className="field mt-1" />
                    </label>
                  </div>

                  <div>
                    <span className="eyebrow text-bone/45">Quantity required</span>
                    <div className="mt-3 flex items-center gap-6">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(10, q - 50))}
                        className="flex size-10 items-center justify-center border border-bone/20 transition-colors duration-500 hover:border-copper hover:text-copper"
                        aria-label="Less quantity"
                      >
                        <span className="text-lg font-light leading-none">–</span>
                      </button>
                      <span className="min-w-16 text-center font-display text-4xl font-light text-bone">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(100000, q + 500))}
                        className="flex size-10 items-center justify-center border border-bone/20 transition-colors duration-500 hover:border-copper hover:text-copper"
                        aria-label="More quantity"
                      >
                        <span className="text-lg font-light leading-none">+</span>
                      </button>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-bone/40">
                        {qty < 500 ? "SMALL LOT" : "PRODUCTION RUN"} · METRES
                      </span>
                    </div>
                  </div>

                  <label className="block">
                    <span className="eyebrow text-bone/45">Application &amp; notes</span>
                    <textarea
                      rows={3}
                      placeholder="Temperature zone, screening, colour code, connector prep…"
                      className="field mt-1 resize-none"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
                    <p className="max-w-[240px] font-mono text-[10px] leading-relaxed tracking-[0.1em] text-bone/35">
                      WE REPLY WITH CONSTRUCTION, PRICE AND LEAD TIME. FIRST-ARTICLE INSPECTION ON
                      REQUEST.
                    </p>
                    <Magnetic strength={0.25}>
                      <button
                        type="submit"
                        data-cursor="Send"
                        className="group relative overflow-hidden bg-bone px-9 py-4 text-ink"
                      >
                        <span className="eyebrow relative z-10 transition-colors duration-500 group-hover:text-bone">
                          Submit enquiry
                        </span>
                        <span className="absolute inset-0 origin-left scale-x-0 bg-copper transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                      </button>
                    </Magnetic>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
