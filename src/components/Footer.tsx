import React from 'react';
import { Rocket, Github, Twitter, Instagram, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-neutral-900/30 backdrop-blur-sm border-t border-neutral-900 pt-20 pb-10 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-amber-500 p-2 rounded-lg">
                <Rocket size={24} className="text-black" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase">Hustle Hut</span>
            </div>
            <p className="text-neutral-500 max-w-sm font-medium leading-relaxed">
              Empowering the next generation of digital entrepreneurs through collaborative infrastructure and fair access to premium solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-neutral-500 font-medium">
              <li className="hover:text-amber-500 cursor-pointer transition-colors">Digital Shop</li>
              <li className="hover:text-amber-500 cursor-pointer transition-colors">Learning Space</li>
              <li className="hover:text-amber-500 cursor-pointer transition-colors">Affiliate Program</li>
              <li className="hover:text-amber-500 cursor-pointer transition-colors">Contact Support</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Connect</h4>
            <div className="flex gap-4">
              {[Twitter, Instagram, Github].map((Icon, idx) => (
                <div key={idx} className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400 hover:text-amber-500 hover:border-amber-500 transition-all cursor-pointer">
                  <Icon size={20} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-neutral-900 gap-6">
          <p className="text-neutral-500 text-sm font-mono tracking-tight">
            © 2026 HUSTLE HUT DEVELOPMENT / ALL_RIGHTS_RESERVED
          </p>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-neutral-500 text-xs font-mono uppercase tracking-widest">System Operational</span>
            </div>
            <button 
              onClick={scrollToTop}
              className="group bg-neutral-900 p-3 rounded-full border border-neutral-800 hover:border-amber-500 transition-all"
            >
              <ArrowUp size={20} className="text-neutral-500 group-hover:text-amber-500" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;