import React from 'react';
import { Search } from 'lucide-react';
import type { HustleLevel } from '../../types/learning';

const CourseFilter: React.FC = () => {
  const categories: HustleLevel[] = ['Foundational', 'Survival', 'Growth', 'Stability'];

  return (
    <div className="mb-12 space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        {/* Search Bar */}
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600" size={20} />
          <input 
            type="text" 
            placeholder="Search for a skill or path..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-amber-500 outline-none transition-all"
          />
        </div>

        {/* Level Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 w-full no-scrollbar">
          {categories.map(cat => (
            <button 
              key={cat}
              className="whitespace-nowrap px-6 py-3 rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-400 font-bold text-sm hover:border-amber-500 hover:text-white transition-all"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseFilter;