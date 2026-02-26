"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function AboutHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
      <Image
        src="https://images.pexels.com/photos/2360673/pexels-photo-2360673.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Haven & Co. office"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/40 to-void" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <AnimatedSection>
          <p className="text-[10px] md:text-xs font-accent font-medium tracking-[0.4em] uppercase text-gold mb-4">
            Our Story
          </p>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-light text-silk">
            About Haven & Co.
          </h1>
          <p className="mt-4 text-mist text-sm md:text-base max-w-lg">
            Nearly two decades of redefining what luxury real estate means.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
