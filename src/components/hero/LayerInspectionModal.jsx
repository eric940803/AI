import React from 'react';
import { X, Layers, CheckCircle2 } from 'lucide-react';

export default function LayerInspectionModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const passes = [
    { name: "圖層 00：純黑背景與版面基準網格", type: "背景", depth: "100%" },
    { name: "圖層 01：星形與不規則多邊形骨架路徑", type: "向量骨架", depth: "95%" },
    { name: "圖層 02：青藍色漸變線條混合（Blend）群組", type: "漸變線條", depth: "90%" },
    { name: "圖層 03：桃紅與洋紅交錯發光曲線層", type: "色彩疊加", depth: "92%" },
    { name: "圖層 04：高斯模糊與柔光景深光暈", type: "後製光效", depth: "80%" },
    { name: "圖層 05：右側直式標題與長單字實驗排印", type: "字體設計", depth: "100%" },
    { name: "圖層 06：右下角個人幾何標誌落款", type: "視覺識別", depth: "100%" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/85 backdrop-blur-xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-surface-container border border-primary-container/40 rounded-xl shadow-[0_0_50px_rgba(0,245,255,0.25)] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-surface-container-high border-b border-surface-container-highest flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-primary-container/20 text-primary-container rounded">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-mono text-sm text-primary font-bold tracking-wider">
                圖層結構檢視 // NATIONAL 實驗字體海報
              </h3>
              <p className="font-mono text-[10px] text-on-surface-variant">
                共 64 個有效圖層 • Illustrator + Photoshop 混合完稿
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container cursor-pointer"
            aria-label="關閉圖層檢視"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
            <div className="p-2.5 bg-surface-container-low rounded border border-outline-variant/30 flex flex-col">
              <span className="text-outline">圖層總數</span>
              <span className="text-primary font-bold text-sm">64 層</span>
            </div>
            <div className="p-2.5 bg-surface-container-low rounded border border-outline-variant/30 flex flex-col">
              <span className="text-outline">原始尺寸</span>
              <span className="text-secondary font-bold text-sm">1414×2000</span>
            </div>
            <div className="p-2.5 bg-surface-container-low rounded border border-outline-variant/30 flex flex-col">
              <span className="text-outline">主要工具</span>
              <span className="text-primary-container font-bold text-sm">Ai / Ps</span>
            </div>
            <div className="p-2.5 bg-surface-container-low rounded border border-outline-variant/30 flex flex-col">
              <span className="text-outline">創作耗時</span>
              <span className="text-secondary-fixed font-bold text-sm">16 小時</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <span className="font-mono text-xs text-primary font-semibold tracking-wider">
              主要製作圖層拆解：
            </span>
            <div className="flex flex-col divide-y divide-surface-container-high border border-surface-container-high rounded-lg overflow-hidden">
              {passes.map((pass, idx) => (
                <div key={idx} className="p-3 bg-surface-container-low flex items-center justify-between font-mono text-xs gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-primary-container shrink-0" />
                    <span className="text-on-surface truncate">{pass.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 bg-surface-container-high text-primary-fixed-dim text-[10px] rounded">
                      {pass.type}
                    </span>
                    <span className="text-outline text-[11px] hidden sm:inline">{pass.depth}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-surface-container-lowest border-t border-surface-container-high flex items-center justify-between font-mono text-xs">
          <span className="text-outline">狀態：完稿已歸檔</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-primary-container hover:bg-primary-fixed text-on-primary font-bold rounded transition-colors cursor-pointer"
          >
            關閉視窗
          </button>
        </div>
      </div>
    </div>
  );
}
