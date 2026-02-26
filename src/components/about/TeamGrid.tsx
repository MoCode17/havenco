"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { teamMembers } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/animations";

export function TeamGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Our Team"
        title="The Minds Behind Haven"
        subtitle="A collective of industry leaders united by a passion for extraordinary properties and exceptional client service."
      />

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {teamMembers.map((member) => (
          <motion.div
            key={member.id}
            variants={fadeUp}
            className="group border border-silk/5 hover:border-gold/30 transition-all duration-500 overflow-hidden"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl text-silk">{member.name}</h3>
              <p className="text-xs font-accent tracking-wider text-gold mt-1">
                {member.role}
              </p>
              <p className="text-mist text-sm leading-relaxed mt-3">
                {member.bio}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
