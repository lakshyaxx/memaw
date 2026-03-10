import { Link } from "react-router";
import { Github, Twitter, Linkedin, Mail, ArrowRight, Monitor, Code, Search, Blocks, Sparkles, Users, Home, Settings, DollarSign } from "lucide-react";

export function Footer() {
  return (
    <>
      <footer className="bg-[#F6F6F7] py-12 pb-32 md:pb-12">
        {/* Main Footer Content */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Panel - Agency Section (Dark Card) */}
            <div className="lg:col-span-3">
              <div className="bg-[#0A0A0A] text-white rounded-3xl p-8 space-y-6">
                <Link 
                  to="/services" 
                  className="flex items-center justify-between bg-white text-[#0A0A0A] px-6 py-4 rounded-xl text-xl font-semibold hover:bg-[#F6F6F7] transition-colors group"
                >
                  Agency
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <div className="space-y-4">
                  <Link to="/services" className="block text-2xl font-semibold hover:text-[#D4FF00] transition-colors">
                    Services
                  </Link>
                  <Link to="/pricing" className="block text-2xl font-semibold hover:text-[#D4FF00] transition-colors">
                    Pricing
                  </Link>
                  <Link to="/contact" className="block text-2xl font-semibold hover:text-[#D4FF00] transition-colors">
                    Contact
                  </Link>
                </div>
                
                <div className="pt-6 border-t border-[#222222]">
                  <div className="text-lg font-semibold mb-2">{"{NovaWeb"}</div>
                </div>
              </div>
            </div>

            {/* Middle Panels */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Core Services */}
              <div className="bg-white rounded-3xl p-8">
                <div className="text-xs uppercase tracking-widest text-[#6B6B6B] mb-4">CORE SERVICES</div>
                <h3 className="text-xl mb-6 font-semibold text-[#0A0A0A]">All Services</h3>
                <div className="flex flex-col gap-3">
                  <Link to="/services" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors flex items-center gap-2 text-sm">
                    <Monitor className="w-4 h-4" />
                    Design and Strategy
                  </Link>
                  <Link to="/services" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors flex items-center gap-2 text-sm">
                    <Code className="w-4 h-4" />
                    Web Development
                  </Link>
                  <Link to="/services" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors flex items-center gap-2 text-sm">
                    <Search className="w-4 h-4" />
                    SEO, CRO & Growth
                  </Link>
                  <Link to="/services" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors flex items-center gap-2 text-sm">
                    <Blocks className="w-4 h-4" />
                    Business Apps
                  </Link>
                  <Link to="/services" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4" />
                    AI and Automation
                  </Link>
                  <Link to="/services" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4" />
                    Long-Term Relationship
                  </Link>
                </div>
                
                {/* CTA Button */}
                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 bg-[#D4FF00] text-[#0A0A0A] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#E5FF33] transition-all hover:gap-4"
                  >
                    Contact Agency Sales
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* The Work Column */}
              <div className="md:col-span-2">
                <div className="bg-white rounded-3xl p-8">
                  <div className="text-xs uppercase tracking-widest text-[#6B6B6B] mb-4">CLIENT RESULTS</div>
                  <h3 className="text-xl mb-6 font-semibold text-[#0A0A0A]">Success Stories</h3>
                  <div className="flex flex-col gap-3 mb-8">
                    <Link to="/pricing" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors text-sm">
                      Featured Project
                    </Link>
                    <Link to="/contact" className="text-[#0A0A0A] hover:text-[#6B6B6B] transition-colors text-sm">
                      Get Started
                    </Link>
                  </div>
                  
                  {/* Portfolio Preview Images */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-[4/3] bg-[#0A0A0A] rounded-xl overflow-hidden flex items-center justify-center">
                      <span className="text-white text-xs">Rhode State Design</span>
                    </div>
                    <div className="aspect-[4/3] bg-[#F6F6F7] rounded-xl overflow-hidden border border-[#E5E5E5] flex items-center justify-center">
                      <span className="text-[#0A0A0A] text-xs">Prismatic</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#6B6B6B] text-sm">
              Reliable since 2016
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Navigation - Mobile Only */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center md:hidden px-6">
        <div className="bg-[#3A3A3A] rounded-full px-4 py-3 shadow-2xl flex items-center gap-2">
          <Link
            to="/"
            className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-[#4A4A4A] transition-all"
            title="Home"
          >
            <Home className="w-5 h-5" />
          </Link>
          
          <Link
            to="/services"
            className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-[#4A4A4A] transition-all"
            title="Services"
          >
            <Settings className="w-5 h-5" />
          </Link>
          
          <Link
            to="/pricing"
            className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-[#4A4A4A] transition-all"
            title="Pricing"
          >
            <DollarSign className="w-5 h-5" />
          </Link>
          
          <Link
            to="/contact"
            className="w-12 h-12 bg-[#00D4FF] rounded-full flex items-center justify-center text-[#0A0A0A] hover:bg-[#33DDFF] transition-all"
            title="Contact"
          >
            <Mail className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </>
  );
}