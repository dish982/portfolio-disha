import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function StickyHorizontal({ children }) {
  const section = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () =>
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  return (
    <section ref={section} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex gap-6 w-max px-6 md:px-16">
          {children}
        </motion.div>
      </div>
    </section>
  );
}