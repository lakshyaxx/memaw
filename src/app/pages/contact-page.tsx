import { motion } from "motion/react";
import { Mail, MapPin, Clock, Send, Phone } from "lucide-react";
import { useState } from "react";
import { PremiumInput } from "../components/premium-input";
import { ScrollReveal } from "../components/scroll-reveal";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! We'll get back to you soon.");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white pt-32">
      {/* Hero Section */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="text-sm tracking-widest uppercase mb-6 inline-flex items-center gap-2 px-4 py-2 bg-[#D4FF00]/20 border border-[#D4FF00] rounded-full">
              <span className="text-[#0A0A0A]">Get in Touch</span>
            </div>
            <h1 className="text-6xl md:text-7xl tracking-tight mb-8">
              Contact Us
            </h1>
            <p className="text-xl text-[#6B6B6B]">
              Ready to start your project? Let's talk about how we can help
              bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl tracking-tight mb-8">
                Send us a message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <PremiumInput
                  label="Your Name"
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />

                <PremiumInput
                  label="Email Address"
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />

                <PremiumInput
                  label="Company"
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                />

                <PremiumInput
                  label="Project Details"
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  textarea
                  rows={6}
                />

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#D4FF00] text-[#0A0A0A] py-4 rounded-full text-lg font-semibold hover:bg-[#E5FF33] transition-colors flex items-center justify-center gap-2 group"
                >
                  <span>Send Message</span>
                  <Send
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl tracking-tight mb-8">
                  Let's connect
                </h2>
                <p className="text-lg text-[#6B6B6B] mb-12">
                  We're here to answer any questions and discuss how we can work
                  together to bring your digital vision to life.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#D4FF00] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[#0A0A0A]" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Email</h3>
                      <a
                        href="mailto:lakshyay900@gmail.com"
                        className="text-[#6B6B6B] hover:text-[#111111] transition-colors"
                      >
                        lakshyay900@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#D4FF00] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#0A0A0A]" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Location</h3>
                      <p className="text-[#6B6B6B]">
                        Noida, Uttar Pradesh
                        <br />
                        India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#D4FF00] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[#0A0A0A]" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Phone</h3>
                      <div className="space-y-1">
                        <a
                          href="tel:+919871355973"
                          className="block text-[#6B6B6B] hover:text-[#111111] transition-colors"
                        >
                          +91 9871355973
                        </a>
                        <a
                          href="tel:+918130128374"
                          className="block text-[#6B6B6B] hover:text-[#111111] transition-colors"
                        >
                          +91 8130128374
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#D4FF00] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#0A0A0A]" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-2">Response Time</h3>
                      <p className="text-[#6B6B6B]">
                        We typically respond within 24 hours on business days
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#F6F6F7] p-8 rounded-2xl">
                <h3 className="text-2xl mb-4">Prefer to schedule a call?</h3>
                <p className="text-[#6B6B6B] mb-6">
                  Book a free 30-minute consultation to discuss your project in
                  detail.
                </p>
                <button className="bg-[#111111] text-white px-6 py-3 rounded-full hover:bg-[#222222] transition-colors">
                  Schedule a Call
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="bg-[#F6F6F7] rounded-2xl h-96 flex items-center justify-center"
          >
            <div className="text-center">
              <MapPin className="w-16 h-16 text-[#6B6B6B] mx-auto mb-4" />
              <p className="text-[#6B6B6B]">
                Noida, Uttar Pradesh, India
                <br />
                Serving clients worldwide
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}