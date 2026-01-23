import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Bell, ArrowLeft, Package, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
// import { Link } from 'react-router-dom'; // Assuming you use React Router

const Shop: React.FC = () => {
  return (
    <div className="min-h-screen rounded-lg mt-30 mb-10 bg-neutral-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-amber-500/10 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full text-center relative z-10"
      >
        <div className="inline-flex p-4 rounded-3xl bg-neutral-900 border border-neutral-800 mb-8">
          <ShoppingCart size={40} className="text-amber-500" />
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
          THE <span className="text-amber-500">HUSTLE</span> SHOP
        </h1>
        
        <p className="text-neutral-400 text-lg md:text-xl mb-12 font-medium leading-relaxed">
          The warehouse is currently being stocked. We're gathering the world's most 
          effective digital assets, scripts, and templates to fuel your business.
        </p>

        {/* Feature Teasers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-2xl flex items-center gap-3">
            <Package className="text-amber-500" size={20} />
            <span className="text-white font-bold text-sm">500+ Premium Assets</span>
          </div>
          <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-2xl flex items-center gap-3">
            <Sparkles className="text-amber-500" size={20} />
            <span className="text-white font-bold text-sm">Exclusive Member Pricing</span>
          </div>
        </div>

        {/* Waitlist Form */}
        <div className="bg-neutral-900 border border-neutral-800 p-2 rounded-2xl flex flex-col md:flex-row gap-2 shadow-2xl">
          <input 
            type="email" 
            placeholder="Enter your email for early access" 
            className="flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-neutral-600"
          />
          <button className="bg-amber-500 text-black font-black px-8 py-3 rounded-xl hover:bg-amber-400 transition-all flex items-center justify-center gap-2">
            JOIN WAITLIST <Bell size={18} fill="black" />
          </button>
        </div>

        <Link to='/'className="mt-12 text-neutral-500 hover:text-white transition-colors flex items-center gap-2 mx-auto font-bold uppercase tracking-widest text-sm">
          <ArrowLeft size={16} /> Back to Hub
        </Link>
      </motion.div>

      {/* Background Matrix-style decoration */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-8 opacity-20 select-none pointer-events-none">
        {['INVENTORY', 'LOGISTICS', 'MARKET', 'STRATEGY'].map(text => (
          <span key={text} className="text-white font-mono text-xs tracking-[0.5em]">{text}</span>
        ))}
      </div>
    </div>
  );
};

export default Shop;