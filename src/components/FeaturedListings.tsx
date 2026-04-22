import { useState } from "react";
import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";
import { properties } from "@/data/properties";

const filters = ["All", "Buy", "Rent", "New Listings"];

const FeaturedListings = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? properties
      : activeFilter === "New Listings"
      ? properties.filter((p) => p.tag === "New Listing")
      : properties.filter(
          (p) => p.type === activeFilter.toLowerCase()
        );

  return (
    <section id="buy" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3 font-medium">
              Portfolio
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Featured <span className="italic text-gradient-gold">Properties</span>
            </h2>
          </div>

          <div className="flex gap-2 mt-6 md:mt-0">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 font-body text-sm tracking-wide uppercase rounded-sm transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground border border-border hover:border-primary/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-body text-muted-foreground text-lg">No properties found for this filter.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedListings;
