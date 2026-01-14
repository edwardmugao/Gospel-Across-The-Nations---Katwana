import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const countries = [
  { name: "Kenya", flag: "🇰🇪", churches: "500+", highlight: true },
  { name: "Tanzania", flag: "🇹🇿", churches: "350+" },
  { name: "Uganda", flag: "🇺🇬", churches: "400+" },
  { name: "Rwanda", flag: "🇷🇼", churches: "200+" },
  { name: "Burundi", flag: "🇧🇮", churches: "150+" },
];

const stats = [
  { value: "1,600+", label: "Churches Connected" },
  { value: "50,000+", label: "Active Believers" },
  { value: "10,000+", label: "Verses Shared Daily" },
  { value: "2", label: "Languages Supported" },
];

const RegionsSection = () => {
  return (
    <section id="regions" className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" />
          </pattern>
          <rect width="100" height="100" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Our Reach
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Spreading Across East Africa
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connecting believers and churches across five nations, united in faith and purpose.
          </p>
        </motion.div>

        {/* Countries Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-5xl mx-auto mb-16"
        >
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`relative p-6 rounded-2xl text-center transition-shadow duration-300 ${
                country.highlight
                  ? "bg-gradient-gold text-primary-foreground shadow-glow"
                  : "bg-card border border-border/50 hover:shadow-elevated"
              }`}
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, delay: index * 0.1 + 0.2 }}
                className="text-4xl mb-3 block"
              >
                {country.flag}
              </motion.span>
              <h3 className={`font-serif text-lg font-semibold mb-1 ${
                country.highlight ? "text-primary-foreground" : "text-foreground"
              }`}>
                {country.name}
              </h3>
              <p className={`text-sm ${
                country.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
              }`}>
                {country.churches} Churches
              </p>
              {country.highlight && (
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background flex items-center justify-center">
                  <MapPin className="w-3 h-3 text-primary" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-3xl md:text-4xl font-bold text-gradient-gold mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default RegionsSection;
