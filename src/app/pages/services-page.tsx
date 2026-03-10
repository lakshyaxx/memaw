import { motion } from "motion/react";
import { Link } from "react-router";
import { 
  Palette, 
  Code, 
  Search, 
  Blocks, 
  Sparkles, 
  Zap,
  ArrowRight,
  CheckCircle2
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

export function ServicesPage() {
  const services = [
    {
      icon: Palette,
      title: "Design & Strategy",
      description: "Design your website strategically to convert more customers",
      features: [
        "User Research & Analysis",
        "Brand Identity Design",
        "UX/UI Design System",
        "Wireframing & Prototyping",
        "Design Strategy Consulting"
      ]
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Develop scalable and maintainable websites with Webflow",
      features: [
        "Custom Webflow Development",
        "React & Next.js Applications",
        "Performance Optimization",
        "Third-party Integrations",
        "Progressive Web Apps"
      ]
    },
    {
      icon: Search,
      title: "SEO, CRO & Growth",
      description: "Drive more people to your website with a strong SEO strategy",
      features: [
        "Technical SEO Audit",
        "On-page Optimization",
        "Conversion Rate Optimization",
        "Growth Strategy Planning",
        "Analytics & Reporting"
      ]
    },
    {
      icon: Blocks,
      title: "Business Apps",
      description: "Build company-critical business applications in Webflow",
      features: [
        "Custom Web Applications",
        "CRM & Database Solutions",
        "Workflow Automation",
        "Admin Dashboards",
        "API Development"
      ]
    },
    {
      icon: Sparkles,
      title: "AI and Automation",
      description: "Enhance your business process with AI and automation",
      features: [
        "AI Integration Services",
        "Process Automation",
        "Chatbot Development",
        "Machine Learning Solutions",
        "Intelligent Analytics"
      ]
    },
    {
      icon: Zap,
      title: "Long-Term Relationship",
      description: "Pay-as-you-go maintenance service for your Webflow project",
      features: [
        "Ongoing Website Maintenance",
        "Content Updates",
        "Performance Monitoring",
        "Security Updates",
        "Priority Support"
      ]
    }
  ];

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
              <span className="text-[#0A0A0A]">Our Services</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl tracking-tight mb-8">
              Services That Drive
              <br />
              <span className="text-[#6B6B6B]">Growth</span>
            </h1>

            <p className="text-xl md:text-2xl text-[#6B6B6B] mb-12">
              Comprehensive solutions to transform your digital presence and accelerate your business growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#F6F6F7] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4FF00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="mb-6">
                    <service.icon className="w-10 h-10 text-[#0A0A0A]" />
                  </div>
                  
                  <h3 className="text-2xl mb-4 font-semibold text-[#0A0A0A]">
                    {service.title}
                  </h3>
                  
                  <p className="text-[#6B6B6B] mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-[#6B6B6B]">
                        <CheckCircle2 className="w-4 h-4 text-[#D4FF00] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact">
                    <button className="w-12 h-12 bg-[#D4FF00] rounded-lg flex items-center justify-center hover:bg-[#E5FF33] transition-all group-hover:scale-110 duration-300 shadow-lg">
                      <ArrowRight className="w-5 h-5 text-[#0A0A0A]" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Overview Section */}
      <section className="py-32 bg-[#0A0A0A] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6">
              How We Work
            </h2>
            <p className="text-xl text-[#9B9B9B] max-w-2xl mx-auto">
              Our proven process ensures exceptional results for every project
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
                title: "Discovery",
                description: "Understanding your goals, challenges, and target audience"
              },
              {
                number: "02",
                title: "Strategy",
                description: "Creating a roadmap tailored to your business objectives"
              },
              {
                number: "03",
                title: "Execution",
                description: "Building with precision and attention to detail"
              },
              {
                number: "04",
                title: "Launch & Support",
                description: "Delivering results and providing ongoing optimization"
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
                <p className="text-[#9B9B9B] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 bg-[#F6F6F7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl tracking-tight mb-6">
              Why Choose NovaWeb
            </h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              We combine technical excellence with strategic thinking to deliver exceptional results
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
                title: "Expert Team",
                description: "Seasoned professionals with deep expertise in modern web technologies and design",
                stat: "15+ Years"
              },
              {
                title: "Proven Results",
                description: "Track record of delivering high-performing solutions that drive business growth",
                stat: "200+ Projects"
              },
              {
                title: "Full Support",
                description: "Dedicated ongoing support and maintenance to ensure your success",
                stat: "24/7 Available"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-8 text-center"
              >
                <div className="text-5xl font-bold text-[#D4FF00] mb-4">
                  {item.stat}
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

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <motion.div
          {...fadeInUp}
          className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-[#6B6B6B] mb-12 max-w-2xl mx-auto">
            Let's discuss how we can help transform your digital presence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#D4FF00] text-[#0A0A0A] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#E5FF33] transition-all inline-flex items-center justify-center gap-2"
            >
              Start a Project
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/pricing"
              className="border-2 border-[#111111] text-[#111111] px-8 py-4 rounded-full text-lg hover:bg-[#F6F6F7] transition-colors inline-flex items-center justify-center"
            >
              View Pricing
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}