"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Trophy } from "lucide-react";
import { awards } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/animations";

export function Awards() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards & Accolades"
          subtitle="Our commitment to excellence has been recognized by the industry's most respected organizations."
        />

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {awards.map((award) => (
            <motion.div
              key={award.title}
              variants={fadeUp}
              className="border border-silk/5 p-6 text-center hover:border-gold/20 transition-all duration-500"
            >
              <Trophy size={28} className="text-gold mx-auto mb-4" />
              <h3 className="font-heading text-lg text-silk">{award.title}</h3>
              <p className="text-mist text-sm mt-2">{award.organization}</p>
              <p className="text-gold text-xs font-accent tracking-wider mt-2">
                {award.year}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
