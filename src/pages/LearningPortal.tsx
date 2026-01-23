import React from 'react';
import { motion } from 'framer-motion';
import CourseCard from '../components/courseparts/CourseCard';
import CourseFilter from '../components/courseparts/CourseFilter';
import { HUSTLE_COURSES } from '../assets/constants';
import { ShieldCheck, Users, Zap } from 'lucide-react';
import { StatItem } from '../components/StatItem';

const LearningPortal: React.FC = () => {
  return (
    // Adjusted padding: pt-24 for mobile, py-32 for desktop to clear the fixed navbar
    <div className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Header Section */}
      <header className="mb-10 md:mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mt-20 text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter mb-4 leading-[0.9]">
            LEARNING <br className="block md:hidden" />
            <span className="text-amber-500">PORTAL</span>
          </h1>
          <p className="text-neutral-400 text-sm md:text-base max-w-xl font-medium leading-relaxed">
            Premium hustle intelligence designed for stability. All foundational courses are 
            priced at a flat <span className="text-amber-500 font-bold underline decoration-neutral-700 underline-offset-4">UGX 5,000</span>.
          </p>
        </motion.div>

        {/* Responsive Quick Stats Bar */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 border-y border-neutral-800/50 py-6">
          <StatItem icon={<ShieldCheck size={18}/>} label="Verified" sub="Stability Paths" />
          <StatItem icon={<Zap size={18}/>} label="5,000" sub="Flat Rate Cost" />
          <div className="hidden md:block">
            <StatItem icon={<Users size={18}/>} label="Community" sub="Active Hustlers" />
          </div>
        </div>
      </header>

      {/* Filter Section - Ensure this component has horizontal scroll on mobile */}
      <div className="mb-10">
        <CourseFilter />
      </div>

      {/* Main Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {HUSTLE_COURSES.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <CourseCard course={course} />
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State / Coming Soon Footer */}
      <div className="mt-20 text-center py-12 border border-dashed border-neutral-800 rounded-3xl">
        <p className="text-neutral-600 font-mono text-sm uppercase tracking-widest">
          More curricula being validated for stability...
        </p>
      </div>
    </div>
  );
};

export default LearningPortal;