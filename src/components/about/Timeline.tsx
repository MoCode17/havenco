"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { timelineEvents } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/animations";

export function Timeline() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8 bg-obsidian">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Our Journey"
          title="Two Decades of Excellence"
        />

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 relative"
        >
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/20 md:-translate-x-px" />

          {timelineEvents.map((event, i) => (
            <motion.div
              key={event.year}
              variants={fadeUp}
              className={`relative flex flex-col md:flex-row items-start mb-12 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-gold rounded-full -translate-x-1/2 mt-1.5 z-10" />

              {/* Content */}
              <div
                className={`ml-12 md:ml-0 md:w-1/2 ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <span className="font-heading text-3xl text-gold font-light">
                  {event.year}
                </span>
                <h3 className="font-heading text-xl text-silk mt-1">
                  {event.title}
                </h3>
                <p className="text-mist text-sm leading-relaxed mt-2">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
