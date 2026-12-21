import React from 'react';
import { Monitor } from 'lucide-react';

export default function TopTelemetryStrip() {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-16 py-3 flex flex-wrap items-center justify-between gap-3 bg-surface-container-lowest border-y border-surface-container-high font-mono text-xs">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-ping" />
          <span className="text-primary tracking-widest font-bold">
            作品資料庫：已同步完成
          </span>
        </div>
        <span className="text-outline-variant">/</span>
        <span className="text-on-surface-variant">分類：4 大類別</span>
        <span className="text-outline-variant hidden sm:inline">/</span>
        <span className="text-secondary hidden sm:inline">
          收錄總數：9 件完整作品
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <span>顯示模式：</span>
          <span className="text-primary font-bold">完整比例檢視</span>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-on-surface-variant">
          <Monitor className="w-3.5 h-3.5 text-primary-fixed-dim" />
          <span>點擊卡片：</span>
          <span className="text-primary-fixed-dim">開啟詳細介紹與放大檢視</span>
        </div>
      </div>
    </div>
  );
}
