'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { modulesData } from '../../data/modulesData';
import { Menu, X, BookOpen, ChevronDown, ChevronRight, Sparkles, Layers, Hash } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [hoveredModule, setHoveredModule] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedModule, setMobileExpandedModule] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav className={`mx-auto px-3 sm:px-6 lg:px-8 max-w-7xl transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-3 sm:py-4'
      }`}>
        <div className="apple-glass rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between border border-white/10 shadow-2xl relative">
          
          {/* Logo / Brand */}
          <Link 
            href="/"
            className="flex items-center gap-2 text-white font-bold tracking-tight hover:opacity-80 transition-opacity"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-0.5 shadow-lg shadow-indigo-500/30 shrink-0">
              <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-300" />
              </div>
            </div>
            <span className="text-xs sm:text-sm font-semibold tracking-tight inline-block">
              Proyecto<span className="text-purple-400">Integrador</span>
            </span>
          </Link>

          {/* Desktop Navigation Links con Hover Dropdown */}
          <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
            <Link
              href="/"
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                pathname === '/' ? 'bg-white/20 text-white font-semibold shadow-sm' : 'text-gray-300 hover:text-white'
              }`}
            >
              Inicio
            </Link>

            {modulesData.map((module) => {
              const isActive = pathname === `/${module.slug}`;
              const isHovered = hoveredModule === module.id;

              return (
                <div
                  key={module.id}
                  className="relative"
                  onMouseEnter={() => setHoveredModule(module.id)}
                  onMouseLeave={() => setHoveredModule(null)}
                >
                  <Link
                    href={`/${module.slug}`}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-white/20 text-white font-semibold border border-white/20 shadow-sm'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{module.navTitle}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isHovered ? 'rotate-180 text-purple-300' : 'text-gray-500'}`} />
                  </Link>

                  {/* Dropdown Menu al Pasar el Cursor (Hover Dropdown con Subtemas) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full mt-2 w-72 apple-glass rounded-3xl p-4 border border-white/15 shadow-2xl z-50 backdrop-blur-2xl bg-black/85"
                      >
                        {/* Header del Desplegable */}
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                          <span className="text-[10px] font-mono text-purple-300 uppercase font-bold tracking-wider">
                            {module.badge}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {module.subtopics.length} Subtemas
                          </span>
                        </div>

                        {/* Lista de Hipervínculos a los Subtemas del Módulo */}
                        <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
                          {module.subtopics.map((subtopic) => (
                            <Link
                              key={subtopic.anchorId}
                              href={`/${module.slug}#${subtopic.anchorId}`}
                              className="group flex items-start gap-2 p-2 rounded-xl text-xs text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                              onClick={() => setHoveredModule(null)}
                            >
                              <Hash className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5 group-hover:text-purple-300" />
                              <span className="line-clamp-2 leading-snug">{subtopic.title}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Action Badge */}
          <div className="hidden sm:flex items-center gap-3">
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Abrir Menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu con Acordeón de Subtemas */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-3 sm:mx-4 mb-4 apple-glass rounded-3xl p-3.5 sm:p-4 border border-white/10 shadow-2xl backdrop-blur-2xl bg-black/95 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-white bg-white/10 block"
              >
                🏠 Página de Inicio
              </Link>

              {modulesData.map((module) => {
                const isExpanded = mobileExpandedModule === module.id;

                return (
                  <div key={module.id} className="rounded-2xl border border-white/10 overflow-hidden">
                    <button
                      onClick={() => setMobileExpandedModule(isExpanded ? null : module.id)}
                      className="w-full text-left px-3.5 py-2.5 sm:py-3 bg-white/5 text-xs sm:text-sm font-semibold text-white flex items-center justify-between"
                    >
                      <span>{module.badge}: {module.navTitle}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="p-2 space-y-1 bg-black/50">
                        <Link
                          href={`/${module.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-xs font-bold text-purple-300 p-2 rounded-xl bg-purple-500/10 mb-2"
                        >
                          Ir a la página del {module.badge} →
                        </Link>
                        {module.subtopics.map((subtopic) => (
                          <Link
                            key={subtopic.anchorId}
                            href={`/${module.slug}#${subtopic.anchorId}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-xs text-gray-300 hover:text-white p-2 rounded-xl hover:bg-white/10 leading-snug"
                          >
                            {subtopic.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
