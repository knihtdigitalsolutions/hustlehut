import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, TrendingUp, Zap } from 'lucide-react';
import type { Course } from '../../types/learning';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden group hover:border-amber-500/50 transition-all flex flex-col h-full"
    >
      {/* Visual Header */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-neutral-950/60 group-hover:bg-neutral-950/20 transition-all" />
        
        {/* Positive Tag */}
        <div className="absolute top-4 left-4">
          <span className="flex items-center gap-1.5 bg-amber-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
            <ShieldCheck size={12} /> {course.level}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-white mb-2 leading-tight">
          {course.title}
        </h3>
        <p className="text-neutral-500 text-sm mb-6 line-clamp-2">
          {course.description}
        </p>

        {/* Stability & Intensity Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800">
            <div className="flex items-center gap-2 text-amber-500 mb-1">
              <Zap size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Intensity</span>
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`h-1 w-full rounded-full ${i < course.amberRating ? 'bg-amber-500' : 'bg-neutral-800'}`} />
              ))}
            </div>
          </div>

          <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800">
            <div className="flex items-center gap-2 text-green-500 mb-1">
              <TrendingUp size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Stability</span>
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`h-1 w-full rounded-full ${i < course.impactScore ? 'bg-green-500' : 'bg-neutral-800'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Milestones Preview */}
        <div className="mb-6 space-y-2">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">Expected Outcomes</span>
          {course.milestones.slice(0, 2).map((m) => (
            <div key={m.id} className="flex items-center gap-2 text-xs text-neutral-400">
              <Target size={12} className="text-amber-500" />
              <span>{m.label}</span>
            </div>
          ))}
        </div>

        <button className="w-full mt-auto py-3 bg-neutral-800 hover:bg-amber-500 hover:text-black text-white font-bold rounded-xl transition-all uppercase tracking-widest text-xs">
          Access Curriculum
        </button>
      </div>
    </motion.div>
  );
};

export default CourseCard;