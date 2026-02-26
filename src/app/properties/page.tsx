"use client";

import { useState } from "react";
import Image from "next/image";
import { properties } from "@/lib/data";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { FilterPills } from "@/components/properties/FilterPills";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function PropertiesPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Luxury properties"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/40 to-void" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <AnimatedSection>
            <p className="text-[10px] md:text-xs font-accent font-medium tracking-[0.4em] uppercase text-gold mb-4">
              Our Portfolio
            </p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-light text-silk">
              The Collection
            </h1>
            <p className="mt-4 text-mist2 text-sm md:text-base max-w-lg">
              Explore our curated selection of the world&apos;s most
              extraordinary residences.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-16 md:py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <FilterPills
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-mist font-heading text-2xl">
              No properties found for this category.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
