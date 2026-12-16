import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/smoothScroll";
import { IMG, NAV } from "@/data/site";
import logoImg from "@/assets/logo.png";
import { KoruField } from "./Koru";
import { Magnetic } from "@/lib/anim";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Nav({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const yTo = gsap.quickTo(barRef.current, "y", { duration: 0.7, ease: "power3" });
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (!open) yTo(y > last && y > 220 ? -120 : 0);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header ref={barRef} className="fixed inset-x-0 top-0 z-[100] will-transform">
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
        >
          <div
            className={`transition-all duration-700 ${
              scrolled ? "border-b border-bone/10 bg-ink/75 backdrop-blur-xl" : "bg-transparent"
            }`}
          >
            <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10 md:py-5">
              <a
                href="#top"
                onClick={() => setOpen(false)}
                data-cursor="Top"
                className="group flex items-center gap-3.5"
              >
                <div className="overflow-hidden rounded-sm bg-white/95 px-2.5 py-1 shadow-sm ring-1 ring-bone/20 transition-transform duration-500 group-hover:scale-[1.02]">
                  <img
                    src={logoImg}
                    alt="PTFE Electronics Pvt. Ltd."
                    className="h-8 w-auto object-contain md:h-9"
                  />
                </div>
                <span className="hidden flex-col leading-none sm:flex">
                  <span
                    className="font-mono text-[8px] font-light text-copper/90"
                    style={{ letterSpacing: "0.45em" }}
                  >
                    PTFE ELECTRONICS
                  </span>
                  <span className="mt-1 font-mono text-[8px] tracking-[0.22em] text-bone/45">
                    EST. INDIA
                  </span>
                </span>
              </a>

              <nav className="hidden items-center gap-8 xl:flex">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="link-sweep eyebrow text-bone/65 transition-colors duration-500 hover:text-bone"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <Magnetic strength={0.25} className="hidden md:block">
                  <a
                    href="#enquiry"
                    className="group relative overflow-hidden border border-bone/25 px-6 py-3"
                  >
                    <span className="eyebrow relative z-10 text-bone mix-blend-difference transition-colors duration-500">
                      Request quotation
                    </span>
                    <span className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                  </a>
                </Magnetic>

                <button
                  onClick={() => setOpen((v) => !v)}
                  data-cursor={open ? "Close" : "Menu"}
                  className="group relative z-[110] flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-bone/20 transition-colors duration-500 hover:border-copper/70"
                  aria-label="Toggle menu"
                >
                  <motion.span
                    animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="block h-px w-5 bg-bone"
                  />
                  <motion.span
                    animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="block h-px w-5 bg-bone"
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && <MenuOverlay hover={hover} setHover={setHover} close={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MenuOverlay({
  hover,
  setHover,
  close,
}: {
  hover: number | null;
  setHover: (i: number | null) => void;
  close: () => void;
}) {
  const previews = [
    IMG.copperRed,
    IMG.hall,
    IMG.automation,
    IMG.copperBlue,
    IMG.cockpit,
    IMG.conveyor,
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[105]"
      initial="hidden"
      animate="show"
      exit="hidden"
      variants={{ hidden: {}, show: {} }}
    >
      <motion.div
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 0.5 }}
        onClick={close}
        className="absolute inset-0 bg-ink/88 backdrop-blur-md"
      />

      <div className="absolute inset-0 overflow-hidden text-bone/[0.055]">
        <KoruField className="absolute left-1/2 top-1/2 w-[120vw] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative flex h-full flex-col justify-center">
        <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
          <span className="eyebrow text-copper/80">Index</span>
          <ul className="mt-6 border-t border-bone/10">
            {NAV.map((item, i) => (
              <motion.li
                key={item.href}
                variants={{ hidden: { y: 26, opacity: 0 }, show: { y: 0, opacity: 1 } }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.08 + i * 0.06 }}
                className="group border-b border-bone/10"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <a
                  href={item.href}
                  onClick={close}
                  className="flex items-baseline justify-between gap-6 py-4 md:py-5"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-bone/30">
                      0{i + 1}
                    </span>
                    <span
                      className={`display-xl text-[clamp(1.8rem,5vw,4rem)] transition-all duration-700 ${
                        hover === null || hover === i ? "text-bone" : "text-bone/25"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="hidden font-mono text-[10px] tracking-[0.3em] text-bone/30 transition-all duration-500 group-hover:translate-x-1 group-hover:text-copper md:block">
                    OPEN
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-between gap-6"
          >
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {["Catalogue PDF", "ISO certificate", "Export enquiry", "LinkedIn"].map((l) => (
                <a key={l} href="#enquiry" onClick={close} className="link-sweep eyebrow text-bone/50 hover:text-bone">
                  {l}
                </a>
              ))}
            </div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-bone/40">
              28.6692° N · 77.4538° E · GHAZIABAD
            </p>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {hover !== null && (
          <motion.div
            key={hover}
            initial={{ opacity: 0, scale: 0.86, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="pointer-events-none absolute right-[6vw] top-[18vh] hidden aspect-[3/4] w-[19vw] overflow-hidden lg:block"
          >
            <img src={previews[hover]} alt="" className="img-cover" />
            <div className="absolute inset-0 border border-bone/15" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
