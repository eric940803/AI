import React from 'react';
import { Eye, ArrowRight } from 'lucide-react';

export default function ArtworkCard({ artwork, onOpenModal }) {
  return (
    <article
      className="flex flex-col bg-surface-container-low rounded-xl overflow-hidden shadow-xl hover:shadow-[0_0_24px_rgba(0,245,255,0.22)] transition-all duration-300 group relative border border-outline-variant/30"
    >
      {/* Visual Frame */}
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden cursor-pointer flex items-center justify-center p-2 ${artwork.bgClass || 'bg-surface-container-lowest'}`}
        onClick={() => onOpenModal(artwork.id)}
      >
        <img
          alt={artwork.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
          src={artwork.image}
        />

        {/* Top Tag Bar inside visual */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none font-mono gap-2">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 bg-surface-container-lowest/90 backdrop-blur-md text-primary-fixed text-[11px] rounded tracking-wider border border-primary-container/25">
              {artwork.categoryLabel}
            </span>
            <span className="px-2 py-0.5 bg-surface-container-lowest/90 backdrop-blur-md text-secondary text-[11px] rounded tracking-wider border border-secondary/25">
              {artwork.year}
            </span>
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 bg-surface-container-lowest/90 backdrop-blur-md rounded text-primary-container text-[11px] border border-primary-container/25 shrink-0">
            <Eye className="w-3 h-3" />
            <span>{artwork.views.replace(' 次瀏覽', '')}</span>
          </div>
        </div>

        {/* Bottom Floating Specs Tag */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 pointer-events-none font-mono">
          {artwork.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-surface-container-lowest/85 backdrop-blur-sm text-primary text-[10px] rounded tracking-wider border border-outline-variant/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Telemetry & Action Body */}
      <div className="p-5 flex flex-col justify-between flex-1 gap-4 bg-surface-container">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex items-center gap-1.5 text-secondary tracking-wider font-semibold truncate">
              <span>{artwork.projectId}</span>
              <span>•</span>
              <span className="text-on-surface-variant">{artwork.subBadge}</span>
            </div>
          </div>

          <h3 className="font-headline text-lg lg:text-xl text-primary font-bold tracking-tight">
            {artwork.title}
          </h3>

          <p className="font-body text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
            {artwork.summary}
          </p>
        </div>

        {/* Footer specs & Button */}
        <div className="flex flex-col gap-3 pt-3 border-t border-surface-container-high">
          <div className="flex items-center justify-between font-mono text-[11px] text-outline">
            <span className="flex items-center gap-1.5 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container shadow-[0_0_4px_#00f5ff] shrink-0" />
              <span className="truncate">{artwork.tools}</span>
            </span>
            <span className="shrink-0 ml-2">{artwork.time}</span>
          </div>

          <button
            onClick={() => onOpenModal(artwork.id)}
            className="hud-bracket w-full px-4 py-2 bg-primary-container hover:bg-primary-fixed text-on-primary font-mono text-xs font-bold rounded flex items-center justify-center gap-2 transition-all shadow-[0_0_16px_rgba(0,245,255,0.3)] hover:shadow-[0_0_24px_rgba(0,245,255,0.65)] cursor-pointer"
          >
            <span>查看作品詳情</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
