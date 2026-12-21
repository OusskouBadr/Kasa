import PropertyCard from "./PropertyCard";
import { Property } from "@/types/property";

export default function PropertyList({
  properties,
  favoritePage = false,
}: {
  properties: Property[];
  favoritePage?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property, index) => (
        <PropertyCard
          key={property.id}
          property={property}
          eager={index < 3}
          favoritePage={favoritePage}
        />
      ))}
    </div>
  );
}