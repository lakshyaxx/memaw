import { motion } from "motion/react";
import { Link } from "react-router";
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  MessageCircle,
  Calendar,
  Zap
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};

export function PricingPage() {
  return (
    <div className="bg-white pt-32">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-white to-[#F6F6F7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              className="text-sm tracking-widest uppercase mb-6 inline-flex items-center gap-2 px-4 py-2 bg-[#D4FF00]/20 border border-[#D4FF00] rounded-full"
            >
              <Sparkles className="w-4 h-4" style={{ color: "#0A0A0A" }} />
              <span className="text-[#0A0A0A]">Pricing</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl tracking-tight mb-8">
              Custom Pricing
              <br />
              <span className="text-[#6B6B6B]">For Your Project</span>
            </h1>

            <p className="text-xl md:text-2xl text-[#6B6B6B] mb-12">
              Every project is unique. We provide tailored pricing based on your specific needs, scope, and timeline.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Custom Pricing Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
              Why Custom Pricing?
            </h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              We believe in transparency and fairness. Instead of fixed packages, we create custom proposals based on what you actually need.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: MessageCircle,
                title: "No Hidden Costs",
                description: "Clear, transparent pricing with detailed breakdowns of every aspect of your project."
              },
              {
                icon: Calendar,
                title: "Flexible Timelines",
                description: "We work with your schedule and budget to deliver the best possible results."
              },
              {
                icon: Zap,
                title: "Pay For Value",
                description: "Only pay for services you need. No unnecessary features or bloated packages."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#F6F6F7] rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-[#D4FF00] rounded-2xl flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-[#0A0A0A]" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What Influences Pricing Section */}
      <section className="py-32 bg-[#F6F6F7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
              What Influences Pricing?
            </h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Several factors determine the investment for your project
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                title: "Project Scope",
                items: [
                  "Number of pages and features",
                  "Design complexity",
                  "Custom functionality requirements",
                  "Third-party integrations"
                ]
              },
              {
                title: "Timeline & Resources",
                items: [
                  "Project urgency and deadlines",
                  "Team size required",
                  "Research and discovery phase",
                  "Post-launch support needs"
                ]
              },
              {
                title: "Technical Requirements",
                items: [
                  "Development technology stack",
                  "Performance optimization needs",
                  "Security requirements",
                  "Scalability considerations"
                ]
              },
              {
                title: "Ongoing Services",
                items: [
                  "Maintenance and updates",
                  "Content management",
                  "SEO and marketing support",
                  "Analytics and reporting"
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-8"
              >
                <h3 className="text-2xl font-semibold mb-6 text-[#0A0A0A]">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[#6B6B6B]">
                      <CheckCircle2 className="w-5 h-5 text-[#D4FF00] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
              How It Works
            </h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Our simple process to get you a custom quote
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              {
                number: "01",
                title: "Initial Contact",
                description: "Reach out through our contact form or schedule a call"
              },
              {
                number: "02",
                title: "Discovery Call",
                description: "We discuss your project goals, requirements, and timeline"
              },
              {
                number: "03",
                title: "Custom Proposal",
                description: "Receive a detailed proposal with transparent pricing"
              },
              {
                number: "04",
                title: "Let's Build",
                description: "Once approved, we start bringing your vision to life"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="text-6xl font-light mb-6 text-[#D4FF00]">
                  {step.number}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#F6F6F7]">
        <motion.div
          {...fadeInUp}
          className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8">
            Ready to Discuss
            <br />
            Your Project?
          </h2>
          <p className="text-xl text-[#6B6B6B] mb-12 max-w-2xl mx-auto">
            Let's create something amazing together. Get in touch for a free consultation and custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#D4FF00] text-[#0A0A0A] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#E5FF33] transition-all inline-flex items-center justify-center gap-2"
            >
              Get Your Custom Quote
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/services"
              className="border-2 border-[#111111] text-[#111111] px-8 py-4 rounded-full text-lg hover:bg-white transition-colors inline-flex items-center justify-center"
            >
              View Our Services
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
