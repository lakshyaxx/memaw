import { motion } from "motion/react";
import { Link } from "react-router";
import { AnimatedProjectsWall } from "../components/animated-projects-wall";
import { MorphingText } from "../components/morphing-text";
import { MagneticButton } from "../components/magnetic-button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ScrollReveal } from "../components/scroll-reveal";
import { TextReveal } from "../components/text-reveal";
import { PremiumCard } from "../components/premium-card";
import { 
  Code, 
  Rocket, 
  TrendingUp, 
  Search, 
  Palette, 
  Zap,
  ArrowRight,
  Sparkles,
  Blocks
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

export function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white">
        <AnimatedProjectsWall />
        
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="text-sm tracking-widest uppercase mb-6 inline-flex items-center gap-2 px-4 py-2 bg-[#D4FF00]/20 border border-[#D4FF00] rounded-full"
            >
              <Sparkles className="w-4 h-4" style={{ color: "#0A0A0A" }} />
              <span className="text-[#0A0A0A]">NovaWeb</span>
            </motion.div>
            
            <h1 className="text-7xl md:text-8xl lg:text-9xl tracking-tight mb-8">
              <MorphingText
                words={["Design.", "Build.", "Scale.", "Launch.", "Grow."]}
                className="block"
              />
            </h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-[#6B6B6B] max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              We build{" "}
              <span className="font-semibold text-[#0A0A0A]">
                modern digital experiences
              </span>{" "}
              for startups and technology companies.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <MagneticButton>
                <Link
                  to="/contact"
                  className="bg-[#D4FF00] text-[#0A0A0A] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#E5FF33] transition-all inline-flex items-center justify-center gap-2"
                >
                  Start a Project
                  <ArrowRight size={20} />
                </Link>
              </MagneticButton>
              
              <MagneticButton>
                <Link
                  to="/services"
                  className="border-2 border-[#111111] text-[#111111] px-8 py-4 rounded-full text-lg hover:bg-[#F6F6F7] transition-colors inline-flex items-center justify-center"
                >
                  Explore Services
                </Link>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-[#6B6B6B] rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Transform Your Brand Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tight mb-4">
              Transform your brand
            </h2>
            <p className="text-5xl md:text-6xl lg:text-7xl tracking-tight text-[#9B9B9B]">
              with a better website
            </p>
          </motion.div>

          {/* Company Logos */}
          <motion.div 
            {...fadeInUp}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-20 opacity-60"
          >
            <div className="text-xl font-semibold text-[#0A0A0A]">Dropbox Sign</div>
            <div className="text-xl font-bold text-[#0A0A0A]">Webflow</div>
            <div className="text-xl font-bold text-[#0A0A0A]">Dropbox</div>
            <div className="text-xl font-bold text-[#0A0A0A]">BLUE CROSS</div>
            <div className="text-xl font-bold text-[#0A0A0A]">AURA</div>
            <div className="text-xl font-bold text-[#0A0A0A]">Vanta</div>
            <div className="text-xl font-bold text-[#0A0A0A]">GitHub</div>
          </motion.div>

          {/* Service Cards Grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Palette,
                title: "Design & Strategy",
                description: "Design your website strategically to convert more customers",
              },
              {
                icon: Code,
                title: "Web Development",
                description: "Develop scalable and maintainable websites with Webflow",
              },
              {
                icon: Search,
                title: "SEO, CRO & Growth",
                description: "Drive more people to your website with a strong SEO strategy",
              },
              {
                icon: Blocks,
                title: "Business Apps",
                description: "Build company-critical business applications in Webflow",
              },
              {
                icon: Sparkles,
                title: "AI and Automation",
                description: "Enhance your business process with AI and automation",
              },
              {
                icon: Zap,
                title: "Long-Term Relationship",
                description: "Pay-as-you-go maintenance service for your Webflow project",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#F6F6F7] rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="mb-6">
                  <service.icon className="w-8 h-8 text-[#0A0A0A]" />
                </div>
                <h3 className="text-2xl mb-4 font-semibold">{service.title}</h3>
                <p className="text-[#6B6B6B] mb-6">{service.description}</p>
                <Link to="/contact">
                  <button className="w-12 h-12 bg-[#D4FF00] rounded-lg flex items-center justify-center hover:bg-[#E5FF33] transition-colors group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="w-5 h-5 text-[#0A0A0A]" />
                  </button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-32 bg-[#F6F6F7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
              Our Capabilities
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[
              {
                icon: Code,
                title: "Build Websites",
                description:
                  "Modern, performant websites built with the latest technologies and best practices.",
              },
              {
                icon: Rocket,
                title: "Launch Products",
                description:
                  "Full-stack product development from concept to launch, designed for scale.",
              },
              {
                icon: TrendingUp,
                title: "Scale Growth",
                description:
                  "Strategic growth marketing campaigns that drive measurable results.",
              },
            ].map((capability, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-[#D4FF00] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <capability.icon className="w-8 h-8 text-[#0A0A0A]" />
                </div>
                <h3 className="text-2xl mb-4">{capability.title}</h3>
                <p className="text-[#6B6B6B]">{capability.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Agile Process Section */}
      <section className="py-32 bg-[#0A0A0A] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight uppercase">
              An Agile Process Built<br />To Scale With Your Needs
            </h2>
          </motion.div>

          {/* Process Grid - Staggered Layout */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              {
                number: "01",
                title: "Discover",
                description: "Objectives, constraints, and context come into focus. Frame the opportunity.",
              },
              {
                number: "02",
                title: "Assess",
                description: "User behaviors and environment are studied closely. Build real empathy.",
              },
              {
                number: "03",
                title: "Create",
                description: "Ideas are explored through flows and prototypes. Shape the direction.",
              },
              {
                number: "04",
                title: "Define",
                description: "Through research, we tease out unmet user needs. Define the problem.",
              },
              {
                number: "05",
                title: "Validate",
                description: "Concepts are pressure-tested with users and data. De-risk early.",
              },
              {
                number: "06",
                title: "Make",
                description: "Designs are translated into scalable systems. Deliver with confidence.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#1A1A1A] rounded-2xl p-8 hover:bg-[#222222] transition-all duration-300 border border-[#2A2A2A]"
                style={{
                  marginTop: index % 2 === 1 ? '4rem' : '0',
                }}
              >
                <div className="text-5xl font-light mb-6 text-[#D4FF00]">
                  {step.number}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-[#9B9B9B] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
              What Clients Say
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              {
                quote:
                  "NovaWeb transformed our vision into a stunning digital product. Their attention to detail and technical expertise is unmatched.",
                author: "Sarah Chen",
                role: "CEO, TechStart",
                image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjgwNTU1NXww&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                quote:
                  "Working with NovaWeb was a game-changer. They delivered a world-class product that exceeded our expectations.",
                author: "Michael Rodriguez",
                role: "Founder, GrowthLabs",
                image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjgwNTU1NXww&ixlib=rb-4.1.0&q=80&w=1080",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#F6F6F7] p-8 rounded-2xl"
              >
                <p className="text-xl mb-6 text-[#6B6B6B]">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-sm text-[#6B6B6B]">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 bg-[#0A0A0A] text-white overflow-hidden">
        <motion.div
          {...fadeInUp}
          className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 text-center"
        >
          <h2 className="text-5xl md:text-7xl tracking-tight mb-6">
            Let's Build Something<br />Incredible
          </h2>
          <p className="text-xl text-[#6B6B6B] mb-12 max-w-2xl mx-auto">
            Ready to transform your vision into a modern digital experience?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#111111] px-8 py-4 rounded-full text-lg hover:bg-[#F6F6F7] transition-colors inline-flex items-center justify-center gap-2"
            >
              Start a Project
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center"
            >
              Book a Call
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}