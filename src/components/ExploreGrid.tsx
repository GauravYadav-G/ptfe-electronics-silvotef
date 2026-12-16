import { useRef } from "react";
import { gsap, ScrollTrigger, useIsoLayoutEffect } from "@/lib/anim";
import { EXPLORE } from "@/data/site";

void ScrollTrigger;

export default function ExploreGrid() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 70, rotate: i % 2 ? 1.6 : -1.6 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 1.5,
            ease: "expo.out",
            delay: (i % 2) * 0.12,
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          },
        );

        const img = card.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.05,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.9 },
            },
          );
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="explore" className="relative z-10 bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {EXPLORE.map((c, idx) => (
            <article
              key={c.id}
              data-card
              data-cursor="View"
              className={`group will-transform ${idx % 2 === 1 ? "lg:mt-10" : "lg:mt-0"}`}
            >
              <a href={`#${c.id}`} className="block">
                <div className={`relative overflow-hidden bg-ink-soft ${c.ratio}`}>
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="absolute inset-0 h-[118%] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                  <div className="absolute inset-0 border border-bone/10 transition-colors duration-700 group-hover:border-copper/50" />

                  <span className="eyebrow absolute left-3.5 top-3.5 bg-ink/75 px-2.5 py-1 text-bone/90 backdrop-blur-sm">
                    {c.kicker}
                  </span>

                  <span className="absolute bottom-4 right-4 flex size-9 translate-y-3 items-center justify-center rounded-full border border-bone/40 bg-ink/40 text-bone opacity-0 backdrop-blur-sm transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 11L11 1M11 1H4M11 1v7" stroke="currentColor" strokeWidth="1.1" />
                    </svg>
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[15px] font-normal tracking-wide text-bone">{c.title}</h3>
                </div>
                <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-bone/45 transition-colors duration-500 group-hover:text-copper/90">
                  {c.copy}
                </p>
                <span className="mt-3 block h-px w-10 bg-bone/25 transition-all duration-700 group-hover:w-24 group-hover:bg-copper/80" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
