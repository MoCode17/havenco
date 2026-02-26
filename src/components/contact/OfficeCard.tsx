import { MapPin, Phone, Mail } from "lucide-react";
import type { Office } from "@/lib/types";

interface OfficeCardProps {
  office: Office;
}

export function OfficeCard({ office }: OfficeCardProps) {
  return (
    <div className="border border-silk/5 p-6 hover:border-gold/20 transition-all duration-500">
      <h3 className="font-heading text-xl text-silk mb-4">{office.city}</h3>
      <div className="space-y-3 text-sm text-mist">
        <p className="flex items-start gap-3">
          <MapPin size={14} className="text-gold flex-shrink-0 mt-0.5" />
          {office.address}
        </p>
        <p className="flex items-center gap-3">
          <Phone size={14} className="text-gold flex-shrink-0" />
          {office.phone}
        </p>
        <p className="flex items-center gap-3">
          <Mail size={14} className="text-gold flex-shrink-0" />
          {office.email}
        </p>
      </div>
    </div>
  );
}
