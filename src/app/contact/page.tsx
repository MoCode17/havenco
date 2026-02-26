import Image from "next/image";
import { offices } from "@/lib/data";
import { ContactForm } from "@/components/contact/ContactForm";
import { OfficeCard } from "@/components/contact/OfficeCard";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/2476632/pexels-photo-2476632.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Contact Haven & Co."
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/40 to-void" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <AnimatedSection>
            <p className="text-[10px] md:text-xs font-accent font-medium tracking-[0.4em] uppercase text-gold mb-4">
              Get in Touch
            </p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-light text-silk">
              Contact Us
            </h1>
            <p className="mt-4 text-mist text-sm md:text-base max-w-lg">
              Begin your journey to extraordinary living. Our team is ready
              to assist you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Info + Offices */}
          <div className="space-y-12">
            <div>
              <p className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-4">
                Let&apos;s Connect
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-light text-silk mb-4">
                We&apos;re Here to Help
              </h2>
              <p className="text-mist leading-relaxed">
                Whether you&apos;re looking to acquire your dream residence,
                seeking investment opportunities, or exploring the sale of a
                distinguished property, our team of specialists is prepared
                to provide the guidance you need.
              </p>
            </div>

            <div>
              <p className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-6">
                Our Offices
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                {offices.map((office) => (
                  <OfficeCard key={office.city} office={office} />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-obsidian border border-silk/5 p-8 md:p-10">
            <p className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-6">
              Send a Message
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
