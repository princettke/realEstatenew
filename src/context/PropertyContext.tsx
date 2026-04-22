import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import propertyService, { type PropertyData, type PropertyQuery } from "@/services/propertyService";

interface PropertyContextValue {
  properties: PropertyData[];
  total: number;
  page: number;
  pages: number;
  loading: boolean;
  error: string | null;
  favorites: Set<string>;
  fetchProperties: (params?: PropertyQuery) => Promise<void>;
  toggleFavorite: (id: string) => void;
}

const PropertyContext = createContext<PropertyContextValue | undefined>(undefined);

export const PropertyProvider = ({ children }: { children: ReactNode }) => {
  const [properties, setProperties] = useState<PropertyData[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? new Set(JSON.parse(saved)) : new Set<string>();
    } catch {
      return new Set<string>();
    }
  });

  const fetchProperties = useCallback(async (params?: PropertyQuery) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await propertyService.getAll(params);
      setProperties(data.data);
      setTotal(data.total);
      setPage(data.page);
      setPages(data.pages);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem("favorites", JSON.stringify([...next]));
      // Fire API call (best-effort)
      propertyService.toggleFavorite(id).catch(() => {});
      return next;
    });
  }, []);

  return (
    <PropertyContext.Provider
      value={{ properties, total, page, pages, loading, error, favorites, fetchProperties, toggleFavorite }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const ctx = useContext(PropertyContext);
  if (!ctx) throw new Error("useProperties must be used within PropertyProvider");
  return ctx;
};
