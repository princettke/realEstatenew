import { useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useProperties } from "@/context/PropertyContext";
import { properties as mockProperties, type Property } from "@/data/properties";

const PropertyListing = () => {
  const { properties, loading, page, pages, fetchProperties } = useProperties();
  const [searchParams, setSearchParams] = useSearchParams();

  // Try to fetch from API, fall back to mock data
  const useMock = properties.length === 0 && !loading;

  useEffect(() => {
    fetchProperties({
      search: searchParams.get("search") || undefined,
      type: searchParams.get("type") || undefined,
      minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
      maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
      beds: searchParams.get("beds") ? Number(searchParams.get("beds")) : undefined,
      baths: searchParams.get("baths") ? Number(searchParams.get("baths")) : undefined,
      page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
    });
  }, [searchParams, fetchProperties]);

  const handleSearch = useCallback(
    (params: Record<string, string>) => {
      const filtered = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== "")
      );
      setSearchParams(filtered);
    },
    [setSearchParams]
  );

  const handlePageChange = useCallback(
    (p: number) => {
      const current = Object.fromEntries(searchParams.entries());
      setSearchParams({ ...current, page: String(p) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [searchParams, setSearchParams]
  );

  /** Map mock properties to display format when API is unavailable */
  const displayProperties = useMock
    ? mockProperties
    : properties.map((p) => ({
        id: p._id,
        title: p.title,
        location: p.location,
        price: p.price,
        beds: p.beds,
        baths: p.baths,
        sqft: p.sqft,
        image: p.images?.[0] || "",
        type: p.type,
        featured: p.featured,
        tag: p.tag,
      } as Property));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-8 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3 font-medium">
              Browse
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
              Property <span className="italic text-gradient-gold">Listings</span>
            </h1>
            <SearchBar onSearch={handleSearch} />
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          {loading ? (
            <LoadingSpinner size="lg" text="Loading properties..." />
          ) : displayProperties.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-body text-lg text-muted-foreground">No properties found matching your criteria.</p>
            </div>
          ) : (
            <>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Showing {displayProperties.length} {useMock ? "sample" : ""} properties
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayProperties.map((property, index) => (
                  <PropertyCard key={property.id} property={property} index={index} />
                ))}
              </div>
              {!useMock && <Pagination page={page} pages={pages} onPageChange={handlePageChange} />}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PropertyListing;
