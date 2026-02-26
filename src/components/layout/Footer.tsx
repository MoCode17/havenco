import Link from "next/link";
import { Instagram, Linkedin, Twitter } from "lucide-react";

const quickLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  "Luxury Sales",
  "Private Acquisitions",
  "Investment Advisory",
  "Concierge Services",
];

export function Footer() {
  return (
    <footer className="border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-heading text-2xl text-silk tracking-wide">
              HAVEN <span className="text-gold">&</span> CO.
            </Link>
            <p className="text-mist text-sm leading-relaxed">
              Connecting discerning clients with the world&apos;s most
              extraordinary properties since 2005.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-mist hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-mist hover:text-gold transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" className="text-mist hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-mist text-sm hover:text-silk transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service} className="text-mist text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-accent font-medium tracking-[0.3em] uppercase text-gold mb-6">
              Contact
            </h4>
            <div className="space-y-3 text-mist text-sm">
              <p>432 Park Avenue, Suite 78</p>
              <p>New York, NY 10022</p>
              <p className="pt-2">+1 (212) 555-0100</p>
              <p>info@havenco.com</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-silk/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-mist text-xs">
            &copy; {new Date().getFullYear()} Haven & Co. All rights reserved.
          </p>
          <p className="text-mist/50 text-xs">
            Crafted with precision by Haven & Co. Design Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
