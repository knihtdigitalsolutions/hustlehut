import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-amber-500/30 bg-gray-500/10 text-gray-400 text-sm font-medium">
            The Future of Hustling
          </span>
          <h1 className="mt-8 text-6xl md:text-8xl font-bold tracking-tight">
            Level Up Your <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-400 to-amber-600">Hustle.</span>
          </h1>
          <p className="mt-6 text-lg text-neutral-300 max-w-2xl mx-auto">
            Hustle Hut is the ultimate Launchpad for entrepreneurs. We provide the tools, 
            the community, and the tech—so you can focus on the growth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all flex items-center gap-2">
              Explore Shop <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
              Join Learning Portal
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;