import React from 'react';
import { MapPin, Zap, Terminal, User } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export default function ArtistIdCard() {
  return (
    <div className="relative bg-surface-container-low/90 backdrop-blur-xl rounded-xl p-4 sm:p-6 shadow-xl overflow-hidden group border border-outline-variant/30">
      {/* Corner Tech Accent Decals */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary-container/20 to-transparent pointer-events-none" />
      <div className="absolute top-2 right-3 text-primary-fixed-dim font-mono text-xs opacity-70">
        編號：{PROFILE.id}
      </div>

      {/* Avatar + Tactical Overlays */}
      <div className="relative w-full aspect-square max-h-[360px] rounded-lg overflow-hidden bg-white p-2">
        <img
          alt={PROFILE.name}
          className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          src={PROFILE.avatar}
        />

        {/* Live Status Watermark Inside Art */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px]">
          <span className="px-2.5 py-0.5 bg-surface-container-lowest/90 backdrop-blur-md rounded text-primary-container flex items-center gap-1.5 border border-primary-container/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse shadow-[0_0_6px_#00f5ff]" />
            代表形象：躍貓（野獸派）
          </span>
          <span className="px-2.5 py-0.5 bg-surface-container-lowest/90 backdrop-blur-md rounded text-secondary-fixed-dim border border-secondary/20">
            開放合作
          </span>
        </div>
      </div>

      {/* Dossier Metadata Stack */}
      <div className="flex flex-col mt-4 gap-2 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-secondary tracking-widest">[ 創作者簡介 ]</span>
          <span className="text-[10px] text-outline">{PROFILE.class}</span>
        </div>

        <div className="flex flex-col">
          <h3 className="font-headline text-2xl text-primary font-bold tracking-tight">
            {PROFILE.name}
          </h3>
          <span className="text-xs text-secondary-fixed-dim font-semibold mt-0.5 tracking-wider">
            {PROFILE.title}
          </span>
        </div>

        {/* Spec Grid Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 mt-1">
          <div className="bg-surface-container p-3 rounded-lg flex flex-col border border-outline-variant/20">
            <span className="text-[10px] text-outline">學歷與系所</span>
            <span className="font-body text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-primary-container shrink-0" />
              <span>{PROFILE.education}</span>
            </span>
          </div>

          <div className="bg-surface-container p-3 rounded-lg flex flex-col border border-outline-variant/20">
            <span className="text-[10px] text-outline">創作方向</span>
            <span className="font-body text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5 mt-0.5">
              <Zap className="w-3.5 h-3.5 text-secondary-fixed-dim shrink-0" />
              <span>{PROFILE.experience}</span>
            </span>
          </div>
        </div>

        {/* Self Introduction Block */}
        <div className="bg-surface-container-high/60 backdrop-blur-sm rounded-lg p-4 mt-2 border border-primary-container/25 relative">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-secondary-fixed-dim" />
            <span className="text-xs text-secondary-fixed-dim tracking-wider font-bold">
              自我介紹
            </span>
          </div>
          <p className="font-body text-sm text-on-surface leading-relaxed">
            {PROFILE.introZh}
          </p>
        </div>

        {/* Philosophy Statement Block */}
        <div className="bg-surface-container-high/60 backdrop-blur-sm rounded-lg p-4 mt-2 border border-outline-variant/30 relative">
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-4 h-4 text-primary-container" />
            <span className="text-xs text-primary-container tracking-wider font-bold">
              創作理念
            </span>
          </div>
          <p className="font-body text-sm text-on-surface leading-relaxed">
            {PROFILE.philosophyZh}
          </p>
        </div>
      </div>
    </div>
  );
}
