import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/smoothScroll";
import logoImg from "@/assets/logo.png";
import { KoruField } from "./Koru";

const LINES = [
  "Ghaziabad · Uttar Pradesh",
  "Drawing the conductor",
  "Extruding the PTFE wall",
  "Screening and braiding",
  "HIPOT testing every reel",
];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const barRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const counter = { v: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        setFinished(true);
        window.setTimeout(onDone, 60);
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 2.9,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(counter.v);
        if (numRef.current) numRef.current.textContent = String(v).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
        setLine(Math.min(LINES.length - 1, Math.floor((v / 100) * LINES.length)));
      },
    })
      .to(wordRef.current, { opacity: 0, y: -14, duration: 0.6, ease: "power2.inOut" }, "-=0.25")
      .to(".pre-panel", { yPercent: -100, duration: 1.25, ease: "expo.inOut", stagger: 0.08 })
      .to(".pre-panel-bottom", { yPercent: 100, duration: 1.25, ease: "expo.inOut" }, "<")
      .add(() => ScrollTrigger.refresh(), "-=0.6");

    return () => {
      tl.kill();
    };
  }, [onDone]);

  if (finished) return null;

  return (
    <div className="fixed inset-0 z-[200]" aria-hidden>
      <div className="pre-panel absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-ink">
        <div className="absolute inset-x-0 bottom-0 h-px bg-bone/10" />
        <KoruField className="absolute -top-6 left-1/2 w-[150vw] max-w-[1500px] -translate-x-1/2 text-bone/[0.07]" />
      </div>
      <div className="pre-panel-bottom absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-ink">
        <div className="absolute inset-x-0 top-0 h-px bg-bone/10" />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div ref={wordRef} className="flex flex-col items-center">
          <span className="mono-label text-bone/45">Leading manufacturer &amp; exporter · India</span>
          <div className="mt-6 rounded-sm bg-white/95 px-4 py-2 shadow-lg ring-1 ring-bone/20">
            <img
              src={logoImg}
              alt="PTFE Electronics Pvt. Ltd."
              className="h-11 w-auto object-contain md:h-12"
            />
          </div>
          <span
            className="mt-5 font-mono text-[10px] font-light text-copper/85"
            style={{ letterSpacing: "0.6em" }}
          >
            PTFE ELECTRONICS
          </span>

          <div className="mt-10 h-px w-[min(46vw,320px)] bg-bone/15">
            <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-copper" />
          </div>

          <div className="mt-6 flex h-4 items-center gap-3 overflow-hidden">
            <span ref={numRef} className="font-mono text-[10px] tracking-[0.3em] text-bone/50">
              000
            </span>
            <span className="h-3 w-px bg-bone/15" />
            <span key={line} className="font-mono text-[10px] uppercase tracking-[0.26em] text-bone/50">
              {LINES[line]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
