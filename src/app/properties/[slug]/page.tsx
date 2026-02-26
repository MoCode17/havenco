import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bed, Bath, Maximize, MapPin, ArrowLeft } from "lucide-react";
import { properties } from "@/lib/data";
import { Gallery } from "@/components/properties/Gallery";
import { AmenitiesList } from "@/components/properties/AmenitiesList";
import { EnquiryForm } from "@/components/properties/EnquiryForm";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);

  if (!property) {
    notFound();
  }

  return (
    <>
      {/* Full-screen hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/40" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-accent tracking-wider text-gold hover:text-gold-light transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Properties
          </Link>
          <div className="flex items-start gap-3 mb-2">
            <Badge>{property.type}</Badge>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-silk">
            {property.title}
          </h1>
          <p className="flex items-center gap-2 text-gold text-sm font-accent tracking-wider mt-3">
            <MapPin size={14} /> {property.location}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick stats */}
            <div className="flex flex-wrap gap-8 pb-8 border-b border-silk/10">
              <div>
                <p className="text-xs font-accent tracking-wider text-mist uppercase">
                  Price
                </p>
                <p className="font-heading text-3xl text-gold mt-1">
                  {property.price}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Bed size={18} className="text-gold" />
                <div>
                  <p className="text-xs font-accent tracking-wider text-mist uppercase">
                    Bedrooms
                  </p>
                  <p className="text-silk font-heading text-xl">
                    {property.bedrooms}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Bath size={18} className="text-gold" />
                <div>
                  <p className="text-xs font-accent tracking-wider text-mist uppercase">
                    Bathrooms
                  </p>
                  <p className="text-silk font-heading text-xl">
                    {property.bathrooms}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Maximize size={18} className="text-gold" />
                <div>
                  <p className="text-xs font-accent tracking-wider text-mist uppercase">
                    Area
                  </p>
                  <p className="text-silk font-heading text-xl">
                    {property.area}
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery */}
            <Gallery images={property.images} title={property.title} />

            {/* Description */}
            <div>
              <h2 className="font-heading text-2xl text-silk mb-4">
                About This Property
              </h2>
              <p className="text-mist leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div>
              <h2 className="font-heading text-2xl text-silk mb-4">
                Key Features
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.features.map((feature) => (
                  <Badge key={feature} variant="outline">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-heading text-2xl text-silk mb-4">
                Amenities
              </h2>
              <AmenitiesList amenities={property.amenities} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Agent card */}
              <div className="bg-obsidian border border-silk/5 p-6">
                <p className="text-[10px] font-accent tracking-[0.3em] uppercase text-gold mb-4">
                  Your Agent
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden">
                    <Image
                      src={property.agent.image}
                      alt={property.agent.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <p className="text-silk font-medium">{property.agent.name}</p>
                    <p className="text-mist text-xs">{property.agent.role}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm text-mist">
                  <p>{property.agent.phone}</p>
                  <p>{property.agent.email}</p>
                </div>
              </div>

              {/* Enquiry form */}
              <div className="bg-obsidian border border-silk/5 p-6">
                <p className="text-[10px] font-accent tracking-[0.3em] uppercase text-gold mb-4">
                  Schedule a Viewing
                </p>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
