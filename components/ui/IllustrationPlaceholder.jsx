'use client';

import React, { useState, useEffect } from 'react';
import { Upload, FileImage, Sparkles } from 'lucide-react';

const SUPPORTED_EXTENSIONS = ['png', 'jpg', 'webp', 'svg', 'jpeg'];

export default function IllustrationPlaceholder({ placeholderData, imageSrc }) {
  const { suggestedFileName } = placeholderData || {
    suggestedFileName: 'public/images/mi-ilustracion.png'
  };

  const [activeImageSrc, setActiveImageSrc] = useState(imageSrc || null);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [candidateList, setCandidateList] = useState([]);
  const [blendMode, setBlendMode] = useState('multiply'); 

  useEffect(() => {
    if (imageSrc) {
      setActiveImageSrc(imageSrc);
      return;
    }

    if (suggestedFileName) {
      const cleanPath = suggestedFileName.replace(/^public/, '').replace(/\.[^/.]+$/, '');
      const list = SUPPORTED_EXTENSIONS.map((ext) => `${cleanPath}.${ext}`);
      setCandidateList(list);
      setCandidateIndex(0);
    }
  }, [suggestedFileName, imageSrc]);

  const handleImageError = () => {
    if (candidateIndex < candidateList.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setActiveImageSrc(null);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setActiveImageSrc(event.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const currentCandidateUrl = candidateList[candidateIndex] || null;
  const baseNameSuggestion = suggestedFileName
    ? suggestedFileName.replace(/\.[^/.]+$/, '.[png|jpg|svg|webp]')
    : 'public/images/tu-imagen.[formato]';

  return (
    <div className="w-full relative">
      {/* Auto-detector de candidato silencioso */}
      {!activeImageSrc && currentCandidateUrl && (
        <img
          src={currentCandidateUrl}
          alt="Auto detector"
          className="hidden"
          onLoad={() => setActiveImageSrc(currentCandidateUrl)}
          onError={handleImageError}
        />
      )}

      {activeImageSrc ? (
        /* VISTA DE IMAGEN INTEGRADA SIN FONDOS BLANCOS RECTANGULARES NI RECUADROS */
        <div className="relative rounded-2xl overflow-hidden group">
          <div className={`w-full rounded-2xl overflow-hidden flex items-center justify-center ${blendMode === 'multiply' ? 'bg-white p-2 border border-white/20 shadow-2xl' : ''}`}>
            <img
              src={activeImageSrc}
              alt="Ilustración"
              className={`w-full h-auto max-h-[420px] object-contain rounded-xl mx-auto ${
                blendMode === 'multiply' ? 'mix-blend-multiply' : ''
              }`}
            />
          </div>

          {/* Botón flotante para alternar entre fusionar fondo blanco u original */}
          <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setBlendMode(blendMode === 'multiply' ? 'normal' : 'multiply')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/80 text-white text-[10px] font-mono border border-white/20 shadow-xl backdrop-blur-md hover:bg-black"
            >
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>{blendMode === 'multiply' ? 'Fondo Original' : 'Mezclar / Transparente'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* ESPACIO MINIMALISTA PARA SUBIR O GUARDAR LA IMAGEN */
        <label className="relative border-2 border-dashed border-white/20 hover:border-purple-400/50 rounded-2xl bg-black/30 hover:bg-black/50 p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[180px] shadow-lg group">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-2 text-purple-300 group-hover:scale-110 transition-transform">
            <FileImage className="w-5 h-5" />
          </div>

          <span className="text-xs font-bold text-gray-200 mb-1">
            Haz clic para subir imagen o guárdala en carpeta
          </span>

          <span className="text-[10px] font-mono text-purple-300 bg-purple-950/40 px-2.5 py-1 rounded-lg border border-purple-500/30 mb-3">
            Ruta: <strong className="text-white">{baseNameSuggestion}</strong>
          </span>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[10px] font-semibold text-white border border-white/10">
            <Upload className="w-3 h-3 text-cyan-400" />
            <span>Seleccionar Imagen</span>
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}
