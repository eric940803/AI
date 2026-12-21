import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessModal({ isOpen, packetHash, onReset }) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-surface-container-lowest/95 backdrop-blur-2xl rounded-xl flex flex-col items-center justify-center p-6 text-center z-30 font-mono border border-primary-container/40">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-primary-container mb-4 shadow-[0_0_25px_rgba(0,245,255,0.5)] border border-primary-container/30">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <span className="text-xs text-secondary font-bold tracking-widest">
        [訊息已成功送出]
      </span>

      <h3 className="font-headline text-2xl text-primary font-bold mt-1 mb-2">
        感謝您的來信！
      </h3>

      <p className="font-body text-sm text-on-surface-variant max-w-md mb-6 leading-relaxed">
        我們已收到您的聯絡訊息，將於 24 小時內透過您填寫的電子郵件回覆。
      </p>

      <div className="bg-surface-container-high/80 px-4 py-2 rounded text-xs text-primary mb-6 border border-primary-container/20">
        案件編號：<span className="font-bold text-primary-container">{packetHash}</span>
      </div>

      <button
        onClick={onReset}
        className="hud-bracket px-6 py-2.5 bg-surface-container-highest hover:bg-primary-container hover:text-on-primary text-on-surface text-xs rounded transition-all cursor-pointer font-bold border border-primary-container/30"
      >
        返回填寫新訊息
      </button>
    </div>
  );
}
