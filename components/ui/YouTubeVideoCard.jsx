'use client';

import React from 'react';
import { Play, Video } from 'lucide-react';

export default function YouTubeVideoCard({ videoId, title, caption }) {
  return (
    <div className="apple-glass-card rounded-3xl p-5 sm:p-6 border border-white/10 my-6 shadow-2xl overflow-hidden">
      <div className="flex items-center gap-2.5 mb-3 text-xs font-semibold text-purple-300">
        <div className="p-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30">
          <Video className="w-4 h-4" />
        </div>
        <div>
          <span className="block text-white font-bold">{title}</span>
          <span className="text-[10px] text-gray-400 font-normal">Video de Apoyo Académico</span>
        </div>
      </div>

      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-lg">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>

      {caption && (
        <p className="mt-3 text-xs text-gray-400 leading-relaxed italic px-1">
          💡 <span className="font-semibold text-gray-300">Resumen:</span> {caption}
        </p>
      )}
    </div>
  );
}
