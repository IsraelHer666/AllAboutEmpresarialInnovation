'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '../components/ui/Navbar';
import HeroSection from '../components/ui/HeroSection';
import { modulesData } from '../data/modulesData';
import { ArrowRight, BookOpen, Layers, Sparkles, GraduationCap, FileImage, Hash, FileText, Download, ExternalLink, Bookmark } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07070a] text-white relative overflow-hidden">
      {/* Sticky Glassmorphism Navbar con Dropdown en Hover de Subtemas */}
      <Navbar />

      {/* Hero Section estilo Apple */}
      <HeroSection />

      {/* Cuadrícula Bento de Páginas Dedicadas por Módulo */}
      <section id="indice-modulos" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 scroll-mt-24">
        <div className="text-center mb-12">
          <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
            Índice Interactivo de Módulos
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tighter text-white mt-3">
            Explora cada tema del curso
          </h2>
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto mt-2">
            Haz clic en cualquiera de los 6 módulos para acceder a su contenido.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modulesData.map((module) => (
            <Link
              key={module.id}
              href={`/${module.slug}`}
              className="group apple-glass-card rounded-3xl p-7 border border-white/10 relative overflow-hidden transition-all duration-300 hover:border-white/30 hover:scale-[1.02] flex flex-col justify-between"
            >
              {/* Ambient Glow per Module */}
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40 pointer-events-none"
                style={{ background: module.glowColor }}
              />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 text-purple-300 font-bold border border-white/10">
                    {module.badge}
                  </span>
                  <span className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                    <FileImage className="w-3.5 h-3.5" /> {module.subtopics.length} Subtemas
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors mb-2 leading-snug">
                  {module.title}
                </h3>

                <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed mb-6">
                  {module.subtitle}
                </p>
              </div>

              <div>
                {/* Preview de Subtemas Destacados */}
                <div className="space-y-1.5 mb-6 pt-3 border-t border-white/10">
                  {module.subtopics.slice(0, 3).map((subtopic) => (
                    <div key={subtopic.anchorId} className="flex items-center gap-2 text-[11px] text-gray-400">
                      <Hash className="w-3 h-3 text-purple-400 shrink-0" />
                      <span className="truncate">{subtopic.title}</span>
                    </div>
                  ))}
                  {module.subtopics.length > 3 && (
                    <div className="text-[10px] text-purple-400 font-mono pt-1">
                      + {module.subtopics.length - 3} subtemas adicionales...
                    </div>
                  )}
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                  <span>Ir al contenido del módulo</span>
                  <ArrowRight className="w-4 h-4 text-purple-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Nueva Sección Final: Documento de Conclusión y Bibliografía */}
      <section id="conclusion-y-bibliografia" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-white/10">
        <div className="apple-glass-card rounded-3xl p-8 sm:p-12 border border-white/15 relative overflow-hidden shadow-2xl bg-gradient-to-br from-[#0e0e18] via-black to-[#120e1f]">
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
                <Bookmark className="w-3.5 h-3.5" />
                <span>Documentación Final del Proyecto</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold tracking-tighter text-white">
                Documento de Conclusión y Bibliografía
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                Accede al informe completo en formato PDF que compila las conclusiones generales de la asignatura de Innovación Empresarial, el análisis reflexivo final y las fuentes bibliográficas académicas consultadas.
              </p>

              <div className="pt-2 text-xs text-gray-400 flex items-center gap-2 font-mono">
                <FileText className="w-4 h-4 text-purple-400" />
                <span>Archivo vinculado: <code className="text-purple-300">public/docs/conclusion-y-bibliografia.pdf</code></span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto shrink-0">
              <a
                href="/docs/conclusion-y-bibliografia.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white text-black font-bold text-xs hover:bg-gray-200 transition-all duration-300 shadow-lg shadow-white/10"
              >
                <ExternalLink className="w-4 h-4 text-black group-hover:scale-110 transition-transform" />
                <span>Ver Documento PDF</span>
              </a>

              <a
                href="/docs/conclusion-y-bibliografia.pdf"
                download="conclusion-y-bibliografia.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-bold text-xs hover:bg-white/20 transition-all duration-300"
              >
                <Download className="w-4 h-4 text-purple-300" />
                <span>Descargar PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pie Académico & Créditos */}
      <footer className="border-t border-white/10 bg-[#0c0c12]/80 backdrop-blur-xl py-12 px-4 sm:px-6 lg:px-8 relative z-10 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Proyecto Integrador</h5>
              <p className="text-xs text-gray-400">Compilación de Módulos del curso</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400">
            Tecnologias de la información, Universidad de Londres
          </div>

          <div className="text-xs text-gray-500 font-mono">
            © {new Date().getFullYear()} Proyecto Integrador
          </div>
        </div>
      </footer>
    </main>
  );
}
