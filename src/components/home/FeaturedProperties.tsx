"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight, Bed, Bath, Maximize } from "lucide-react";
import { properties } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { staggerContainer, fadeUp } from "@/lib/animations";

const featured = properties.slice(0, 3);

export function FeaturedProperties() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 md:py-32 px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Featured Collection"
        title="Exceptional Properties"
        subtitle="A curated selection of the world's most distinguished residences, each chosen for its architectural significance and unparalleled lifestyle."
      />

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Large featured card */}
        <motion.div variants={fadeUp} className="lg:row-span-2">
          <Link href={`/properties/${featured[0].slug}`} className="group block relative h-[500px] lg:h-full overflow-hidden">
            <Image
              src={featured[0].image}
              alt={featured[0].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/20 to-transparent" />
            <div className="absolute top-4 left-4">
              <Badge>{featured[0].type}</Badge>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-gold text-sm font-accent tracking-wider">{featured[0].location}</p>
              <h3 className="font-heading text-3xl md:text-4xl text-silk mt-1">{featured[0].title}</h3>
              <div className="flex items-center gap-4 mt-3 text-mist text-xs font-accent tracking-wider">
                <span className="flex items-center gap-1"><Bed size={14} /> {featured[0].bedrooms} Beds</span>
                <span className="flex items-center gap-1"><Bath size={14} /> {featured[0].bathrooms} Baths</span>
                <span className="flex items-center gap-1"><Maximize size={14} /> {featured[0].area}</span>
              </div>
              <div className="flex items-center justify-between mt-4">
                <p className="text-gold font-heading text-2xl">{featured[0].price}</p>
                <ArrowUpRight className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Two stacked cards */}
        {featured.slice(1).map((property) => (
          <motion.div key={property.id} variants={fadeUp}>
            <Link href={`/properties/${property.slug}`} className="group block relative h-[300px] overflow-hidden">
              <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/20 to-transparent" />
              <div className="absolute top-4 left-4">
                <Badge>{property.type}</Badge>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-gold text-sm font-accent tracking-wider">{property.location}</p>
                <h3 className="font-heading text-2xl text-silk mt-1">{property.title}</h3>
                <div className="flex items-center gap-4 mt-2 text-mist text-xs font-accent tracking-wider">
                  <span className="flex items-center gap-1"><Bed size={14} /> {property.bedrooms} Beds</span>
                  <span className="flex items-center gap-1"><Bath size={14} /> {property.bathrooms} Baths</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-gold font-heading text-xl">{property.price}</p>
                  <ArrowUpRight className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <div className="text-center mt-12">
        <Link
          href="/properties"
          className="text-xs font-accent font-medium tracking-widest uppercase text-gold hover:text-gold-light transition-colors inline-flex items-center gap-2"
        >
          View All Properties <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>
  );
}
