import React, { useState } from 'react';
import { Camera, Layers, Palette } from 'lucide-react';
import LayerInspectionModal from './LayerInspectionModal';

export default function HeroViewport() {
  const [inspectModalOpen, setInspectModalOpen] = useState(false);

  return (
    <>
      <div className="lg:col-span-5 flex flex-col gap-3 relative">
        {/* Artwork Terminal Card Frame */}
        <div className="relative bg-surface-container-low rounded-xl overflow-hidden shadow-2xl p-2 group border border-outline-variant/30">
          {/* Viewport Header HUD Bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-surface-container-lowest/90 rounded-t-lg mb-2 border-b border-surface-container-high font-mono">
            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
              <Camera className="w-4 h-4 text-primary-container" />
              <span>主視覺展框 // 精選代表作</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary-fixed text-[10px]">
                平面設計
              </span>
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse shadow-[0_0_6px_#00f5ff]" />
            </div>
          </div>

          {/* Master Illustration Frame with Overlay Elements */}
          <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-lg overflow-hidden bg-black">
            <img
              alt="NATIONAL 實驗字體海報"
              className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
              src="/images/national-poster.jpg"
            />

            {/* Tactical Corner Bracket Markers */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-primary-container pointer-events-none opacity-80" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-primary-container pointer-events-none opacity-80" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-primary-container pointer-events-none opacity-80" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-primary-container pointer-events-none opacity-80" />

            {/* Floating Micro HUD Badges on Top of Art */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none font-mono">
              <div className="px-2.5 py-1 bg-surface-container-lowest/85 backdrop-blur-md rounded text-xs text-primary flex items-center gap-1.5 shadow-md border border-primary-container/20">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <span>精選海報 // 2024</span>
              </div>
              <div className="px-2 py-0.5 bg-surface-container-lowest/70 backdrop-blur-md rounded text-[10px] text-secondary-fixed flex items-center gap-1 border border-secondary/20">
                <span>向量漸變與實驗字體</span>
              </div>
            </div>

            {/* Interactive Layer Inspection / Metadata Pill (Bottom Over Art) */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 p-3 bg-surface-container-lowest/90 backdrop-blur-lg rounded-lg shadow-xl border border-primary-container/20">
              <div className="flex flex-col min-w-0 font-mono">
                <span className="text-xs text-primary font-bold truncate">NATIONAL 實驗字體海報</span>
                <span className="text-[10px] text-outline truncate">圖層深度：64 層 • 1414×2000 px</span>
              </div>
              <button
                onClick={() => setInspectModalOpen(true)}
                className="px-3 py-1.5 bg-surface-container-high hover:bg-primary-container hover:text-on-primary text-primary-fixed-dim rounded font-mono text-xs flex items-center gap-1.5 transition-colors duration-200 shrink-0 border border-primary-container/30 cursor-pointer shadow-sm"
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline font-bold">檢視圖層</span>
              </button>
            </div>
          </div>

          {/* Viewport Telemetry Footer Bar */}
          <div className="flex items-center justify-between px-3 pt-2 text-outline font-mono text-[11px]">
            <span className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-primary" />
              <span>色彩空間：sRGB / CMYK 印刷兼容</span>
            </span>
            <span className="text-primary-fixed-dim">狀態：就緒</span>
          </div>
        </div>
      </div>

      <LayerInspectionModal
        isOpen={inspectModalOpen}
        onClose={() => setInspectModalOpen(false)}
      />
    </>
  );
}
