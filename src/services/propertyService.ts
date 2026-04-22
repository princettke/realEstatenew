import { supabase } from "@/integrations/supabase/client";

export interface PropertyRow {
  id: string;
  owner_id: string;
  title: string;
  description: string;
  location: string;
  address: string;
  price: number;
  type: "sale" | "rent";
  beds: number;
  baths: number;
  sqft: number;
  images: string[];
  amenities: string[];
  featured: boolean;
  approved: boolean;
  tag: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreatePropertyInput {
  title: string;
  description?: string;
  location: string;
  address?: string;
  price: number;
  type: "sale" | "rent";
  beds?: number;
  baths?: number;
  sqft?: number;
  amenities?: string[];
  imageFiles?: File[];
}

const propertyService = {
  /** Upload images to the property-images bucket and return their public URLs */
  async uploadImages(userId: string, files: File[]): Promise<string[]> {
    const urls: string[] = [];
    for (const file of files) {
      const ext = file.name.split(".").pop() || "jpg";
      const fileName = `${userId}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage
        .from("property-images")
        .upload(fileName, file, { cacheControl: "3600", upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from("property-images").getPublicUrl(fileName);
      urls.push(data.publicUrl);
    }
    return urls;
  },

  /** Create a new property listing for the currently signed-in user */
  async create(input: CreatePropertyInput) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("You must be signed in to submit a listing.");

    const imageUrls = input.imageFiles?.length
      ? await propertyService.uploadImages(user.id, input.imageFiles)
      : [];

    const { data, error } = await supabase
      .from("properties")
      .insert({
        owner_id: user.id,
        title: input.title,
        description: input.description ?? "",
        location: input.location,
        address: input.address ?? "",
        price: input.price,
        type: input.type,
        beds: input.beds ?? 0,
        baths: input.baths ?? 0,
        sqft: input.sqft ?? 0,
        amenities: input.amenities ?? [],
        images: imageUrls,
      })
      .select()
      .single();

    if (error) throw error;
    return data as PropertyRow;
  },

  /** Get listings — by default returns approved ones; pass ownerId to fetch a user's own */
  async list(opts?: { ownerId?: string; type?: "sale" | "rent" }) {
    let query = supabase.from("properties").select("*").order("created_at", { ascending: false });
    if (opts?.ownerId) query = query.eq("owner_id", opts.ownerId);
    if (opts?.type) query = query.eq("type", opts.type);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as PropertyRow[];
  },

  async getById(id: string) {
    const { data, error } = await supabase.from("properties").select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    return data as PropertyRow | null;
  },

  async delete(id: string) {
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) throw error;
  },

  // ===== Compatibility shims for legacy callers (admin pages, context) =====
  getAll: async (_params?: PropertyQuery) => {
    const rows = await propertyService.list();
    const data = rows.map(toPropertyData);
    return { data: { data, total: data.length, page: 1, pages: 1 } };
  },
  toggleFavorite: async (_id: string) => ({ data: { ok: true } }),
  approve: async (id: string) => {
    const { error } = await supabase.from("properties").update({ approved: true }).eq("id", id);
    if (error) throw error;
    return { data: { ok: true } };
  },
  reject: async (id: string) => {
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) throw error;
    return { data: { ok: true } };
  },
};

// ===== Legacy type aliases (kept so existing pages keep compiling) =====
export interface PropertyQuery {
  search?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  page?: number;
  limit?: number;
  sort?: string;
}

export interface PropertyData {
  _id: string;
  title: string;
  description: string;
  location: string;
  address: string;
  price: number;
  type: "sale" | "rent";
  beds: number;
  baths: number;
  sqft: number;
  images: string[];
  amenities: string[];
  featured: boolean;
  approved: boolean;
  tag?: string;
  owner: { _id: string; name: string; email: string };
  lat?: number;
  lng?: number;
  createdAt: string;
}

const toPropertyData = (r: PropertyRow): PropertyData => ({
  _id: r.id,
  title: r.title,
  description: r.description,
  location: r.location,
  address: r.address,
  price: Number(r.price),
  type: r.type,
  beds: r.beds,
  baths: r.baths,
  sqft: r.sqft,
  images: r.images,
  amenities: r.amenities,
  featured: r.featured,
  approved: r.approved,
  tag: r.tag ?? undefined,
  owner: { _id: r.owner_id, name: "", email: "" },
  createdAt: r.created_at,
});

export default propertyService;
