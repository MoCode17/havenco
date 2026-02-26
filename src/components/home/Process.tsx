"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/animations";

export function Process() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="How It Works"
        title="The Haven Process"
        subtitle="Four carefully orchestrated steps that transform your vision into reality."
      />

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {processSteps.map((step) => (
          <motion.div key={step.id} variants={fadeUp} className="relative">
            <span className="font-heading text-7xl md:text-8xl text-gold/10 font-light leading-none">
              {step.number}
            </span>
            <div className="mt-[-20px] relative z-10">
              <h3 className="font-heading text-2xl text-silk mb-3">
                {step.title}
              </h3>
              <p className="text-mist text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
