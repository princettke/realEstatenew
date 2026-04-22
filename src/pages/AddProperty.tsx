import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Upload, X, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "@/hooks/use-toast";
import propertyService from "@/services/propertyService";
import { useAuth } from "@/context/AuthContext";

const amenityOptions = [
  "Swimming Pool", "Home Theater", "Wine Cellar", "Smart Home System",
  "Private Gym", "Rooftop Terrace", "Heated Floors", "Concierge Service",
  "Garden", "Garage", "Fireplace", "Security System", "Elevator", "Spa",
];

const AddProperty = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [form, setForm] = useState({
    title: "", description: "", location: "", address: "",
    price: "", type: "sale" as "sale" | "rent",
    beds: "", baths: "", sqft: "",
  });
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 10) {
      toast({ title: "Limit Reached", description: "Maximum 10 images allowed.", variant: "destructive" });
      return;
    }
    setImages((prev) => [...prev, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => setPreviews((prev) => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: "Sign in required", description: "Please sign in to submit a listing.", variant: "destructive" });
      navigate("/login");
      return;
    }
    if (!form.title.trim() || !form.location.trim() || !form.price) {
      toast({ title: "Validation Error", description: "Please fill in title, location and price.", variant: "destructive" });
      return;
    }
    const priceNum = Number(form.price);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      toast({ title: "Invalid Price", description: "Price must be a positive number.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await propertyService.create({
        title: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        address: form.address.trim(),
        price: priceNum,
        type: form.type,
        beds: form.beds ? Number(form.beds) : 0,
        baths: form.baths ? Number(form.baths) : 0,
        sqft: form.sqft ? Number(form.sqft) : 0,
        amenities: selectedAmenities,
        imageFiles: images,
      });
      toast({ title: "Property Submitted!", description: "Your listing is pending approval." });
      navigate("/dashboard");
    } catch (err: any) {
      console.error("[AddProperty] Submit error:", err);
      toast({
        title: "Submission Failed",
        description: err?.message || "Could not submit listing. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-28 pb-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3 font-medium">List</p>
            <h1 className="font-display text-4xl font-bold text-foreground mb-8">
              Add <span className="italic text-gradient-gold">Property</span>
            </h1>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Image Upload */}
              <div className="glass-card rounded-lg p-6">
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">Property Images</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {previews.map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-md overflow-hidden border border-border">
                      <img src={src} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {images.length < 10 && (
                    <label className="aspect-square rounded-md border-2 border-dashed border-border hover:border-primary/40 flex flex-col items-center justify-center cursor-pointer transition-colors">
                      <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                      <span className="font-body text-xs text-muted-foreground">Upload</span>
                      <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              {/* Property Details */}
              <div className="glass-card rounded-lg p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-foreground mb-2">Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Title *</label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                      placeholder="e.g. Skyline Penthouse"
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      required maxLength={200}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Location *</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                      placeholder="Manhattan, New York"
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      required maxLength={200}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Full Address</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                      placeholder="123 Park Avenue"
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      maxLength={300}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Price ($) *</label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                      placeholder="12500000"
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      required min={0}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Type</label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as "sale" | "rent" }))}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    >
                      <option value="sale">For Sale</option>
                      <option value="rent">For Rent</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Bedrooms</label>
                    <input type="number" value={form.beds} onChange={(e) => setForm((f) => ({ ...f, beds: e.target.value }))} min={0} max={50}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Bathrooms</label>
                    <input type="number" value={form.baths} onChange={(e) => setForm((f) => ({ ...f, baths: e.target.value }))} min={0} max={50}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Square Feet</label>
                    <input type="number" value={form.sqft} onChange={(e) => setForm((f) => ({ ...f, sqft: e.target.value }))} min={0}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Description</label>
                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                      placeholder="Describe the property..."
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors resize-none"
                      maxLength={2000}
                    />
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="glass-card rounded-lg p-6">
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">Amenities</h2>
                <div className="flex flex-wrap gap-2">
                  {amenityOptions.map((amenity) => (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      className={`px-3 py-2 rounded-md font-body text-xs transition-all ${
                        selectedAmenities.includes(amenity)
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "bg-secondary text-muted-foreground border border-border hover:border-primary/40"
                      }`}
                    >
                      {selectedAmenities.includes(amenity) && <Plus className="w-3 h-3 inline mr-1 rotate-45" />}
                      {amenity}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all tracking-wide uppercase disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit Property"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AddProperty;
