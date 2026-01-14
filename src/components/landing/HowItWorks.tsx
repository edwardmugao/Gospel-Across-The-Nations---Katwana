import { motion } from "framer-motion";
import { BookOpen, Globe, Share2, Users } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Type a Verse",
    description: "Start typing any Bible verse and watch it appear live, word by word. Our intelligent system helps you find the right scripture.",
    color: "bg-gold-500",
  },
  {
    icon: Globe,
    title: "Choose Language",
    description: "Select your preferred Bible version (NKJV, NLT, NSV) and language (English or Kiswahili) to reach your audience.",
    color: "bg-burgundy-600",
  },
  {
    icon: Share2,
    title: "Share Instantly",
    description: "Share verses, sermons, and announcements via WhatsApp, email, or directly within your church community.",
    color: "bg-earth-500",
  },
  {
    icon: Users,
    title: "Connect Churches",
    description: "Join a network of believers across East Africa. Collaborate, communicate, and grow together in faith.",
    color: "bg-gold-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-gradient-hero">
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
            Simple & Powerful
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to start spreading the Gospel across East Africa
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-elevated transition-shadow duration-300 border border-border/50"
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{index + 1}</span>
              </div>

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
                className={`w-14 h-14 rounded-xl ${step.color} flex items-center justify-center mb-5 shadow-soft`}
              >
                <step.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
