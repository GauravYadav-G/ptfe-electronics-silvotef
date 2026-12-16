import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VOICES } from "@/data/site";
import { Koru } from "./Koru";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Voices() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const t = window.setInterval(() => {
      setDir(1);
      setI((v) => (v + 1) % VOICES.length);
    }, 8500);
    return () => window.clearInterval(t);
  }, []);

  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + VOICES.length) % VOICES.length);
  };

  const t = VOICES[i];

  return (
    <section className="relative overflow-hidden bg-ink-soft py-24 md:py-36">
      <div className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 text-bone/[0.05]">
        <Koru className="size-[46vw] max-w-[520px]" dir={-1} />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="eyebrow text-copper/90">Feedback</span>
            <p className="mt-6 font-sans text-[12.5px] font-light leading-relaxed text-bone/45">
              What the people who put our cable into their systems have said.
            </p>
            <div className="mt-10 flex items-center gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous"
                data-cursor="Prev"
                className="flex size-11 items-center justify-center border border-bone/20 transition-colors duration-500 hover:border-copper hover:text-copper"
              >
                <svg width="14" height="10" viewBox="0 0 16 10" fill="none">
                  <path d="M16 5H2M6 1L2 5l4 4" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next"
                data-cursor="Next"
                className="flex size-11 items-center justify-center border border-bone/20 transition-colors duration-500 hover:border-copper hover:text-copper"
              >
                <svg width="14" height="10" viewBox="0 0 16 10" fill="none">
                  <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
            </div>
            <div className="mt-8 flex gap-1.5">
              {VOICES.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-[2px] transition-all duration-700 ${
                    idx === i ? "w-10 bg-copper" : "w-4 bg-bone/20"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-8 lg:col-start-5">
            <span className="absolute -top-10 left-0 font-display text-[9rem] leading-none text-bone/10">
              “
            </span>
            <div className="relative min-h-[250px] md:min-h-[280px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.blockquote
                  key={i}
                  custom={dir}
                  initial={{ opacity: 0, y: dir * 34, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: dir * -34, filter: "blur(8px)" }}
                  transition={{ duration: 0.9, ease: EASE }}
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={0.12}
                  onDragEnd={(_, info) => {
                    if (info.offset.y < -60) go(1);
                    if (info.offset.y > 60) go(-1);
                  }}
                >
                  <p className="font-display text-[clamp(1.6rem,3.4vw,2.9rem)] font-light leading-[1.3] text-bone">
                    {t.quote}
                  </p>
                  <footer className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="eyebrow text-copper/90">{t.author}</span>
                    <span className="h-3 w-px bg-bone/25" />
                    <span className="font-sans text-[12px] font-light tracking-[0.1em] text-bone/45">
                      {t.role}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
