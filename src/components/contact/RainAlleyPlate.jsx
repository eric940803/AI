import React from 'react';

export default function RainAlleyPlate() {
  return (
    <div className="relative w-full h-52 rounded-xl overflow-hidden shadow-lg group border border-outline-variant/30 bg-black">
      <img
        alt="暗夜燭光（粉彩／壓克力）"
        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105 bg-white"
        src="/images/candle-painting.jpg"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent pointer-events-none" />
      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between font-mono text-xs">
        <div>
          <span className="text-secondary font-bold block text-[11px]">精選作品意象</span>
          <span className="text-on-surface text-[11px] font-semibold">暗夜燭光（手繪彩繪）</span>
        </div>
        <span className="px-2 py-0.5 bg-surface-container-highest/90 backdrop-blur-md text-primary-fixed rounded text-[10px] border border-primary-container/20">
          光影寫生
        </span>
      </div>
    </div>
  );
}
