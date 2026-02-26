"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { slideInLeft, slideInRight } from "@/lib/animations";

export function Mission() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <Image
            src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260"
            alt="Luxury interior"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-6"
        >
          <p className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold">
            Our Mission
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-light text-silk">
            Redefining the Art of Luxury Living
          </h2>
          <blockquote className="border-l-2 border-gold pl-6 font-heading text-xl text-silk/80 italic">
            &ldquo;We don&apos;t simply sell properties — we curate legacies,
            crafting the narrative between extraordinary spaces and the
            remarkable lives lived within them.&rdquo;
          </blockquote>
          <p className="text-mist leading-relaxed">
            Founded in 2005 by Alexander Thornton, Haven & Co. was born from a
            conviction that the world&apos;s most exceptional properties deserve
            equally exceptional representation. What began as a boutique
            Manhattan brokerage has evolved into a global authority in
            ultra-luxury real estate.
          </p>
          <p className="text-mist leading-relaxed">
            Today, with offices in New York, London, and Monaco, we serve a
            distinguished clientele spanning six continents. Our approach
            remains unchanged: meticulous curation, absolute discretion, and
            an unwavering commitment to exceeding the highest expectations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
