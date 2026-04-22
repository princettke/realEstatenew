import { Shield, Award, Headphones, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Shield,
    title: "Trusted & Verified",
    description: "Every listing is personally vetted by our team of luxury real estate experts.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized as the leading luxury brokerage for five consecutive years.",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge",
    description: "Dedicated support team available around the clock for your every need.",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    description: "Data-driven analysis to help you make the most informed investment decisions.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3 font-medium">
            Why Aurum
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            The <span className="italic text-gradient-gold">Gold Standard</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-card rounded-lg border border-border gold-border-hover text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
