import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/smoothScroll";
import { IMG } from "@/data/site";
import { KoruField } from "./Koru";
import { Magnetic, SplitText } from "@/lib/anim";

const SLIDES = [IMG.hall, IMG.copperRed, IMG.radar, IMG.cockpit];
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero({ ready }: { ready: boolean }) {
  const [i, setI] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % SLIDES.length), 7000);
    return () => window.clearInterval(t);
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-img-layer", {
        yPercent: 22,
        scale: 1.14,
        ease: "none",
        scrollTrigger: { trigger: stageRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(contentRef.current, {
        y: -90,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: stageRef.current, start: "40% top", end: "bottom top", scrub: 0.6 },
      });
    }, stageRef);

    const el = mouseRef.current;
    let xTo: gsap.QuickToFunc | null = null;
    let yTo: gsap.QuickToFunc | null = null;
    if (el) {
      xTo = gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" });
      yTo = gsap.quickTo(el, "y", { duration: 1.2, ease: "power3" });
    }
    const onMove = (e: MouseEvent) => {
      if (!xTo || !yTo) return;
      xTo((e.clientX / window.innerWidth - 0.5) * -16);
      yTo((e.clientY / window.innerHeight - 0.5) * -10);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section id="top" ref={stageRef} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* ---- background ---- */}
      <div className="absolute inset-0">
        <div className="hero-img-layer absolute inset-0 will-transform">
          <AnimatePresence mode="sync">
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 2.4, ease: EASE }}
              className="absolute inset-0"
            >
              <img src={SLIDES[i]} alt="" className="img-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(201,131,67,0.18),transparent_62%)]" />
        <div className="blueprint absolute inset-0 opacity-40" />
        <div className="grain absolute inset-0 opacity-[0.16] mix-blend-overlay" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 2.4, delay: 0.4 }}
        className="pointer-events-none absolute -top-4 left-1/2 w-[130vw] max-w-[1400px] -translate-x-1/2 text-bone/[0.07]"
      >
        <KoruField className="w-full" />
      </motion.div>

      {/* ---- content ---- */}
      <div ref={contentRef} className="relative z-10 h-full will-transform">
        <div
          ref={mouseRef}
          className="mx-auto flex h-full max-w-[1500px] flex-col justify-between px-5 pb-9 pt-28 md:px-10 md:pb-12 md:pt-40"
        >
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              className="flex items-center gap-4"
            >
              <span className="h-px w-10 bg-copper/80" />
              <span className="eyebrow text-copper/90">PTFE Electronics Pvt. Ltd. · India</span>
            </motion.div>

            <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,5.2rem)] font-light leading-[1.04] tracking-[-0.03em] text-bone">
              <SplitText text="High voltage." as="span" className="block" immediate delay={ready ? 0.5 : 9999} stagger={0.026} />
              <SplitText text="High temperature." as="span" className="block" immediate delay={ready ? 0.72 : 9999} stagger={0.026} />
              <span className="block font-display italic text-copper/90">
                <SplitText text="High frequency." as="span" className="block" immediate delay={ready ? 0.94 : 9999} stagger={0.026} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: EASE, delay: 1.05 }}
              className="mt-8 max-w-lg font-sans text-[15px] font-light leading-relaxed text-bone/65"
            >
              One of the leading manufacturers and exporters of specialty PTFE-insulated equipment
              wires, multicore cables and sleeves — built to MIL-W-16878, BS 3G 210 and JSS 51034.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: EASE, delay: 1.2 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.3}>
                <a
                  href="#range"
                  data-cursor="Explore"
                  className="group relative inline-flex items-center gap-4 overflow-hidden bg-bone px-8 py-4 text-ink"
                >
                  <span className="eyebrow relative z-10 transition-colors duration-500 group-hover:text-bone">
                    View the range
                  </span>
                  <span className="relative z-10 block h-px w-6 bg-ink transition-colors duration-500 group-hover:bg-bone" />
                  <span className="absolute inset-0 origin-left scale-x-0 bg-copper transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                </a>
              </Magnetic>

              <a href="#enquiry" className="link-sweep eyebrow text-bone/60 hover:text-bone">
                Request the catalogue
              </a>
            </motion.div>
          </div>

          {/* ---- bottom band ---- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 1.4, delay: 1.4 }}
            className="flex items-end justify-between gap-8"
          >
            <div className="flex items-center gap-5">
              <motion.span
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="text-bone/70"
              >
                <svg width="16" height="26" viewBox="0 0 16 26" fill="none">
                  <path d="M8 0v22M2 17l6 6 6-6" stroke="currentColor" strokeWidth="1" />
                </svg>
              </motion.span>
              <div>
                <h2 className="font-display text-xl font-light text-bone md:text-2xl">
                  Explore PTFE Electronics
                </h2>
                <span className="mt-1.5 block h-px w-16 bg-copper/70" />
              </div>
            </div>

            <div className="hidden items-center gap-7 md:flex">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className="group flex items-center gap-2"
                >
                  <span
                    className={`block h-px transition-all duration-700 ${
                      i === idx ? "w-14 bg-copper" : "w-6 bg-bone/25 group-hover:bg-bone/50"
                    }`}
                  />
                  <span className="font-mono text-[10px] tracking-[0.3em] text-bone/40">0{idx + 1}</span>
                </button>
              ))}
              <span className="font-mono text-[10px] tracking-[0.26em] text-bone/35">
                28.6692° N · 77.4538° E
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ---- spec readout rail ---- */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={ready ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1.4, ease: EASE, delay: 1.5 }}
        className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 border-l border-bone/15 bg-ink/35 backdrop-blur-sm xl:block"
      >
        <div className="divide-y divide-bone/10">
          {[
            ["CONDUCTOR", "Ag / Sn / Ni"],
            ["INSULATION", "PTFE · FEP · PFA"],
            ["TEMP", "−200 → +260 °C"],
            ["REFRACTORY", "1500 °C"],
          ].map(([k, v]) => (
            <div key={k} className="px-5 py-3.5">
              <p className="mono-label text-bone/40">{k}</p>
              <p className="mt-1.5 font-mono text-[11px] tracking-[0.08em] text-bone/85">{v}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
