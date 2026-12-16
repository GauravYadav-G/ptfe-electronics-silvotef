import { useRef } from "react";
import { gsap, SplitText, useIsoLayoutEffect } from "@/lib/anim";

const TEXT =
  "We introduce ourselves as one of the leading manufacturers and exporters of premium quality PTFE insulated wires and cables — and we hold ourselves to a single measure: total customer satisfaction.";

const ACCENT = new Set(["exporters", "PTFE", "total", "satisfaction."]);

const COMMITMENTS = [
  ["100% testing", "Every supply electrically tested before it leaves the works."],
  ["Quick delivery", "Cost-effective lead times, including small and awkward lots."],
  ["Up to 1500 °C", "Refractory assemblies engineered for extreme temperature zones."],
  ["Custom designing", "Complex customer requirements designed, tooled and built."],
];

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.1, yPercent: 12 },
        {
          opacity: 1,
          yPercent: 0,
          stagger: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-manifesto]",
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        },
      );

      gsap.fromTo(
        "[data-mano-stroke]",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: { trigger: "[data-manifesto]", start: "top 80%", end: "center 45%", scrub: 0.6 },
        },
      );

      gsap.fromTo(
        "[data-commit]",
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-commit-grid]", start: "top 88%", once: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const words = TEXT.split(" ");

  return (
    <section ref={root} className="relative bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-2">
            <span className="eyebrow text-copper/90">Our Commitment</span>
            <span className="mt-6 block h-px w-full origin-left bg-bone/20 md:hidden" />
          </div>
          <div className="md:col-span-10 lg:col-span-8">
            <p
              data-manifesto
              className="font-display text-[clamp(1.65rem,3.8vw,3.2rem)] font-light leading-[1.32] tracking-[-0.02em]"
            >
              {words.map((w, i) => (
                <span
                  key={`${w}-${i}`}
                  data-word
                  className={`inline-block will-transform ${
                    ACCENT.has(w) ? "italic text-copper/95" : "text-bone"
                  }`}
                >
                  {w}
                  {i < words.length - 1 && <span>&nbsp;</span>}
                </span>
              ))}
            </p>
            <span data-mano-stroke className="mt-12 block h-px w-full origin-left bg-bone/15" />

            <div data-commit-grid className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENTS.map(([title, body], i) => (
                <div key={title} data-commit className="will-transform">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-copper/70">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-[17px] font-normal text-bone">{title}</h3>
                  </div>
                  <p className="mt-3 font-sans text-[13px] font-light leading-relaxed text-bone/50">
                    {body}
                  </p>
                  <span className="mt-4 block h-px w-8 bg-copper/60" />
                </div>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
              <p className="max-w-md font-sans text-[13px] font-light leading-relaxed text-bone/45">
                <SplitText
                  text="Every reel carries its own batch test sheet. If it fails, it does not leave the works."
                  as="span"
                  stagger={0.006}
                />
              </p>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.3em] text-bone/35">SIGNED</span>
                <span className="font-display text-xl italic text-copper/85">PTFE Electronics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
