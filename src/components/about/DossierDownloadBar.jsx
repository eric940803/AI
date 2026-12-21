import React, { useState } from 'react';
import { FileText, Download, Check, Send } from 'lucide-react';

export default function DossierDownloadBar() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = (e) => {
    e.preventDefault();
    setDownloaded(true);
    const blob = new Blob([
      "鄭丞竣｜創意視覺作品集簡介 (2026)\n" +
      "================================================\n" +
      "姓名：鄭丞竣\n" +
      "學歷：國立虎尾科技大學多媒體設計系\n" +
      "領域：手繪彩繪、鉛筆素描、向量數位插畫、平面與海報設計\n" +
      "自我介紹：平時熱愛嘗試不同媒材與風格的視覺創作，從基礎鉛筆素描、高彩度壓克力與粉彩彩繪，到向量漸層網格與實驗字體海報設計，持續累積兼具美感與故事性的多媒體作品。\n" +
      "收錄作品（共 9 件 / 4 大分類）：\n" +
      "  [平面設計] NATIONAL 實驗字體海報、球體視覺識別標誌\n" +
      "  [數位插畫] 雙鶴律動（漸變線條）、雙枝梅花、紅蘋果\n" +
      "  [手繪彩繪] 暗夜燭光、游魚與林（印象派）、躍貓（野獸派）\n" +
      "  [素描]     玻璃瓶靜物（鉛筆素描）\n" +
      "常用工具：Adobe Illustrator、Adobe Photoshop、壓克力／粉彩／素描鉛筆\n" +
      "聯絡信箱：eric097895@gmail.com\n"
    ], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '鄭丞竣_作品集簡介_2026.txt';
    a.click();
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setDownloaded(false);
    }, 3000);
  };

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      const topOffset = contactElem.offsetTop - 70;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gradient-to-r from-surface-container via-surface-container-high to-surface-container p-4 sm:p-6 rounded-xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-outline-variant/30 font-mono">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.4)] shrink-0">
          <FileText className="w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-base sm:text-lg text-primary font-bold">
            作品集文字簡介下載
          </span>
          <span className="text-[10px] sm:text-xs text-on-surface-variant">
            包含四大分類清單、媒材工具與聯絡方式（2026 版）
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          onClick={handleDownload}
          className="hud-bracket w-full sm:w-auto px-6 py-2.5 bg-primary-container hover:bg-primary-fixed text-on-primary text-xs tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all font-bold cursor-pointer"
        >
          {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
          <span>{downloaded ? '已開始下載！' : '下載簡介檔案'}</span>
        </button>

        <button
          onClick={scrollToContact}
          className="hud-bracket px-4 py-2.5 bg-surface-container-highest hover:bg-secondary-container text-primary hover:text-secondary-fixed text-xs flex items-center justify-center transition-all border border-outline-variant/40 cursor-pointer"
          title="前往聯絡表單"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
