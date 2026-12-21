import React from 'react';

export default function ContactHeader() {
  return (
    <div className="flex flex-col gap-4 mb-8">
      {/* Subtle Top Line Markers */}
      <div className="flex items-center justify-between font-mono text-xs text-outline-variant pb-2 border-b border-surface-container-high">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 bg-primary-container shadow-[0_0_6px_#00f5ff]" />
          <span className="text-primary font-bold">通訊頻道 // 加密連線就緒</span>
          <span className="text-surface-variant">//</span>
          <span className="text-on-surface-variant">台灣・雲林虎尾</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>狀態：接受委託與合作</span>
          <span className="text-primary-fixed-dim">預計回覆：24 小時內</span>
        </div>
      </div>

      {/* Section Title Unit */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 font-mono">
          <span className="px-2.5 py-0.5 bg-surface-container-high text-primary-fixed text-xs rounded hud-bracket border border-primary-container/30">
            模組 // 04
          </span>
          <span className="text-xs text-secondary tracking-widest font-bold">
            [連線就緒]
          </span>
        </div>
        <h2 className="font-headline text-3xl sm:text-4xl text-primary tracking-tight font-bold">
          04 // 聯絡與合作洽詢
        </h2>
        <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
          無論是手繪作品展示、向量插畫繪製、平面海報設計或品牌標誌合作，都歡迎透過以下管道或表單聯繫。
        </p>
      </div>
    </div>
  );
}
