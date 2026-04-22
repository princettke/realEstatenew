import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Heart, Plus, LogOut, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { properties as mockProperties, formatPrice } from "@/data/properties";

type Tab = "overview" | "listings" | "favorites";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "listings", label: "My Listings", icon: Home },
    { id: "favorites", label: "Favorites", icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-28 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col md:flex-row md:items-center justify-between mb-10">
            <div>
              <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3 font-medium">Dashboard</p>
              <h1 className="font-display text-4xl font-bold text-foreground">
                Welcome, <span className="italic text-gradient-gold">{user?.name || "User"}</span>
              </h1>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Link
                to="/add-property"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm hover:bg-primary/90 transition-all tracking-wide uppercase"
              >
                <Plus className="w-4 h-4" /> Add Property
              </Link>
              <button
                onClick={logout}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 font-body text-sm rounded-sm transition-all"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-1 mb-8 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 font-body text-sm transition-all border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "My Listings", value: "0", icon: Home },
                  { label: "Favorites", value: "0", icon: Heart },
                  { label: "Inquiries Received", value: "0", icon: User },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <stat.icon className="w-5 h-5 text-primary" />
                      </div>
                      <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                    </div>
                    <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Profile Card */}
              <div className="glass-card rounded-lg p-6">
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">Profile</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-sm">
                  <div>
                    <p className="text-muted-foreground">Name</p>
                    <p className="text-foreground font-medium">{user?.name || "—"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium">{user?.email || "—"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Role</p>
                    <p className="text-foreground font-medium capitalize">{user?.role || "user"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Member Since</p>
                    <p className="text-foreground font-medium">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "listings" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <Home className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="font-body text-muted-foreground mb-4">No listings yet. Connect your backend API to see your properties.</p>
              <Link to="/add-property" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm hover:bg-primary/90 tracking-wide uppercase">
                <Plus className="w-4 h-4" /> Add Your First Property
              </Link>
            </motion.div>
          )}

          {activeTab === "favorites" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockProperties.slice(0, 3).map((p) => (
                  <Link key={p.id} to={`/property/${p.id}`} className="glass-card rounded-lg overflow-hidden gold-border-hover group">
                    <div className="h-40 overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                      <p className="font-body text-sm text-muted-foreground">{p.location}</p>
                      <p className="font-display text-lg font-bold text-primary mt-2">{formatPrice(p.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
