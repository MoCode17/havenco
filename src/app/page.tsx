import { Hero } from "@/components/home/Hero";
import { MarqueeStats } from "@/components/home/MarqueeStats";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { Philosophy } from "@/components/home/Philosophy";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { CounterStats } from "@/components/home/CounterStats";
import { CTABanner } from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStats />
      <FeaturedProperties />
      <Philosophy />
      <Services />
      <Process />
      <Testimonials />
      <CounterStats />
      <CTABanner />
    </>
  );
}
