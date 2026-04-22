import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-mansion.jpg";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/properties${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ""}`);
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury mansion at twilight"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Luxury Real Estate
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-foreground">
            Find Your
            <br />
            <span className="text-gradient-gold italic">Dream Home</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Discover extraordinary properties in the world's most coveted
            destinations. Curated exclusively for the discerning buyer.
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="glass-card rounded-lg p-2 flex flex-col sm:flex-row gap-2 max-w-2xl"
          >
            <div className="flex-1 flex items-center gap-3 px-4 py-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <input
                type="text"
                placeholder="Search by city, neighborhood, or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent font-body text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
            <button
              type="button"
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all duration-300 tracking-wide uppercase"
            >
              <Search className="w-4 h-4" />
              Search
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex gap-10 mt-12"
          >
            {[
              { value: "2,500+", label: "Premium Listings" },
              { value: "$12B+", label: "Property Value" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="font-body text-xs text-muted-foreground tracking-wide uppercase mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
