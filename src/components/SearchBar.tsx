import { useState } from "react";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  onSearch: (params: {
    search: string;
    type: string;
    minPrice: string;
    maxPrice: string;
    beds: string;
    baths: string;
  }) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [type, setType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");
  const [baths, setBaths] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ search, type, minPrice, maxPrice, beds, baths });
  };

  const handleReset = () => {
    setSearch("");
    setType("");
    setMinPrice("");
    setMaxPrice("");
    setBeds("");
    setBaths("");
    onSearch({ search: "", type: "", minPrice: "", maxPrice: "", beds: "", baths: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="glass-card rounded-lg p-2 flex flex-col sm:flex-row gap-2">
        <div className="flex-1 flex items-center gap-3 px-4 py-3">
          <MapPin className="w-5 h-5 text-primary shrink-0" />
          <input
            type="text"
            placeholder="Search by city, neighborhood, or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent font-body text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-3 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 font-body text-sm rounded-md transition-all"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all tracking-wide uppercase"
          >
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="glass-card rounded-lg p-6 mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                >
                  <option value="">All</option>
                  <option value="sale">Buy</option>
                  <option value="rent">Rent</option>
                </select>
              </div>
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                  Min Price
                </label>
                <input
                  type="number"
                  placeholder="$0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                />
              </div>
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                  Max Price
                </label>
                <input
                  type="number"
                  placeholder="No limit"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                />
              </div>
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                  Bedrooms
                </label>
                <select
                  value={beds}
                  onChange={(e) => setBeds(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n}+</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                  Bathrooms
                </label>
                <select
                  value={baths}
                  onChange={(e) => setBaths(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n}+</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-5 flex justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
};

export default SearchBar;
