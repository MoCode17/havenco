"use client";

import { motion } from "framer-motion";

const stats = [
  "$4.2B in Sales",
  "340+ Properties Sold",
  "30 Countries",
  "19 Years of Excellence",
  "100% Discretion",
  "$4.2B in Sales",
  "340+ Properties Sold",
  "30 Countries",
  "19 Years of Excellence",
  "100% Discretion",
];

export function MarqueeStats() {
  return (
    <section className="py-6 border-y border-silk/5 overflow-hidden bg-obsidian">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap"
      >
        {stats.map((stat, i) => (
          <span
            key={i}
            className="mx-8 md:mx-12 text-xs md:text-sm font-accent tracking-widest uppercase text-mist"
          >
            {stat}
            <span className="mx-8 md:mx-12 text-gold">·</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
