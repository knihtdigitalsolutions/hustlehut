import React from 'react';
import { motion } from 'framer-motion';
import { Users2, Globe, Scale, Coins } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
  span?: string;
  tag: string;
}

const features: Feature[] = [
  {
    tag: "How We Do It",
    title: "Collaborative Ecosystem",
    description: "We pool global talent and resources to build high-end infrastructure, sharing the costs so you don't have to carry the burden alone.",
    icon: Users2,
    span: "md:col-span-2",
  },
  {
    tag: "Why We Do It",
    title: "Fair Ground Initiative",
    description: "The digital economy shouldn't be gated by high entry costs. We're leveling the field for every hustler.",
    icon: Scale,
    span: "md:col-span-1",
  },
  {
    tag: "The Benefit",
    title: "Lowest Market Rates",
    description: "Access premium tools, hosting, and automation at rates usually reserved for enterprise-level firms.",
    icon: Coins,
    span: "md:col-span-1",
  },
  {
    tag: "Infrastructure",
    title: "Global Scalability",
    description: "Our solutions are built to grow with you. From your first sale to your first million, the Hut handles the load.",
    icon: Globe,
    span: "md:col-span-2",
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className={`${f.span} group p-8 bg-neutral-900/40 border border-neutral-800 rounded-3xl hover:border-amber-500/50 transition-all backdrop-blur-sm`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-2xl group-hover:bg-amber-500 transition-colors">
                <f.icon className="text-amber-500 group-hover:text-black" size={28} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 border border-neutral-800 px-3 py-1 rounded-full">
                {f.tag}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{f.title}</h3>
            <p className="text-neutral-400 leading-relaxed font-medium">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;