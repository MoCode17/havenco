"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Building2, Search, TrendingUp, Crown } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/animations";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={28} />,
  Search: <Search size={28} />,
  TrendingUp: <TrendingUp size={28} />,
  Crown: <Crown size={28} />,
};

export function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          subtitle="Comprehensive luxury real estate services, refined over nearly two decades of serving the world's most discerning clientele."
        />

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={fadeUp}
              className="group p-8 border border-silk/5 hover:border-gold/30 transition-all duration-500"
            >
              <div className="text-gold mb-6">{iconMap[service.icon]}</div>
              <h3 className="font-heading text-xl text-silk mb-3">
                {service.title}
              </h3>
              <p className="text-mist text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
