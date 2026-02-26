"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { staggerContainer, fadeUp } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Luxury villa overlooking the sea"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/40 to-void" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          variants={fadeUp}
          className="text-[10px] md:text-xs font-accent font-medium tracking-[0.4em] uppercase text-gold mb-6"
        >
          Ultra-Luxury Real Estate
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="font-heading text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-silk max-w-5xl leading-[0.9]"
        >
          Where Legacy
          <br />
          <span className="italic text-gold">Meets Home</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-6 text-mist text-sm md:text-base max-w-xl leading-relaxed"
        >
          Haven & Co. curates the world&apos;s most extraordinary residences for
          those who demand nothing less than perfection.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link href="/properties">
            <Button variant="primary" size="lg">
              View Collection
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary" size="lg">
              Private Consultation
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-gold" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
