import { motion } from "framer-motion";

function PropertyCard({ property }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
      }}
      className="bg-white rounded-xl overflow-hidden shadow-xl"
    >
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">

        <h3 className="text-xl font-bold">
          {property.title}
        </h3>

        <p>{property.location}</p>

        <h4 className="text-yellow-600 font-bold">
          {property.price}
        </h4>

      </div>
    </motion.div>
  );
}

export default PropertyCard;