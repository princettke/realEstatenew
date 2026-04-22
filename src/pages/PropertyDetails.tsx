import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, Heart, ArrowLeft, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImageGallery from "@/components/ImageGallery";
import MapPlaceholder from "@/components/MapPlaceholder";
import WhatsAppButton from "@/components/WhatsAppButton";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useProperties } from "@/context/PropertyContext";
import propertyService, { type PropertyData } from "@/services/propertyService";
import inquiryService from "@/services/inquiryService";
import { properties as mockProperties, formatPrice } from "@/data/properties";
import { toast } from "@/hooks/use-toast";

const defaultAmenities = [
  "Swimming Pool", "Home Theater", "Wine Cellar", "Smart Home System",
  "Private Gym", "Rooftop Terrace", "Heated Floors", "Concierge Service",
];

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { favorites, toggleFavorite } = useProperties();
  const [property, setProperty] = useState<PropertyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [inquiryForm, setInquiryForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  // Try API first, fall back to mock
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    propertyService
      .getById(id)
      .then((row) => {
        if (!row) throw new Error("not found");
        setProperty({
          _id: row.id,
          title: row.title,
          description: row.description,
          location: row.location,
          address: row.address,
          price: Number(row.price),
          type: row.type,
          beds: row.beds,
          baths: row.baths,
          sqft: row.sqft,
          images: row.images,
          amenities: row.amenities,
          featured: row.featured,
          approved: row.approved,
          tag: row.tag ?? undefined,
          owner: { _id: row.owner_id, name: "Aurum Estates", email: "hello@aurumestates.com" },
          createdAt: row.created_at,
        } as PropertyData);
      })
      .catch(() => {
        // Fallback to mock data
        const mock = mockProperties.find((p) => p.id === id);
        if (mock) {
          setProperty({
            _id: mock.id,
            title: mock.title,
            description: `Experience luxury living at ${mock.title} in the heart of ${mock.location}. This exquisite property offers unparalleled elegance with premium finishes, spacious living areas, and breathtaking views.`,
            location: mock.location,
            address: mock.location,
            price: mock.price,
            type: mock.type === "sale" ? "sale" : "rent",
            beds: mock.beds,
            baths: mock.baths,
            sqft: mock.sqft,
            images: [mock.image],
            amenities: defaultAmenities,
            featured: mock.featured,
            approved: true,
            tag: mock.tag,
            owner: { _id: "1", name: "Aurum Estates", email: "hello@aurumestates.com" },
            createdAt: new Date().toISOString(),
          } as PropertyData);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    if (!inquiryForm.name.trim() || !inquiryForm.email.trim() || !inquiryForm.message.trim()) {
      toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      await inquiryService.create({ propertyId: id, ...inquiryForm });
      toast({ title: "Inquiry Sent!", description: "The agent will contact you shortly." });
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast({ title: "Note", description: "Connect your backend API to enable inquiries. Form data logged.", variant: "destructive" });
      console.log("Inquiry data:", { propertyId: id, ...inquiryForm });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28"><LoadingSpinner size="lg" text="Loading property..." /></div>
    </div>
  );

  if (!property) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 text-center">
        <p className="font-body text-lg text-muted-foreground">Property not found.</p>
        <Link to="/properties" className="text-primary hover:underline font-body text-sm mt-4 inline-block">
          ← Back to listings
        </Link>
      </div>
    </div>
  );

  const isFav = favorites.has(property._id);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppButton phone="+18885550199" message={`Hi! I'm interested in ${property.title}`} />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Back link */}
          <Link to="/properties" className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to listings
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              <ImageGallery images={property.images} title={property.title} />

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {property.tag && (
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground font-body text-xs font-semibold tracking-wider uppercase rounded-sm mb-3">
                        {property.tag}
                      </span>
                    )}
                    <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{property.title}</h1>
                    <div className="flex items-center gap-1 text-muted-foreground mt-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-body text-sm">{property.location}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFavorite(property._id)}
                    className={`p-3 rounded-full border transition-all ${isFav ? "bg-primary/10 border-primary text-primary" : "border-border text-muted-foreground hover:text-primary hover:border-primary/40"}`}
                    aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                  >
                    <Heart className={`w-5 h-5 ${isFav ? "fill-primary" : ""}`} />
                  </button>
                </div>

                <p className="font-display text-3xl font-bold text-primary mt-4">
                  {formatPrice(property.price)}
                  {property.type === "rent" && <span className="font-body text-sm text-muted-foreground font-normal">/month</span>}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-6 mt-6 py-4 border-y border-border">
                  <div className="flex items-center gap-2 text-foreground">
                    <Bed className="w-5 h-5 text-primary" />
                    <span className="font-body text-sm">{property.beds} Bedrooms</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Bath className="w-5 h-5 text-primary" />
                    <span className="font-body text-sm">{property.baths} Bathrooms</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Maximize className="w-5 h-5 text-primary" />
                    <span className="font-body text-sm">{property.sqft.toLocaleString()} sqft</span>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-8">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3">Description</h2>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                {/* Amenities */}
                {property.amenities?.length > 0 && (
                  <div className="mt-8">
                    <h2 className="font-display text-xl font-semibold text-foreground mb-4">Amenities</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {property.amenities.map((a) => (
                        <div key={a} className="flex items-center gap-2 py-2">
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span className="font-body text-sm text-muted-foreground">{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Map */}
                <div className="mt-8">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-4">Location</h2>
                  <MapPlaceholder address={property.address || property.location} lat={property.lat} lng={property.lng} />
                </div>
              </motion.div>
            </div>

            {/* Sidebar — Contact Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="glass-card rounded-lg p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">Inquire About This Property</h3>
                  <p className="font-body text-xs text-muted-foreground mb-5">
                    Contact: {property.owner?.name || "Aurum Estates"}
                  </p>
                  <form onSubmit={handleInquiry} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      required
                      maxLength={100}
                    />
                    <input
                      type="email"
                      placeholder="Email Address *"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      required
                      maxLength={255}
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm((f) => ({ ...f, phone: e.target.value }))}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors"
                      maxLength={20}
                    />
                    <textarea
                      placeholder="Your Message *"
                      rows={4}
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-3 font-body text-sm text-foreground outline-none focus:border-primary/40 transition-colors resize-none"
                      required
                      maxLength={1000}
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-md hover:bg-primary/90 transition-all tracking-wide uppercase disabled:opacity-50"
                    >
                      {submitting ? "Sending..." : "Send Inquiry"}
                    </button>
                  </form>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetails;
