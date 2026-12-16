import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { gsap as _gsap, ScrollTrigger as _ScrollTrigger } from "./smoothScroll";
import { cn } from "@/utils/cn";

export const gsap = _gsap;
export const ScrollTrigger = _ScrollTrigger;
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ------------------------------------------------------------------ *
 * SplitText — char/word level mask reveal driven by GSAP
 * ------------------------------------------------------------------ */
type SplitProps = {
  text: string;
  as?: ElementType;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  rotate?: number;
  immediate?: boolean;
  staggerFrom?: "start" | "end" | "center";
};

export function SplitText({
  text,
  as: Tag = "span",
  className,
  charClassName,
  delay = 0,
  stagger = 0.018,
  duration = 1.1,
  start = "top 88%",
  rotate = 0,
  immediate = false,
  staggerFrom = "start",
}: SplitProps) {
  const ref = useRef<HTMLElement>(null);

  const words = useMemo(() => text.split(" "), [text]);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = el.querySelectorAll<HTMLElement>("[data-char]");

    const ctx = gsap.context(() => {
      gsap.set(chars, { yPercent: 118, opacity: 0, rotate });

      if (immediate) {
        gsap.to(chars, {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration,
          delay,
          ease: "expo.out",
          stagger: { each: stagger, from: staggerFrom },
        });
        return;
      }

      gsap.to(chars, {
        yPercent: 0,
        opacity: 1,
        rotate: 0,
        duration,
        delay,
        ease: "expo.out",
        stagger: { each: stagger, from: staggerFrom },
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, duration, start, rotate, immediate, staggerFrom]);

  return (
    <Tag ref={ref} className={cn("inline", className)} aria-label={text}>
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
          <span className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] pr-[0.02em]">
            {Array.from(word).map((ch, ci) => (
              <span
                key={ci}
                data-char
                className={cn("inline-block will-transform", charClassName)}
              >
                {ch}
              </span>
            ))}
          </span>
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * Reveal — generic gsap entrance (fade / rise / scale / clip)
 * ------------------------------------------------------------------ */
type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
  delay?: number;
  duration?: number;
  start?: string;
  stagger?: number;
  selector?: string;
};

export function Reveal({
  children,
  as: Tag = "div",
  className,
  y = 28,
  x = 0,
  scale = 1,
  blur = false,
  delay = 0,
  duration = 1.15,
  start = "top 88%",
  stagger = 0.08,
  selector,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets: gsap.TweenTarget = selector ? el.querySelectorAll(selector) : el;

    const ctx = gsap.context(() => {
      const from: gsap.TweenVars = {
        opacity: 0,
        y,
        x,
        scale,
        filter: blur ? "blur(10px)" : "none",
      };
      gsap.set(targets, from);
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        filter: "blur(0px)",
        duration,
        delay,
        ease: "expo.out",
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [y, x, scale, blur, delay, duration, start, stagger, selector]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * Parallax — scrubbed vertical drift on scroll
 * ------------------------------------------------------------------ */
export function useParallax<T extends HTMLElement>(strength = 120, scrub = true) {
  const ref = useRef<T>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -strength / 8 },
        {
          yPercent: strength / 8,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: scrub ? 0.8 : false,
            invalidateOnRefresh: true,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [strength, scrub]);

  return ref;
}

/* ------------------------------------------------------------------ *
 * Magnetic — element leans toward the cursor
 * ------------------------------------------------------------------ */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });

    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("will-transform", className)}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * useCursorContext — tells the custom cursor what to morph into
 * ------------------------------------------------------------------ */
export function CursorLabel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div data-cursor={label} className="contents">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Scroll progress bar (GSAP scrubbed scaleX)
 * ------------------------------------------------------------------ */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
        },
      );
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (numRef.current)
            numRef.current.textContent = String(Math.round(self.progress * 100)).padStart(2, "0");
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed left-0 top-0 z-[101] h-[2px] w-full bg-bone/10">
        <div ref={ref} className="h-full w-full origin-left bg-gold" />
      </div>
      <span
        ref={numRef}
        className="pointer-events-none fixed bottom-6 left-6 z-[90] hidden font-sans text-[10px] tracking-[0.3em] text-bone/40 lg:block"
      >
        00
      </span>
    </>
  );
}

/* ------------------------------------------------------------------ *
 * useSectionProgress — exposes 0→1 ScrollTrigger progress to React
 * ------------------------------------------------------------------ */
export function useSectionProgress<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  opts: { start?: string; end?: string } = {},
) {
  const [progress, setProgress] = useState(0);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: opts.start ?? "top bottom",
      end: opts.end ?? "bottom top",
      onUpdate: (self) => setProgress(self.progress),
    });
    return () => st.kill();
  }, [opts.start, opts.end]);

  return progress;
}
