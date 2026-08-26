'use client';

import React from 'react';
import { motion } from 'framer-motion';
import katex from 'katex';
import IllustrationPlaceholder from '../ui/IllustrationPlaceholder';
import YouTubeVideoCard from '../ui/YouTubeVideoCard';
import { TRIZPrinciplesExplorer, TRIZContradictionMatrix } from '../interactive/TRIZComponents';
import BusinessModelComparisonTable from '../interactive/BusinessModelComparisonTable';
import { CostClassifierQuiz, BreakEvenCalculator, MemoryGame } from '../interactive/EducationalGames';

import { Sparkles, Hash, ArrowRight, BookOpen, FileText, Smartphone, Award, Calculator, HelpCircle, Shield, Compass } from 'lucide-react';

// Renderizador de fórmulas LaTeX KaTeX
function FormulaBox({ math }) {
  try {
    const html = katex.renderToString(math, { throwOnError: false, displayMode: true });
    return (
      <div 
        className="my-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-purple-300 overflow-x-auto text-center shadow-lg"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch (err) {
    return (
      <div className="my-4 p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono text-center">
        {math}
      </div>
    );
  }
}

export default function ModuleSection({ module, showFullModuleHeader = true }) {
  return (
    <section id={module.id} className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Ambient Background Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none opacity-30"
        style={{ background: module.glowColor }}
      />

      {/* Header del Módulo estilo Apple */}
      {showFullModuleHeader && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 mb-3 backdrop-blur-md">
            <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${module.accentColor}`} />
            <span>{module.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tighter text-white mb-3">
            {module.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-3xl font-normal leading-relaxed">
            {module.subtitle}
          </p>
        </motion.div>
      )}

      {/* Subtemas */}
      <div className="space-y-16">
        {module.subtopics.map((item, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={item.anchorId || idx}
              id={item.anchorId}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.8 }}
              className="scroll-mt-28 border-t border-white/10 pt-10"
            >
              {/* Componentes Especiales de Ancho Completo (4.5, 4.6, 5.4) */}
              {item.isInteractive40Principles ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      <Hash className="w-4 h-4" />
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-300 max-w-3xl">{item.concept}</p>
                  <TRIZPrinciplesExplorer />
                </div>
              ) : item.isInteractiveMatrix ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      <Hash className="w-4 h-4" />
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-300 max-w-3xl">{item.concept}</p>
                  <TRIZContradictionMatrix />
                </div>
              ) : item.isInteractiveComparisonTable ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      <Hash className="w-4 h-4" />
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-300 max-w-3xl">{item.concept}</p>
                  <BusinessModelComparisonTable />
                </div>
              ) : (
                /* Layout Equilibrado a 2 Columnas (50% / 50%) */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Columna Izquierda: Teoría & Conceptos Fundamentales (6 Columnas) */}
                  <div className={`lg:col-span-6 space-y-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    
                    {/* Header de Subtema con Icono de Hash */}
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-white/5 text-purple-400 border border-white/10">
                        <Hash className="w-4 h-4" />
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {item.title}
                      </h3>
                    </div>

                    {/* Concepto Clave */}
                    {item.concept && (
                      <div className="apple-glass-card rounded-2xl p-5 border border-white/10">
                        <span className="text-[10px] font-mono text-purple-300 uppercase block mb-1 font-bold">
                          Concepto Clave
                        </span>
                        <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                          {item.concept}
                        </p>
                      </div>
                    )}

                    {/* Las 5 Fuerzas de Porter (5.1 & 5.2) */}
                    {item.fiveForces && (
                      <div className="space-y-2 pt-1">
                        <span className="text-xs font-mono text-rose-300 font-bold block uppercase flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 text-rose-400" />
                          Las 5 Fuerzas del Entorno Competitivo (Porter):
                        </span>
                        <div className="grid grid-cols-1 gap-2">
                          {item.fiveForces.map((ff, i) => (
                            <div key={i} className="p-3 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-xs">
                              <span className="font-bold text-rose-300 block mb-0.5">{ff.title}</span>
                              <span className="text-gray-300 text-[11px] leading-relaxed">{ff.desc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Mecanismos de Sostenibilidad (5.1 & 5.2) */}
                    {item.sustainabilityMechanisms && (
                      <div className="space-y-2 pt-1">
                        <span className="text-xs font-mono text-purple-300 font-bold block uppercase flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5 text-purple-400" />
                          Mecanismos de Sostenibilidad de la Ventaja:
                        </span>
                        <div className="grid grid-cols-1 gap-2">
                          {item.sustainabilityMechanisms.map((sm, i) => (
                            <div key={i} className="p-3 rounded-2xl bg-purple-950/20 border border-purple-500/20 text-xs">
                              <span className="font-bold text-purple-300 block mb-0.5">{sm.title}</span>
                              <span className="text-gray-300 text-[11px] leading-relaxed">{sm.desc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Desglose Teórico de Costos (6.6) */}
                    {item.costBreakdown && (
                      <div className="space-y-3">
                        <span className="text-xs font-mono text-cyan-300 font-bold block uppercase">
                          Tipos de Costos Financieros:
                        </span>
                        <div className="grid grid-cols-1 gap-2.5">
                          {item.costBreakdown.map((cb, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-cyan-300 text-sm">{cb.type}</span>
                                {cb.formula && (
                                  <span className="font-mono text-emerald-300 font-bold bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                                    {cb.formula}
                                  </span>
                                )}
                              </div>
                              <p className="text-gray-300 leading-relaxed">{cb.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Fórmulas Matemáticas LaTeX KaTeX */}
                    {item.formula && <FormulaBox math={item.formula} />}

                    {/* Detalle de Profundización */}
                    {item.detail && (
                      <p className="text-xs text-gray-400 leading-relaxed italic px-1">
                        {item.detail}
                      </p>
                    )}

                    {/* Ejemplo Práctico */}
                    {item.example && (
                      <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/30 to-indigo-950/30 border border-purple-500/30 text-xs text-gray-300 flex items-start gap-3 shadow-lg">
                        <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-amber-300 block mb-1 text-xs">Ejemplo Práctico:</span>
                          <p className="leading-relaxed">{item.example}</p>
                        </div>
                      </div>
                    )}

                    {/* Listas Especializadas Teóricas */}
                    {item.list && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {item.list.map((l, i) => (
                          <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs">
                            <span className="font-bold text-purple-300 block mb-1">{l.label}</span>
                            <span className="text-gray-400">{l.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.techniques && (
                      <div className="space-y-2 pt-2">
                        {item.techniques.map((t, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-white/5 border border-white/10 text-xs">
                            <span className="font-bold text-indigo-300 block mb-0.5">{t.title}</span>
                            <span className="text-gray-400">{t.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.barriers && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                        {item.barriers.map((b, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-xs">
                            <span className="font-bold text-rose-300 block mb-1">{b.title}</span>
                            <span className="text-gray-400 text-[11px]">{b.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.sources && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {item.sources.map((s, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-blue-950/20 border border-blue-500/20 text-xs">
                            <span className="font-bold text-blue-300 block mb-1">{s.title}</span>
                            <span className="text-gray-400 text-[11px]">{s.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.types && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {item.types.map((tp, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-teal-950/20 border border-teal-500/20 text-xs">
                            <span className="font-bold text-teal-300 block mb-1">{tp.title}</span>
                            <span className="text-gray-400 text-[11px]">{tp.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.criteria && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                        {item.criteria.map((c, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 text-xs">
                            <span className="font-bold text-cyan-300 block mb-1">{c.title}</span>
                            <span className="text-gray-400 text-[11px]">{c.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.phases && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {item.phases.map((p, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 text-xs">
                            <span className="font-bold text-emerald-300 block mb-1">{p.phase}</span>
                            <span className="text-gray-400 text-[11px]">{p.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.strategies && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {item.strategies.map((st, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-teal-950/20 border border-teal-500/20 text-xs">
                            <span className="font-bold text-teal-300 block mb-1">{st.title}</span>
                            <span className="text-gray-400 text-[11px]">{st.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.levels && (
                      <div className="space-y-2 pt-2">
                        {item.levels.map((lvl, i) => (
                          <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs">
                            <span className="font-bold text-amber-400 font-mono">{lvl.level}:</span>
                            <span className="text-gray-300">{lvl.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.areas && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        {item.areas.map((ar, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-xs">
                            <span className="font-bold text-rose-300 block mb-1">{ar.title}</span>
                            <span className="text-gray-400 text-[11px]">{ar.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.sublist && (
                      <div className="space-y-2 pt-2">
                        {item.sublist.map((sub, i) => (
                          <div key={i} className="p-3 rounded-2xl bg-white/5 border border-white/10 text-xs">
                            <span className="font-bold text-purple-300 block mb-0.5">{sub.title}</span>
                            <span className="text-gray-400 text-[11px]">{sub.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Columna Derecha: Ilustración, Componentes Interactivos, Caso de Estudio y Videos (6 Columnas) */}
                  <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    
                    {/* Contenedor de Ilustración Reservado */}
                    {item.illustrationPlaceholder && (
                      <IllustrationPlaceholder
                        placeholderData={item.illustrationPlaceholder}
                        imageSrc={item.illustrationPlaceholder?.imageSrc}
                        accentColor={module.accentColor}
                      />
                    )}

                    {/* Caso de Estudio Nokia (6.1) */}
                    {item.nokiaCaseStudy && (
                      <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-950/40 via-black to-indigo-950/30 border border-blue-500/40 space-y-3 shadow-xl">
                        <div className="flex items-center justify-between border-b border-blue-500/30 pb-2">
                          <div className="flex items-center gap-2 text-blue-300 font-bold text-xs">
                            <Smartphone className="w-4 h-4 text-cyan-400" />
                            <span>{item.nokiaCaseStudy.title}</span>
                          </div>
                          <span className="text-[10px] font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/30">
                            Caso de Estudio
                          </span>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="font-bold text-cyan-300 block">Misión Histórica de Nokia:</span>
                            <p className="text-gray-300 italic">{item.nokiaCaseStudy.mission}</p>
                          </div>
                          <div>
                            <span className="font-bold text-blue-300 block">Visión:</span>
                            <p className="text-gray-300">{item.nokiaCaseStudy.vision}</p>
                          </div>
                          <div>
                            <span className="font-bold text-purple-300 block">Valores Corporativos:</span>
                            <p className="text-gray-300">{item.nokiaCaseStudy.values}</p>
                          </div>
                          <div className="pt-2 border-t border-white/10">
                            <span className="font-bold text-amber-300 block mb-0.5">Lección Estratégica para el Plan de Negocios:</span>
                            <p className="text-gray-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
                              {item.nokiaCaseStudy.lesson}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Video Educativo de YouTube de Apoyo */}
                    {item.youtubeVideo && (
                      <YouTubeVideoCard
                        videoId={item.youtubeVideo.videoId}
                        title={item.youtubeVideo.title}
                        caption={item.youtubeVideo.caption}
                      />
                    )}

                    {/* Mini Quiz Clasificador de Costos (6.6) */}
                    {item.isInteractiveCostQuiz && <CostClassifierQuiz />}

                    {/* Calculadora de Punto de Equilibrio (6.6) */}
                    {item.isInteractiveBreakEvenCalc && <BreakEvenCalculator />}

                    {/* Memorama de Conceptos (1.4) */}
                    {item.isInteractiveMemorama && <MemoryGame />}

                  </div>

                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
