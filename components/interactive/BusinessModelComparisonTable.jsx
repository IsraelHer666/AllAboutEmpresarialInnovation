'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ArrowRight, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

export default function BusinessModelComparisonTable() {
  const [activeDimension, setActiveDimension] = useState(0);

  const dimensions = [
    {
      title: '1. Propuesta de Valor',
      trad: 'Producto físico rígido con venta única transaccional. Valor concentrado en la propiedad inicial del bien.',
      ideal: 'Servicios continuos (SaaS / PaaS) con actualización constante en la nube. Valor centrado en la experiencia acumulada del usuario.',
      impact: 'Incremento del Lifetime Value (LTV) del cliente y retención sostenida.'
    },
    {
      title: '2. Canales de Distribución',
      trad: 'Intermediarios físicos, distribuidores mayoristas y tiendas tradicionales con altos márgenes de comisión.',
      ideal: 'Plataforma directa al consumidor (D2C) e integración mediante APIs digitales y ecosistemas omnicanal.',
      impact: 'Reducción drástica del costo de intermediación y control total de los datos del cliente.'
    },
    {
      title: '3. Flujos de Ingresos',
      trad: 'Ingreso puntual no recurrente sujeto a estacionalidad y picos de venta inestables.',
      ideal: 'Modelos de suscripción mensual/anual, pago por consumo (Pay-as-you-go) y monetización freemium escalable.',
      impact: 'Predecibilidad financiera absoluta (MRR / ARR) e ingresos recurrentes continuos.'
    },
    {
      title: '4. Estructura de Costos',
      trad: 'Altos costos fijos (CAPEX) en bienes inmuebles, almacenes físicos y grandes inventarios.',
      ideal: 'Estructura ligera en activos (Asset-light / OPEX) apoyada en infraestructura cloud y automatización.',
      impact: 'Margen de contribución altamente expansivo y capacidad de respuesta ágil a fluctuaciones de mercado.'
    },
    {
      title: '5. Relaciones con Clientes',
      trad: 'Interacción esporádica e impersonal en el punto de venta sin seguimiento posterior de comportamiento.',
      ideal: 'Comunidad activa, personalización mediante inteligencia artificial y atención continua automatizada 24/7.',
      impact: 'Creación de ecosistemas defensivos con altos costos de cambio (switching costs) para el cliente.'
    },
    {
      title: '6. Recursos y Alianzas Clave',
      trad: 'Activos físicos tangibles, patentes cerradas y relaciones transaccionales con proveedores aislados.',
      ideal: 'Redes de datos, algoritmos propietarios, cultura ágil y alianzas estratégicas en ecosistema abierto.',
      impact: 'Efectos de red (Network Effects) donde cada nuevo usuario incrementa el valor para los usuarios existentes.'
    }
  ];

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-white/10 text-white relative overflow-hidden my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-white tracking-tight">Tabla Comparativa: Modelo Tradicional vs. Modelo Ideal Disruptivo</h4>
            <p className="text-xs text-gray-400">Análisis Estratégico de las 6 Dimensiones de Negocio (Módulo 5.4)</p>
          </div>
        </div>
      </div>

      {/* Tabs por Dimensión Estratégica */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
        {dimensions.map((dim, idx) => (
          <button
            key={idx}
            onClick={() => setActiveDimension(idx)}
            className={`p-2.5 rounded-2xl text-xs font-semibold transition-all border text-left truncate ${
              activeDimension === idx
                ? 'bg-rose-600 border-rose-400 text-white shadow-lg shadow-rose-600/30 font-bold'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {dim.title}
          </button>
        ))}
      </div>

      {/* Comparativa Lado a Lado (Tradicional vs Ideal) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Lado Tradicional */}
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm border-b border-white/10 pb-2">
            <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>Modelo Tradicional Rigido</span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            {dimensions[activeDimension].trad}
          </p>
        </div>

        {/* Lado Ideal Disruptivo */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-rose-950/40 via-black to-pink-950/30 border border-rose-500/40 space-y-3 shadow-xl">
          <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm border-b border-rose-500/30 pb-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Modelo Ideal Altamente Escalable</span>
          </div>
          <p className="text-xs text-gray-200 leading-relaxed">
            {dimensions[activeDimension].ideal}
          </p>
        </div>
      </div>

      {/* Impacto Estratégico Resumido */}
      <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 flex items-center justify-between text-xs text-rose-200">
        <span className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="font-bold">Impacto Competitivo:</span> {dimensions[activeDimension].impact}
        </span>
      </div>
    </div>
  );
}
