"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";

const stats = [
  { value: 4.2, suffix: "B", prefix: "$", label: "Total Sales Volume" },
  { value: 340, suffix: "+", prefix: "", label: "Properties Sold" },
  { value: 30, suffix: "", prefix: "", label: "Countries Served" },
  { value: 98, suffix: "%", prefix: "", label: "Client Satisfaction" },
];

function useCounter(end: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    }

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration, start]);

  return count;
}

function StatItem({
  value,
  suffix,
  prefix,
  label,
  inView,
}: {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  inView: boolean;
}) {
  const count = useCounter(value, 2000, inView);
  const display = value < 10 ? count.toFixed(1) : Math.round(count);

  return (
    <motion.div variants={fadeUp} className="text-center">
      <p className="font-heading text-5xl md:text-6xl lg:text-7xl font-light text-gold">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-3 text-xs font-accent tracking-widest uppercase text-mist">
        {label}
      </p>
    </motion.div>
  );
}

export function CounterStats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12"
      >
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} inView={inView} />
        ))}
      </motion.div>
    </section>
  );
}
