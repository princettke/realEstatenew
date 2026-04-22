import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Property, formatPrice } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  index: number;
}

const PropertyCard = ({ property, index }: PropertyCardProps) => {
  return (
    <Link to={`/property/${property.id}`}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="group relative bg-card rounded-lg overflow-hidden border border-border gold-border-hover cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />

        {property.tag && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground font-body text-xs font-semibold tracking-wider uppercase rounded-sm">
            {property.tag}
          </span>
        )}

        <div className="absolute bottom-4 left-4">
          <p className="font-display text-2xl font-bold text-foreground">
            {formatPrice(property.price)}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center gap-1 text-muted-foreground mb-4">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span className="font-body text-sm">{property.location}</span>
        </div>

        <div className="flex items-center gap-5 pt-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Bed className="w-4 h-4" />
            <span className="font-body text-sm">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Bath className="w-4 h-4" />
            <span className="font-body text-sm">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Maximize className="w-4 h-4" />
            <span className="font-body text-sm">{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
    </Link>
  );
};

export default PropertyCard;
