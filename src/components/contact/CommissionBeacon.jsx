import React from 'react';

export default function CommissionBeacon() {
  return (
    <div className="bg-surface-container-low/85 backdrop-blur-xl p-5 rounded-xl shadow-xl relative overflow-hidden border border-outline-variant/30">
      <div className="flex items-center justify-between mb-3 font-mono">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-container" />
          </span>
          <span className="text-xs text-primary tracking-wider font-bold">
            目前接案狀態
          </span>
        </div>
        <span className="text-[10px] bg-surface-container-high px-2 py-0.5 text-secondary rounded border border-secondary/30">
          開放洽詢中
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <div className="font-headline text-base sm:text-lg text-on-surface font-semibold">
          歡迎洽詢插畫、海報與平面設計
        </div>
        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          承接向量插畫繪製、活動海報編排、品牌識別標誌設計與各類跨媒材視覺合作專案。
        </p>
      </div>

      {/* Capacity Segmented HUD Meter */}
      <div className="mt-4 pt-3 bg-surface-container-lowest/60 p-3 rounded border border-outline-variant/20 font-mono">
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="text-outline text-[11px]">目前排程名額</span>
          <span className="text-primary font-bold">剩餘 2 / 6 個檔期</span>
        </div>
        <div className="grid grid-cols-6 gap-1.5 h-2">
          <div className="bg-primary-container rounded-xs shadow-[0_0_8px_rgba(0,245,255,0.6)]" />
          <div className="bg-primary-container rounded-xs shadow-[0_0_8px_rgba(0,245,255,0.6)]" />
          <div className="bg-primary-container rounded-xs shadow-[0_0_8px_rgba(0,245,255,0.6)]" />
          <div className="bg-primary-container rounded-xs shadow-[0_0_8px_rgba(0,245,255,0.6)]" />
          <div className="bg-surface-container-highest rounded-xs" />
          <div className="bg-surface-container-highest rounded-xs" />
        </div>
      </div>
    </div>
  );
}
