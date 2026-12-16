import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useIsoLayoutEffect } from "@/lib/anim";
import { RANGE } from "@/data/site";
import { Koru } from "./Koru";

export default function Range() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const el = track.current!;
      const getDistance = () => Math.max(0, el.scrollWidth - window.innerWidth);

      const tween = gsap.to(el, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 0.6}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-range-img]").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6, scale: 1.15 },
          {
            xPercent: 6,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section ref={root} id="range" className="relative overflow-hidden bg-ink-soft">
      <div className="flex h-[100svh] min-h-[620px] flex-col justify-center">
        <div ref={track} className="flex w-max items-stretch will-transform">
          {/* intro panel */}
          <div className="relative flex w-[86vw] shrink-0 flex-col justify-center px-5 md:w-[48vw] md:px-12">
            <div className="pointer-events-none absolute left-6 top-8 text-bone/10">
              <Koru className="size-24" dir={-1} />
            </div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-copper/80" />
              <span className="eyebrow text-copper/90">Product Range</span>
            </div>
            <h2 className="mt-8 display-xl text-[clamp(2.4rem,5.6vw,5rem)] text-bone">
              <SplitText text="Eight families," as="span" className="block" />
              <SplitText text="one insulation." as="span" className="block italic text-copper/90" />
            </h2>
            <p className="mt-8 max-w-sm font-sans text-[14px] font-light leading-[1.9] text-bone/55">
              Scroll sideways through the catalogue. Everything here is PTFE insulated, drawn and
              extruded in-house, then tested on every single reel.
            </p>
            <div className="mt-10 flex items-center gap-4 text-bone/35">
              <svg width="42" height="12" viewBox="0 0 42 12" fill="none">
                <path d="M0 6h38M34 1l6 5-6 5" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span className="eyebrow">Scroll through the range</span>
            </div>
          </div>

          {RANGE.map((p, i) => (
            <article
              key={p.name}
              className="group relative flex w-[88vw] shrink-0 items-center px-5 md:w-[46vw] md:px-9"
            >
              <div className="grid w-full grid-cols-1 items-end gap-6 md:grid-cols-2">
                <div className="relative aspect-[3/4] overflow-hidden bg-ink md:aspect-[4/5]">
                  <img
                    data-range-img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover will-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                  <span className="absolute left-4 top-4 font-mono text-5xl font-light text-bone/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mono-label absolute bottom-4 left-4 text-copper/90">{p.code}</span>
                </div>

                <div className="md:pl-2">
                  <span className="mono-label text-bone/45">{p.family}</span>
                  <h3 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.7rem)] font-light leading-[1.05] text-bone">
                    {p.name}
                  </h3>
                  <p className="mt-5 max-w-xs font-sans text-[13.5px] font-light leading-[1.85] text-bone/55">
                    {p.blurb}
                  </p>

                  <dl className="mt-7 border-t border-bone/12">
                    {p.specs.map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-4 border-b border-bone/10 py-2.5">
                        <dt className="mono-label text-bone/40">{k}</dt>
                        <dd className="font-mono text-[11px] tracking-[0.04em] text-bone/85">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href="#enquiry"
                    data-cursor="Enquire"
                    className="link-sweep mt-7 inline-block eyebrow text-bone/70 hover:text-bone"
                  >
                    Enquire about this family
                  </a>
                </div>
              </div>

              <span className="pointer-events-none absolute right-0 top-1/2 hidden h-24 w-px -translate-y-1/2 bg-bone/10 md:block" />
            </article>
          ))}

          {/* outro panel */}
          <div className="flex w-[82vw] shrink-0 flex-col justify-center px-10 md:w-[38vw]">
            <span className="mono-label text-bone/45">The full catalogue</span>
            <h3 className="mt-5 display-xl text-[clamp(1.9rem,3.8vw,3.4rem)] text-bone">
              Part numbers, wall<br />
              thicknesses, colours.
            </h3>
            <a
              href="#enquiry"
              data-cursor="Open"
              className="group mt-10 inline-flex w-fit items-center gap-4 border border-bone/25 px-7 py-4 transition-colors duration-500 hover:border-copper/80"
            >
              <span className="eyebrow text-bone/80">Request the catalogue</span>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="text-copper">
                <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-8 mx-auto flex max-w-[1500px] items-center gap-6 px-5 md:px-10">
        <span className="eyebrow text-bone/40">Eight families</span>
        <div className="h-px flex-1 bg-bone/15">
          <div ref={bar} className="h-full w-full origin-left scale-x-0 bg-copper" />
        </div>
        <span className="eyebrow text-bone/40">Scroll →</span>
      </div>
    </section>
  );
}
