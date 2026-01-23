// Internal Helper for Responsive Stats
export const StatItem = ({ icon, label, sub }: { icon: React.ReactNode, label: string, sub: string }) => (
  <div className="flex items-center gap-3">
    <div className="text-amber-500 bg-amber-500/10 p-2 rounded-lg hidden sm:block">
      {icon}
    </div>
    <div>
      <div className="text-white font-black text-lg md:text-xl leading-none uppercase">{label}</div>
      <div className="text-neutral-500 text-[10px] md:text-xs font-mono uppercase tracking-tighter mt-1">{sub}</div>
    </div>
  </div>
);