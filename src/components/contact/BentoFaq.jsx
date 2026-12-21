import React from 'react';
import { PenTool, FileCheck, Layers } from 'lucide-react';

export default function BentoFaq() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-6 border-t border-surface-container-high">
      <div className="bg-surface-container-low/70 p-5 rounded-xl flex flex-col gap-2 shadow-md border border-outline-variant/30">
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold">
          <PenTool className="w-4 h-4 text-primary-container" />
          <span>製作時程參考</span>
        </div>
        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          單件向量插畫或海報設計約需 5–10 個工作天，包含草圖確認、配色提案與細節完稿階段。
        </p>
      </div>

      <div className="bg-surface-container-low/70 p-5 rounded-xl flex flex-col gap-2 shadow-md border border-outline-variant/30">
        <div className="flex items-center gap-2 text-secondary font-mono text-xs font-bold">
          <FileCheck className="w-4 h-4 text-secondary-fixed-dim" />
          <span>授權與合作方式</span>
        </div>
        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          支援商業授權、專案專屬使用與非獨家授權等模式，並可依專案需求提供合作協議書。
        </p>
      </div>

      <div className="bg-surface-container-low/70 p-5 rounded-xl flex flex-col gap-2 shadow-md border border-outline-variant/30">
        <div className="flex items-center gap-2 text-primary-fixed-dim font-mono text-xs font-bold">
          <Layers className="w-4 h-4 text-primary-container" />
          <span>交付檔案格式</span>
        </div>
        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          可依需求提供 AI 向量原始檔、分層 PSD、高解析 PNG／JPG 數位檔，以及印刷用 CMYK 格式。
        </p>
      </div>
    </div>
  );
}
