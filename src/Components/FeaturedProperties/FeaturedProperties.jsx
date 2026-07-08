import properties from "../../data/properties";
import PropertyCard from "../PropertyCard/PropertyCard";

function FeaturedProperties() {
  return (
    <section>

      <h2>
        Featured Properties
      </h2>

      <div>

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedProperties;