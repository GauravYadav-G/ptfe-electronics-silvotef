import { useRef } from "react";
import { gsap, useIsoLayoutEffect } from "@/lib/anim";

type Props = {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  outline?: boolean;
};

export default function Marquee({ items, speed = 40, reverse = false, className, outline }: Props) {
  const track = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const w = el.scrollWidth / 2;
      const tw = gsap.to(el, {
        x: reverse ? w : -w,
        duration: speed,
        ease: "none",
        repeat: -1,
      });
      const pause = () => gsap.to(tw, { timeScale: 0.15, duration: 0.6 });
      const play = () => gsap.to(tw, { timeScale: 1, duration: 0.6 });
      el.parentElement?.addEventListener("mouseenter", pause);
      el.parentElement?.addEventListener("mouseleave", play);
      return () => {
        el.parentElement?.removeEventListener("mouseenter", pause);
        el.parentElement?.removeEventListener("mouseleave", play);
      };
    }, el);
    return () => ctx.revert();
  }, [speed, reverse]);

  const row = [...items, ...items];

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <div ref={track} className="marquee-track will-transform">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`whitespace-nowrap font-display text-[clamp(2.6rem,7vw,6.4rem)] font-light leading-none ${
                outline
                  ? "text-transparent [-webkit-text-stroke:1px_rgba(239,233,224,0.28)]"
                  : "text-bone/85"
              }`}
            >
              {item}
            </span>
            <span className="mx-8 mb-2 inline-block size-1.5 rotate-45 bg-gold/70 md:mx-14" />
          </span>
        ))}
      </div>
    </div>
  );
}
