import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, BookOpen, Mail, Menu, X } from 'lucide-react';
import { NavLink } from './other/UiParts';
import HustleHutLogo from '/hustle-hut-logo-white-bg.png'
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-4 md:px-10 bg-gray-900/70 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center backdrop-blur-xl bg-neutral-950/80 p-4 md:px-8 rounded-2xl border border-neutral-800 shadow-2xl">
        
        {/* Logo Section - Automatically Adjustable */}
        <div className="relative flex items-center gap-2 group cursor-pointer">
            <Link to='/home' className="bg-transparent z-10 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                <img src={HustleHutLogo} className="h-20 w-20 rounded-md" alt="Hustle Hut logo" />
            </Link>
            <div className="absolute inset-0 bg-gray-200/70 blur-xl group-hover:bg-amber-500/80 transition-all rounded-full" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          <NavLink icon={ShoppingBag} label="Shop" comingSoon linkTo='/shop'/>
          <NavLink icon={BookOpen} label="Learning" comingSoon linkTo='/learning'/>
          <NavLink icon={Mail} label="Contact" linkTo='/contact-us'/>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-4 right-4 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4 md:hidden shadow-2xl"
          >
            <NavLink icon={ShoppingBag} label="Shop" comingSoon onClick={() => setIsOpen(false)} linkTo='/shop'/>
            <NavLink icon={BookOpen} label="Learning" comingSoon onClick={() => setIsOpen(false)}linkTo='/learning'/>
            <NavLink icon={Mail} label="Contact" onClick={() => setIsOpen(false)} linkTo='/contact-us'/>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;