"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function CTABanner() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <Image
        src="https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Luxury estate"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-void/70" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <AnimatedSection>
          <p className="text-[10px] md:text-xs font-accent font-medium tracking-[0.4em] uppercase text-gold mb-6">
            Begin Your Journey
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-light text-silk max-w-4xl leading-tight">
            Your Legacy Property Awaits
          </h2>
          <p className="mt-6 text-mist text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Let our team of specialists guide you to the residence that
            defines your legacy. Schedule a private consultation today.
          </p>
          <div className="mt-10">
            <Link href="/contact">
              <Button variant="primary" size="lg">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
