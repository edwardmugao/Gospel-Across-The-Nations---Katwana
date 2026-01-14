import { motion } from "framer-motion";
import { 
  MessageCircle, 
  Calendar, 
  Video, 
  MapPin, 
  FileText, 
  Sparkles,
  Bell,
  Church
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Church Chat",
    description: "Real-time messaging like WhatsApp. Connect one-on-one or in groups with fellow believers.",
  },
  {
    icon: Calendar,
    title: "Events & Booking",
    description: "Schedule church services, seminars, conferences. Book sermons and church visits.",
  },
  {
    icon: Video,
    title: "Zoom Integration",
    description: "Schedule and host virtual meetings. Perfect for remote Bible studies and prayer sessions.",
  },
  {
    icon: MapPin,
    title: "Church Directory",
    description: "Interactive map showing churches across East Africa. Find and connect with nearby congregations.",
  },
  {
    icon: FileText,
    title: "Notes & Sermons",
    description: "Create, save, and share sermons, notes, and announcements. Rich text editing included.",
  },
  {
    icon: Sparkles,
    title: "AI Assistant",
    description: "Powered by AI to help with sermon preparation, verse explanations, and translations.",
  },
  {
    icon: Bell,
    title: "Announcements",
    description: "Keep your congregation informed with church-wide or public announcements.",
  },
  {
    icon: Church,
    title: "Order of Service",
    description: "Create and share your church's order of service. Keep everyone on the same page.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4 },
  },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Everything You Need
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Powerful Ministry Tools
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From live Bible typing to church communication, we've built everything your ministry needs to thrive in the digital age.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ 
                y: -3, 
                borderColor: "hsl(38 85% 45% / 0.3)",
                transition: { duration: 0.2 } 
              }}
              className="group p-6 rounded-xl bg-background border border-border/50 transition-shadow duration-300 hover:shadow-soft"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
              >
                <feature.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
