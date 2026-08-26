import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../components/ui/Navbar';
import ModuleSection from '../../components/sections/ModuleSection';
import { modulesData } from '../../data/modulesData';
import { ArrowLeft, ArrowRight, BookOpen, Layers, Sparkles } from 'lucide-react';

export async function generateStaticParams() {
  return modulesData.map((module) => ({
    slug: module.slug,
  }));
}

export default async function ModulePage({ params }) {
  const resolvedParams = await params;
  const module = modulesData.find((m) => m.slug === resolvedParams.slug);

  if (!module) {
    notFound();
  }

  // Módulo Anterior y Siguiente para Navegación
  const currentIndex = modulesData.findIndex((m) => m.slug === resolvedParams.slug);
  const prevModule = currentIndex > 0 ? modulesData[currentIndex - 1] : null;
  const nextModule = currentIndex < modulesData.length - 1 ? modulesData[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-[#07070a] text-white relative overflow-hidden pt-24 pb-20">
      {/* Navbar Sticky con Hover Dropdown de Subtemas */}
      <Navbar />

      {/* Hero Header del Módulo Dedicado */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-10 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3 text-xs font-mono text-gray-400 mb-4">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <span className="text-purple-300 font-bold">{module.badge}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 mb-4 backdrop-blur-md">
              <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${module.accentColor}`} />
              <span>{module.badge} </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tighter text-white max-w-4xl mb-4 leading-tight">
              {module.title}
            </h1>

            <p className="text-base sm:text-xl text-gray-400 max-w-3xl font-normal leading-relaxed">
              {module.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-gray-300">
              {module.subtopics.length} Subtemas Académicos
            </span>
          </div>
        </div>
      </section>

      {/* Contenido Completo del Módulo con Contenedores Gráficos e Hipervínculos */}
      <div className="relative z-10">
        <ModuleSection module={module} showFullModuleHeader={false} />
      </div>

      {/* Navegación Inferior entre Páginas Dedicadas */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-16 relative z-10">
        <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {prevModule ? (
            <Link
              href={`/${prevModule.slug}`}
              className="group flex items-center gap-3 text-left p-3 rounded-2xl hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 group-hover:scale-105 transition-transform">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-400 block uppercase">Módulo Anterior</span>
                <span className="text-sm font-bold text-white group-hover:text-purple-300">{prevModule.navTitle}</span>
              </div>
            </Link>
          ) : <div />}

          <Link
            href="/"
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
          >
            Ver Índice General (Home)
          </Link>

          {nextModule ? (
            <Link
              href={`/${nextModule.slug}`}
              className="group flex items-center gap-3 text-right p-3 rounded-2xl hover:bg-white/10 transition-colors w-full sm:w-auto justify-end"
            >
              <div>
                <span className="text-[10px] font-mono text-gray-400 block uppercase">Siguiente Módulo</span>
                <span className="text-sm font-bold text-white group-hover:text-purple-300">{nextModule.navTitle}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 group-hover:scale-105 transition-transform">
                <ArrowRight className="w-5 h-5" />
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>
    </main>
  );
}
