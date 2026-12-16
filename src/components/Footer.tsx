import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap, SplitText, useIsoLayoutEffect } from "@/lib/anim";
import { scrollToTop } from "@/lib/smoothScroll";
import { Koru, KoruField } from "./Koru";
import logoImg from "@/assets/logo.png";
import { Magnetic } from "@/lib/anim";

const COLS: { title: string; links: string[] }[] = [
  { title: "Company", links: ["Our story", "The works", "Testing", "Careers"] },
  { title: "Products", links: ["Equipment wire", "Multicore cable", "PTFE sleeving", "Refractory"] },
  { title: "Resources", links: ["Catalogue PDF", "ISO certificate", "Technical notes", "Trade & export"] },
];

export default function Footer() {
  const [time, setTime] = useState("");
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-mark",
        { yPercent: 30, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom bottom", scrub: 0.7 },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Kolkata",
          hour12: false,
        }).format(new Date()),
      );
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <footer ref={root} className="relative overflow-hidden bg-ink pt-24 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 text-bone/[0.05]">
        <KoruField className="mx-auto w-[110vw] max-w-[1500px]" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-12 border-b border-bone/12 pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex flex-col items-start leading-none">
              <div className="rounded-sm bg-white/95 px-3 py-1.5 shadow-sm ring-1 ring-bone/20">
                <img
                  src={logoImg}
                  alt="PTFE Electronics Pvt. Ltd."
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span
                className="mt-3 font-mono text-[9px] font-light text-copper/85"
                style={{ letterSpacing: "0.55em" }}
              >
                PTFE ELECTRONICS
              </span>
            </div>
            <p className="mt-6 max-w-xs font-sans text-[13.5px] font-light leading-[1.9] text-bone/50">
              PTFE Electronics (P) Ltd. — Leading manufacturer &amp; exporter of PTFE (Teflon*)
              insulated wires, multicore cables, high temperature cables, sleeves &amp; tapes.
            </p>
            <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-bone/40">
              Works: F 3, Sector 17, Kavi Nagar Ind. Area, Ghaziabad 201002, U.P., India
            </p>
            <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-bone/40">
              Office: M-179, Maharana Pratap Nagar, Shastri Nagar, Ghaziabad 201002, U.P., India
            </p>
            <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-bone/40">
              +91-98913 46111 · +91-98913 44111 · +91-120-6484111
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-copper/70" />
                <span className="relative size-2 rounded-full bg-copper" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.24em] text-bone/45">
                WORKS OPEN · {time} IST
              </span>
            </div>
          </div>

          {COLS.map(({ title, links }) => (
            <nav key={title} className="md:col-span-2">
              <h4 className="eyebrow text-copper/85">{title}</h4>
              <ul className="mt-6 space-y-3">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#enquiry"
                      className="link-sweep font-sans text-[13.5px] font-light text-bone/55 transition-colors duration-500 hover:text-bone"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-2">
            <h4 className="eyebrow text-copper/85">Standards</h4>
            <ul className="mt-6 space-y-3">
              {["MIL-W-16878", "BS 3G 210", "JSS 51034", "ISO 9001:2015"].map((l) => (
                <li key={l}>
                  <Magnetic strength={0.18} className="inline-block">
                    <span className="link-sweep font-mono text-[11px] font-light text-bone/55">{l}</span>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative overflow-hidden py-14 md:py-20">
          <h2 className="footer-mark will-transform whitespace-nowrap text-center font-display text-[clamp(1.6rem,7.6vw,7rem)] font-light leading-none text-bone/90">
            <span style={{ letterSpacing: "0.02em" }}>PTFE ELECTRONICS</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 h-px w-2/3 origin-center bg-copper/45"
          />
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-bone/12 py-8 md:flex-row">
          <div className="flex items-center gap-3">
            <Koru className="size-6 text-copper/70" />
            <span className="font-mono text-[10px] tracking-[0.24em] text-bone/35">
              © {new Date().getFullYear()} PTFE ELECTRONICS PRIVATE LIMITED
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {["Privacy", "Terms", "Shipping", "RoHS & REACH"].map((l) => (
              <a
                key={l}
                href="#enquiry"
                className="link-sweep font-mono text-[10px] tracking-[0.24em] text-bone/35 hover:text-bone/70"
              >
                {l.toUpperCase()}
              </a>
            ))}
            <button
              onClick={scrollToTop}
              data-cursor="Top"
              className="group flex items-center gap-3 text-bone/55 transition-colors duration-500 hover:text-copper"
            >
              <span className="eyebrow">Back to top</span>
              <span className="flex size-9 items-center justify-center border border-bone/20 transition-colors duration-500 group-hover:border-copper">
                <svg
                  width="10"
                  height="14"
                  viewBox="0 0 16 26"
                  fill="none"
                  className="transition-transform duration-700 group-hover:-translate-y-1"
                >
                  <path d="M8 26V4M2 9l6-6 6 6" stroke="currentColor" strokeWidth="1" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="relative pb-10">
        <p className="text-center font-mono text-[10px] tracking-[0.28em] text-bone/20">
          <SplitText text="MIL-W-16878 · BS 3G 210 · JSS 51034" className="inline-block" stagger={0.01} />
        </p>
      </div>
    </footer>
  );
}
