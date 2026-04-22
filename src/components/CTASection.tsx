import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative glass-card rounded-2xl p-12 md:p-20 text-center overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Begin Your Journey
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 max-w-2xl mx-auto leading-tight">
              Your <span className="italic text-gradient-gold">Perfect Home</span> Awaits
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-lg mx-auto mb-10 leading-relaxed">
              Let our experts guide you through every step of finding and acquiring your dream property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm hover:bg-primary/90 transition-all duration-300 tracking-wide uppercase group"
              >
                Schedule Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/properties"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-body text-sm font-semibold rounded-sm hover:border-primary/40 transition-all duration-300 tracking-wide uppercase"
              >
                Browse All Listings
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
