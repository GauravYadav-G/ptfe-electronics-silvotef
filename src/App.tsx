import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ExploreGrid from "@/components/ExploreGrid";
import Story from "@/components/Story";
import Manifesto from "@/components/Manifesto";
import Marquee from "@/components/Marquee";
import Range from "@/components/Range";
import Capabilities from "@/components/Capabilities";
import Applications from "@/components/Applications";
import Gallery from "@/components/Gallery";
import Voices from "@/components/Voices";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/lib/anim";
import { useSmoothScroll } from "@/lib/smoothScroll";

export default function App() {
  const [ready, setReady] = useState(false);
  useSmoothScroll(ready);

  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
  }, [ready]);

  return (
    <div className="relative min-h-screen bg-ink">
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <ScrollProgress />
      <Nav ready={ready} />

      <main>
        <Hero ready={ready} />
        <ExploreGrid />
        <Story />
        <Manifesto />

        <div className="border-y border-bone/10 bg-ink-soft py-8 md:py-12">
          <Marquee
            items={[
              "Equipment Wire",
              "Multicore Cable",
              "PTFE Sleeving",
              "MIL-W-16878",
              "BS 3G 210",
              "JSS 51034",
            ]}
            speed={48}
          />
          <Marquee
            items={[
              "High voltage",
              "High temperature",
              "High frequency",
              "100% tested",
              "Custom engineered",
            ]}
            speed={40}
            reverse
            outline
            className="mt-4"
          />
        </div>

        <Range />
        <Capabilities />
        <Applications />
        <Gallery />
        <Voices />
        <Enquiry />
      </main>

      <Footer />

      <div className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.05] mix-blend-overlay" />
      <div className="pointer-events-none fixed inset-0 z-[80] bg-[radial-gradient(120%_90%_at_50%_50%,transparent_45%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}
