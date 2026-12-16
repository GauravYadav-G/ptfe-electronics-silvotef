import { useRef, useState } from "react";
import { gsap, SplitText, useIsoLayoutEffect } from "@/lib/anim";
import { IMG, SECTORS, STATS } from "@/data/site";
import { Magnetic } from "@/lib/anim";

export default function Applications() {
  const root = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-app-clip]",
        { clipPath: "inset(12% 12% 12% 12%)", scale: 1.1 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-app-clip]",
            start: "top 85%",
            end: "top 25%",
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        "[data-app-img]",
        { yPercent: -12, scale: 1.2 },
        {
          yPercent: 12,
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-app-clip]",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-stat]").forEach((el) => {
        const target = Number(el.dataset.stat);
        const obj = { v: 0 };
        el.textContent = String(target);
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onStart: () => {
            el.textContent = "0";
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
          onComplete: () => {
            el.textContent = String(target);
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-sector]").forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="applications" className="relative bg-ink">
      {/* ---- cinematic banner ---- */}
      <div data-app-clip className="relative h-[78vh] min-h-[500px] overflow-hidden">
        <img
          data-app-img
          src={IMG.cockpit}
          alt="Avionics instrumentation"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover will-transform"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/55" />
        <div className="grain absolute inset-0 opacity-[0.13] mix-blend-overlay" />

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-2xl text-center">
            <span className="eyebrow text-copper/90">Applications</span>
            <h2 className="mt-7 display-xl text-[clamp(2.2rem,6vw,5.2rem)] text-bone">
              <SplitText text="Where it ends up" as="span" className="block" />
              <SplitText text="once it works" as="span" className="block italic text-bone/85" />
            </h2>
            <p className="mx-auto mt-8 max-w-lg font-sans text-[14.5px] font-light leading-[1.9] text-bone/65">
              From defence electronics, radar, satellites and missiles to nuclear power systems,
              railway signalling, industrial heaters, furnaces, steel and cement plants — engineered
              for critical, high-temperature and limited-space environments.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.3}>
                <a
                  href="#enquiry"
                  data-cursor="Enquire"
                  className="group relative overflow-hidden border border-bone/40 px-8 py-4"
                >
                  <span className="eyebrow relative z-10 text-bone mix-blend-difference">
                    Discuss your application
                  </span>
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* ---- stats ---- */}
      <div className="border-y border-bone/10 bg-ink-soft">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 px-5 md:grid-cols-4 md:divide-x md:divide-bone/10 md:px-10">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 py-10 odd:border-r odd:border-bone/10 md:px-8 md:py-14 md:odd:border-r-0 ${
                i > 1 ? "border-t border-bone/10 md:border-t-0" : ""
              }`}
            >
              <p className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-none text-bone">
                <span data-stat={s.value}>{s.value}</span>
                <span className="text-copper/85">{s.suffix}</span>
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/40">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---- sector list ---- */}
      <div className="mx-auto max-w-[1500px] px-5 py-12 md:px-10 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow text-copper/90">Sectors Supplied</span>
            <h3 className="mt-3 display-xl text-[clamp(1.6rem,3vw,2.4rem)] text-bone">
              Enquire by sector
            </h3>
          </div>
          <a href="#enquiry" className="link-sweep eyebrow text-bone/55 hover:text-bone">
            All enquiries
          </a>
        </div>

        <ul className="mt-8 grid border-t border-bone/12 md:grid-cols-2 md:gap-x-10">
          {SECTORS.map(([sector, detail, tag], i) => (
            <li
              key={sector}
              data-sector
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <a
                href="#enquiry"
                className="group relative flex items-center justify-between gap-4 overflow-hidden border-b border-bone/12 py-3.5 md:py-4"
              >
                <span
                  className={`absolute inset-0 origin-left bg-bone/[0.045] transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    hover === i ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span className="relative z-10 flex min-w-0 items-baseline gap-3.5 md:gap-5">
                  <span className="w-7 shrink-0 font-mono text-[10px] tracking-[0.24em] text-copper/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block truncate font-display text-[clamp(1.02rem,1.45vw,1.25rem)] font-light leading-snug transition-all duration-700 ${
                        hover === i ? "translate-x-1.5 text-bone" : "text-bone/85"
                      }`}
                    >
                      {sector}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[9.5px] tracking-[0.12em] text-bone/40">
                      {detail}
                    </span>
                  </span>
                </span>
                <span className="relative z-10 flex shrink-0 items-center gap-2 border border-bone/20 px-2.5 py-1.5 transition-colors duration-500 group-hover:border-copper/80">
                  <span className="eyebrow text-[9px] text-bone/70">{tag}</span>
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="text-copper">
                    <path d="M1 11L11 1M11 1H4M11 1v7" stroke="currentColor" strokeWidth="1.1" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {hover !== null && (
        <div className="pointer-events-none fixed right-8 top-1/2 z-30 hidden aspect-[4/3] w-[22vw] max-w-[340px] -translate-y-1/2 overflow-hidden border border-bone/15 lg:block">
          <img src={SECTORS[hover][3]} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <span className="mono-label absolute bottom-4 left-4 text-bone/80">
            {String(hover + 1).padStart(2, "0")} · {SECTORS[hover][0]}
          </span>
        </div>
      )}
    </section>
  );
}
