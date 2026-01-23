import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, List, ArrowUpRight } from 'lucide-react';

interface UpdateItem {
  id: number;
  title: string;
  category: string;
  date: string;
  content: string;
}

const updates: UpdateItem[] = [
  { id: 1, category: "SHOP", title: "Digital Asset Marketplace", date: "Coming Q3 2026", content: "We are curating over 500+ automation scripts and UI kits for the official launch." },
  { id: 2, category: "LEARN", title: "Learning Portal Architecture", date: "In Progress", content: "The bespoke learning space is being built on a peer-to-peer knowledge sharing model." },
  { id: 3, category: "SYSTEM", title: "V2 Infrastructure Upgrade", date: "Live Now", content: "Moved to high-performance edge servers to ensure 99.9% uptime for all member tools." }
];

const Updates: React.FC = () => {
  const [view, setView] = useState<'card' | 'list'>('card');

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black text-white">THE LOG</h2>
          <p className="text-gray-300 mt-2 font-mono">HUSTLE_HUT_UPDATES_V1.0.4</p>
        </div>
        
        {/* Toggle Switch */}
        <div className="flex bg-neutral-900 border border-neutral-800 p-1 rounded-xl">
          <button 
            onClick={() => setView('card')}
            className={`p-2 rounded-lg transition-all ${view === 'card' ? 'bg-amber-500 text-black' : 'text-neutral-500 hover:text-white'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button 
            onClick={() => setView('list')}
            className={`p-2 rounded-lg transition-all ${view === 'list' ? 'bg-amber-500 text-black' : 'text-neutral-500 hover:text-white'}`}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      <motion.div 
        layout
        className={view === 'card' ? "grid md:grid-cols-3 gap-6" : "space-y-4"}
      >
        <AnimatePresence mode="popLayout">
          {updates.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`bg-neutral-900/60 border border-neutral-800 p-6 rounded-2xl group transition-all hover:border-neutral-600 ${
                view === 'list' ? 'flex flex-col md:flex-row items-center justify-between gap-4' : ''
              }`}
            >
              <div className={view === 'list' ? 'flex items-center gap-6 flex-1' : ''}>
                <span className="text-amber-500 font-mono text-xs font-bold tracking-widest">{item.category}</span>
                <h4 className="text-xl font-bold text-white mt-2 group-hover:text-amber-500 transition-colors">
                  {item.title}
                </h4>
                {view === 'list' && <p className="text-neutral-500 text-sm hidden md:block flex-1 ml-10">{item.content}</p>}
              </div>
              
              <div className={`flex items-center justify-between mt-4 ${view === 'list' ? 'mt-0 gap-8' : ''}`}>
                <span className="text-neutral-300 font-mono text-xs uppercase">{item.date}</span>
                <ArrowUpRight size={18} className="text-neutral-700 group-hover:text-amber-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              {view === 'card' && <p className="text-neutral-300 text-sm mt-4 leading-relaxed">{item.content}</p>}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Updates;