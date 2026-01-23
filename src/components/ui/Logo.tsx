import { Hammer } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <div className="relative">
        {/* Animated Amber Glow behind logo icon */}
        <div className="absolute inset-0 bg-amber-500/20 blur-xl group-hover:bg-amber-500/40 transition-all rounded-full" />
        <Hammer className="text-amber-500 relative z-10 w-6 h-6 md:w-8 md:h-8 transition-transform group-hover:rotate-12" />
      </div>
      
      <div className="flex flex-col leading-none">
        <span className="text-xl md:text-2xl font-black tracking-tighter text-white">
          HUSTLE<span className="text-amber-500">HUT</span>
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
          Development
        </span>
      </div>
    </div>
  );
};

export default Logo;