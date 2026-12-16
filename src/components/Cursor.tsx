import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 900, damping: 55, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 900, damping: 55, mass: 0.35 });
  const rx = useSpring(x, { stiffness: 190, damping: 22, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 190, damping: 22, mass: 0.6 });

  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches || window.innerWidth < 1024) return;
    setEnabled(true);
    document.documentElement.classList.add("no-native-cursor");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      const link = (e.target as HTMLElement)?.closest?.("a,button,[role='button']");
      setLabel(el?.dataset.cursor ?? null);
      setActive(!!el || !!link);
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    const leave = () => {
      x.set(-200);
      y.set(-200);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("no-native-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999]" aria-hidden>
      {/* trailing ring */}
      <motion.div
        style={{ x: rx, y: ry }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: label ? 96 : active ? 58 : 34,
            height: label ? 96 : active ? 58 : 34,
            opacity: 1,
            borderColor: label ? "rgba(200,169,126,0.9)" : "rgba(239,233,224,0.45)",
            backgroundColor: label ? "rgba(8,8,10,0.55)" : "rgba(239,233,224,0)",
            scale: down ? 0.86 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[2px]"
        >
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.06 }}
              className="font-sans text-[9px] font-light uppercase tracking-[0.22em] text-gold"
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* dot */}
      <motion.div style={{ x: sx, y: sy }} className="absolute left-0 top-0">
        <motion.div
          animate={{ scale: label ? 0 : 1, opacity: label ? 0 : 1 }}
          className="size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        />
      </motion.div>
    </div>
  );
}
