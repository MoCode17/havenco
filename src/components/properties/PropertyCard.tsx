"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Bed, Bath, Maximize } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Property } from "@/lib/types";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link
        href={`/properties/${property.slug}`}
        className="group block bg-obsidian border border-silk/5 overflow-hidden hover:border-gold/20 transition-all duration-500"
      >
        <div className="relative h-64 md:h-72 overflow-hidden">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
          <div className="absolute top-4 left-4">
            <Badge>{property.type}</Badge>
          </div>
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="text-gold" size={20} />
          </div>
        </div>

        <div className="p-6">
          <p className="text-gold text-xs font-accent tracking-wider">
            {property.location}
          </p>
          <h3 className="font-heading text-2xl text-silk mt-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-4 mt-3 text-mist text-xs font-accent tracking-wider">
            <span className="flex items-center gap-1">
              <Bed size={14} /> {property.bedrooms} Beds
            </span>
            <span className="flex items-center gap-1">
              <Bath size={14} /> {property.bathrooms} Baths
            </span>
            <span className="flex items-center gap-1">
              <Maximize size={14} /> {property.area}
            </span>
          </div>
          <div className="mt-4 pt-4 border-t border-silk/5">
            <p className="text-gold font-heading text-xl">{property.price}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
