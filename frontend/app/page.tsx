import { getProperties } from "@/lib/properties";

export default async function Home() {
  const properties = await getProperties();

  return (
    <main>
      <h1>Les logements Kasa</h1>

      {properties.map((property) => (
        <div key={property.id}>
          <h2>{property.title}</h2>
          <p>{property.price_per_night} € / nuit</p>
        </div>
      ))}
    </main>
  );
}