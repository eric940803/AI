import React, { useState, useEffect } from 'react';
import { Terminal, ArrowRight, X } from 'lucide-react';
import { ARTWORKS } from '../../data/artworks';

export default function CommandPalette({ isOpen, onClose, onSelectArtwork }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const scrollToSection = (id) => {
    onClose(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.offsetTop - 70;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  const commands = [
    { id: 'sec-hero', category: '頁面導覽', label: '前往 // 01 首頁主視覺', action: () => scrollToSection('hero') },
    { id: 'sec-works', category: '頁面導覽', label: '前往 // 02 精選作品集', action: () => scrollToSection('works') },
    { id: 'sec-about', category: '頁面導覽', label: '前往 // 03 關於創作者', action: () => scrollToSection('about') },
    { id: 'sec-contact', category: '頁面導覽', label: '前往 // 04 聯絡與合作', action: () => scrollToSection('contact') },
    ...ARTWORKS.map((art) => ({
      id: `art-${art.id}`,
      category: `作品典藏・${art.categoryLabel}`,
      label: `開啟作品 // ${art.title}`,
      action: () => {
        onClose(false);
        onSelectArtwork(art.id);
      }
    }))
  ];

  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-surface-container-lowest/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(false);
      }}
    >
      <div className="w-full max-w-2xl bg-surface-container border border-primary-container/40 rounded-lg shadow-[0_0_40px_rgba(0,245,255,0.25)] overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-surface-container-high border-b border-surface-container-highest">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary-container animate-pulse" />
            <span className="font-mono text-xs text-primary font-bold tracking-wider">
              快速指令面板 // 搜尋作品與頁面
            </span>
          </div>
          <button
            onClick={() => onClose(false)}
            className="text-on-surface-variant hover:text-primary transition-colors p-1 cursor-pointer"
            aria-label="關閉搜尋面板"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="flex items-center px-4 py-3 bg-surface-container-low border-b border-surface-container-high">
          <span className="font-mono text-sm text-primary-container mr-2">&gt;</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="輸入關鍵字搜尋頁面、分類或作品名稱（例如：素描、梅花、海報）..."
            className="w-full bg-transparent text-primary font-mono text-sm outline-none placeholder:text-outline-variant"
            autoFocus
          />
          <kbd className="px-2 py-0.5 bg-surface-container text-primary-fixed-dim text-[10px] font-mono rounded border border-outline-variant">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-surface-container-high/40">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full text-left px-3 py-2.5 rounded hover:bg-surface-container-high hover:text-primary transition-colors flex items-center justify-between group cursor-pointer"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] text-primary-container tracking-wider font-semibold">
                    [{item.category}]
                  </span>
                  <span className="font-mono text-xs text-on-surface group-hover:text-primary">
                    {item.label}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-outline group-hover:text-primary-container transition-transform group-hover:translate-x-1" />
              </button>
            ))
          ) : (
            <div className="p-6 text-center font-mono text-xs text-on-surface-variant">
              找不到符合條件的頁面或作品。
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-surface-container-lowest/90 border-t border-surface-container-high flex items-center justify-between font-mono text-[10px] text-outline">
          <span>操作提示：點擊項目跳轉或按 ESC 關閉</span>
          <span className="text-primary-fixed-dim">狀態：就緒</span>
        </div>
      </div>
    </div>
  );
}
