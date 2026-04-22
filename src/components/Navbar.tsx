import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Search, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast({ title: "Signed out", description: "You have been logged out." });
    navigate("/");
  };

  const navItems = [
    { label: "Buy", href: "/properties?type=sale" },
    { label: "Rent", href: "/properties?type=rent" },
    { label: "Sell", href: "/add-property" },
    { label: "About", href: "/#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/40">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight">
          <span className="text-gradient-gold">AURUM</span>
          <span className="text-foreground/60 font-light ml-1">Estates</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="text-sm font-body font-medium text-muted-foreground hover:text-primary transition-colors duration-300 tracking-wide uppercase"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate("/properties")}
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          {user ? (
            <>
              <Link
                to={user.role === "admin" ? "/admin" : "/dashboard"}
                className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm hover:bg-primary/90 transition-all duration-300 tracking-wide uppercase"
              >
                <User className="w-4 h-4" />
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 border border-border text-foreground font-body text-sm font-semibold rounded-sm hover:bg-secondary transition-all duration-300 tracking-wide uppercase"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm hover:bg-primary/90 transition-all duration-300 tracking-wide uppercase"
            >
              Sign In
            </Link>
          )}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card border-t border-border/40"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-base font-body text-muted-foreground hover:text-primary transition-colors py-2 tracking-wide uppercase"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {user ? (
                <>
                  <Link
                    to={user.role === "admin" ? "/admin" : "/dashboard"}
                    className="mt-2 px-5 py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm tracking-wide uppercase text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { setIsOpen(false); handleLogout(); }}
                    className="px-5 py-3 border border-border text-foreground font-body text-sm font-semibold rounded-sm tracking-wide uppercase"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="mt-2 px-5 py-3 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm tracking-wide uppercase text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
