import React from 'react';
import { Award, BookOpen, CheckCircle2, TrendingUp } from 'lucide-react';

const StudentDashboard: React.FC = () => {
  return (
    <div className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Stats */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl text-center">
            <div className="w-20 h-20 bg-amber-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-black font-black text-2xl">JD</span>
            </div>
            <h2 className="text-white font-bold text-xl">Hustler #402</h2>
            <p className="text-neutral-500 text-sm font-mono">Rank: Survivalist</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl">
            <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-neutral-500">Stability Progress</h3>
            <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-[45%]" />
            </div>
            <p className="text-neutral-400 text-[10px] mt-2 font-mono">45% to Growth Rank</p>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <BookOpen className="text-amber-500" /> My Active Hustles
            </h2>
            
            {/* Active Course Progress */}
            <div className="flex items-center justify-between p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neutral-800 rounded-xl flex items-center justify-center text-amber-500">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">Financial Survival Framework</h4>
                  <p className="text-neutral-500 text-xs">Module 3 of 8 • Setting up the Buffer</p>
                </div>
              </div>
              <button className="px-6 py-2 bg-amber-500 text-black font-bold rounded-lg text-sm hover:bg-amber-400 transition-all">
                RESUME
              </button>
            </div>
          </div>

          {/* Earned Milestones */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl flex items-center gap-4">
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-2xl">
                <Award size={32} />
              </div>
              <div>
                <h4 className="text-white font-bold uppercase tracking-tight">Stability Anchor</h4>
                <p className="text-neutral-500 text-xs">Unlocked for saving first 1M</p>
              </div>
              <CheckCircle2 className="ml-auto text-green-500" size={24} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;