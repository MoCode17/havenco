import { Check } from "lucide-react";

interface AmenitiesListProps {
  amenities: string[];
}

export function AmenitiesList({ amenities }: AmenitiesListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {amenities.map((amenity) => (
        <div
          key={amenity}
          className="flex items-center gap-3 text-sm text-mist"
        >
          <Check size={14} className="text-gold flex-shrink-0" />
          {amenity}
        </div>
      ))}
    </div>
  );
}
