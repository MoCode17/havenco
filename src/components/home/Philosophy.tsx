"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { slideInLeft, slideInRight } from "@/lib/animations";

export function Philosophy() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <p className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-6">
            Our Philosophy
          </p>
          <blockquote className="font-heading text-3xl md:text-4xl lg:text-5xl font-light text-silk leading-snug italic">
            &ldquo;A home should be a reflection of the life you aspire to live
            — not merely a place, but a legacy.&rdquo;
          </blockquote>
          <div className="w-16 h-px bg-gold mt-8" />
          <p className="mt-4 text-sm font-accent tracking-wider text-mist uppercase">
            Alexander Thornton, Founder
          </p>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-6"
        >
          <p className="text-mist leading-relaxed">
            At Haven & Co., we believe that extraordinary properties deserve
            extraordinary representation. Our approach transcends traditional
            real estate — we are curators of lifestyle, architects of
            experience, and guardians of our clients&apos; most significant
            investments.
          </p>
          <p className="text-mist leading-relaxed">
            Every property in our portfolio has been personally vetted by our
            founding team. We reject volume in favor of value, representing
            only those residences that meet our exacting standards of design,
            location, and prestige.
          </p>
          <p className="text-mist leading-relaxed">
            Our client relationships span generations. We have guided families
            through the acquisition of first homes, vacation estates, and
            legacy properties — always with the same unwavering commitment to
            discretion and excellence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
