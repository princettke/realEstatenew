import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Home, Mail, ShieldCheck, Trash2, Check, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingSpinner from "@/components/LoadingSpinner";
import adminService from "@/services/adminService";
import propertyService from "@/services/propertyService";
import { toast } from "@/hooks/use-toast";
import type { User } from "@/services/authService";
import type { PropertyData } from "@/services/propertyService";

type Tab = "overview" | "users" | "properties" | "inquiries";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [stats, setStats] = useState({ totalUsers: 0, totalProperties: 0, totalInquiries: 0, pendingApprovals: 0 });
  const [users, setUsers] = useState<User[]>([]);
  const [properties, setProperties] = useState<PropertyData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminService.getStats().then((r) => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (activeTab === "users") adminService.getUsers().then((r) => setUsers(r.data)).catch(() => {});
    if (activeTab === "properties") adminService.getAllProperties().then((r) => setProperties(r.data)).catch(() => {});
  }, [activeTab]);

  const handleDeleteUser = async (id: string) => {
    try {
      await adminService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u._id !== id));
      toast({ title: "User Deleted" });
    } catch {
      toast({ title: "Error", description: "Failed to delete user.", variant: "destructive" });
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await propertyService.approve(id);
      setProperties((prev) => prev.map((p) => (p._id === id ? { ...p, approved: true } : p)));
      toast({ title: "Property Approved" });
    } catch {
      toast({ title: "Error", description: "Failed to approve.", variant: "destructive" });
    }
  };

  const handleReject = async (id: string) => {
    try {
      await propertyService.reject(id);
      setProperties((prev) => prev.filter((p) => p._id !== id));
      toast({ title: "Property Rejected" });
    } catch {
      toast({ title: "Error", description: "Failed to reject.", variant: "destructive" });
    }
  };

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: ShieldCheck },
    { id: "users", label: "Users", icon: Users },
    { id: "properties", label: "Properties", icon: Home },
    { id: "inquiries", label: "Inquiries", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-28 pb-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3 font-medium">Admin</p>
            <h1 className="font-display text-4xl font-bold text-foreground mb-8">
              Admin <span className="italic text-gradient-gold">Dashboard</span>
            </h1>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-1 mb-8 border-b border-border overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 font-body text-sm whitespace-nowrap transition-all border-b-2 -mb-px ${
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

          {/* Overview */}
          {activeTab === "overview" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Users", value: stats.totalUsers, icon: Users },
                { label: "Total Properties", value: stats.totalProperties, icon: Home },
                { label: "Total Inquiries", value: stats.totalInquiries, icon: Mail },
                { label: "Pending Approvals", value: stats.pendingApprovals, icon: ShieldCheck },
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
            </motion.div>
          )}

          {/* Users */}
          {activeTab === "users" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {users.length === 0 ? (
                <p className="text-center py-16 font-body text-muted-foreground">Connect your backend API to manage users.</p>
              ) : (
                <div className="glass-card rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left px-4 py-3 font-body text-xs text-muted-foreground uppercase tracking-wider">Name</th>
                          <th className="text-left px-4 py-3 font-body text-xs text-muted-foreground uppercase tracking-wider">Email</th>
                          <th className="text-left px-4 py-3 font-body text-xs text-muted-foreground uppercase tracking-wider">Role</th>
                          <th className="text-right px-4 py-3 font-body text-xs text-muted-foreground uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u._id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                            <td className="px-4 py-3 font-body text-sm text-foreground">{u.name}</td>
                            <td className="px-4 py-3 font-body text-sm text-muted-foreground">{u.email}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-0.5 rounded text-xs font-body font-semibold ${u.role === "admin" ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              {u.role !== "admin" && (
                                <button onClick={() => handleDeleteUser(u._id)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded transition-colors" aria-label="Delete user">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Properties */}
          {activeTab === "properties" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {properties.length === 0 ? (
                <p className="text-center py-16 font-body text-muted-foreground">Connect your backend API to manage properties.</p>
              ) : (
                <div className="space-y-3">
                  {properties.map((p) => (
                    <div key={p._id} className="glass-card rounded-lg p-4 flex items-center gap-4">
                      <img src={p.images?.[0]} alt={p.title} className="w-16 h-16 rounded-md object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-sm font-semibold text-foreground truncate">{p.title}</h3>
                        <p className="font-body text-xs text-muted-foreground">{p.location}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-body font-semibold ${p.approved ? "bg-primary/20 text-primary" : "bg-destructive/20 text-destructive"}`}>
                        {p.approved ? "Approved" : "Pending"}
                      </span>
                      {!p.approved && (
                        <div className="flex gap-1">
                          <button onClick={() => handleApprove(p._id)} className="p-1.5 text-primary hover:bg-primary/10 rounded transition-colors" aria-label="Approve">
                            <Check className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleReject(p._id)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded transition-colors" aria-label="Reject">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Inquiries */}
          {activeTab === "inquiries" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-center py-16 font-body text-muted-foreground">Connect your backend API to view inquiries.</p>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
