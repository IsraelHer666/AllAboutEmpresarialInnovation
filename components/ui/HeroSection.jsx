'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, ArrowDown, Layers, Brain, Zap, TrendingUp, Compass, PieChart, 
  Gamepad2, Calculator, HelpCircle, FileText, ArrowRight, CheckCircle2 
} from 'lucide-react';

const interactiveShortcuts = [
  { label: '🎴 Memorama de PNL & Creatividad', href: '/pnl#1-4', badge: 'Juego', color: 'border-purple-500/30 bg-purple-500/10 text-purple-300' },
  { label: '🧭 Explorador 40 Principios TRIZ', href: '/triz#4-5', badge: 'Herramienta', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
  { label: '📊 Matriz 39x39 Contradicciones', href: '/triz#4-6', badge: 'Matriz', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
  { label: '⚖️ Tabla Comparativa de Modelos', href: '/modelos-de-negocio#5-4', badge: 'Tabla', color: 'border-rose-500/30 bg-rose-500/10 text-rose-300' },
  { label: '🧮 Calculadora Punto de Equilibrio', href: '/plan-de-negocios#6-6', badge: 'Finanzas', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
  { label: '❓ Quiz Clasificador de Costos', href: '/plan-de-negocios#6-6', badge: 'Quiz', color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300' },
  { label: '📄 Conclusión & Bibliografía (PDF)', href: '#conclusion-y-bibliografia', badge: 'PDF', color: 'border-white/20 bg-white/10 text-gray-200' },
];

const modulePills = [
  { label: '01. PNL & Creatividad', icon: Brain, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
  { label: '02. Oportunidades', icon: Zap, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  { label: '03. Estrategia Tecnológica', icon: TrendingUp, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  { label: '04. Metodología TRIZ', icon: Compass, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  { label: '05. Modelos de Negocio', icon: Layers, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
  { label: '06. Plan de Negocios', icon: PieChart, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' },
];

export default function HeroSection() {
  const handleScrollToModules = () => {
    const el = document.getElementById('indice-modulos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/pnl';
    }
  };

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-center items-center text-center px-3 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden">
      {/* Dynamic Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-tr from-purple-600/20 via-indigo-500/15 to-pink-500/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-blue-600/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none" />

      {/* Main Apple Oversized Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-white max-w-5xl leading-[1.1] sm:leading-[1.05] mb-4 sm:mb-6 px-2"
      >
        Innovación Empresarial
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-sm sm:text-lg md:text-xl text-gray-400 max-w-2xl font-normal leading-relaxed mb-8 sm:mb-10 px-2"
      >
        Este sitio web fue realizado por el alumno, Hernandez San Juan Bryan Israel.
        Sexto Cuatrimestre de la licenciatura en tecnologías de la información, para la materia
        de innovación empresarial.
      </motion.p>

      {/* Interactive Module Pills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-4xl mb-8 sm:mb-10 px-1"
      >
        {modulePills.map((pill, idx) => {
          const IconComp = pill.icon;
          return (
            <div
              key={idx}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl border text-[11px] sm:text-xs font-medium backdrop-blur-sm transition-transform hover:scale-105 ${pill.color}`}
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{pill.label}</span>
            </div>
          );
        })}
      </motion.div>

      {/* Barra de Accesos Directos a las Partes Interactivas */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="apple-glass rounded-3xl p-3.5 sm:p-5 border border-white/10 max-w-4xl w-full mb-8 sm:mb-10 shadow-2xl backdrop-blur-2xl bg-black/70"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3 px-1 border-b border-white/10 pb-2.5 text-left sm:text-left">
          <div className="flex items-center gap-2 text-xs font-bold text-white tracking-tight">
            <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Accesos Directos a las Herramientas Interactivas</span>
          </div>
          <span className="text-[10px] font-mono text-gray-400 uppercase">Haz clic para navegar directamente</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {interactiveShortcuts.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className={`group flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl border text-[11px] sm:text-xs font-semibold transition-all duration-300 hover:scale-105 hover:border-white/40 ${item.color}`}
            >
              <span>{item.label}</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Call to Action Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        onClick={handleScrollToModules}
        className="group relative inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-gray-200 transition-all duration-300 shadow-2xl shadow-white/20 cursor-pointer"
      >
        <span>Iniciar Recorrido Interactivo</span>
        <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
      </motion.button>
    </section>
  );
}
