import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">{children}</motion.span>;
}

export default function WordReveal({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress}>{w}</Word>
      ))}
    </p>
  );
}