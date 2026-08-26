'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, Zap, Sparkles, Activity, Layers, Target, 
  TrendingUp, ShieldAlert, Cpu, Network, CheckCircle2,
  PieChart, DollarSign, Lightbulb, Compass, ArrowRight, RefreshCw
} from 'lucide-react';

// ==========================================
// Módulo 1: PNL & Hemisferios Cerebrales Widget
// ==========================================
export function PNLBrainWidget() {
  const [activeHemisphere, setActiveHemisphere] = useState('left');
  const [neuroScore, setNeuroScore] = useState(78);

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white">Explorador del Cerebro & PNL</h4>
            <p className="text-xs text-gray-400">Lateralidad Cerebral & Neuroplasticidad</p>
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-mono rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
          PNL v1.0
        </span>
      </div>

      {/* Selector de Hemisferios */}
      <div className="grid grid-cols-2 gap-3 mb-6 p-1 bg-white/5 rounded-2xl border border-white/10">
        <button
          onClick={() => setActiveHemisphere('left')}
          className={`py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
            activeHemisphere === 'left'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Cpu className="w-4 h-4" /> Hemisferio Izquierdo
        </button>
        <button
          onClick={() => setActiveHemisphere('right')}
          className={`py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
            activeHemisphere === 'right'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-4 h-4" /> Hemisferio Derecho
        </button>
      </div>

      {/* Contenido Dinámico del Hemisferio */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeHemisphere}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="p-5 rounded-2xl bg-white/5 border border-white/10 mb-6"
        >
          {activeHemisphere === 'left' ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-purple-300">Modo: Lógico & Secuencial</span>
                <span className="text-xs text-purple-400 font-mono">Pensamiento Vertical</span>
              </div>
              <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                Especializado en análisis matemático, lenguaje gramatical, lógica lineal y resolución sistemática de problemas estructurados.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-200 text-center">
                  Cálculo & Métricas
                </div>
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-200 text-center">
                  Razonamiento Crítico
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-indigo-300">Modo: Holístico & Creativo</span>
                <span className="text-xs text-indigo-400 font-mono">Pensamiento Lateral</span>
              </div>
              <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                Reconocimiento espacial, intuición profunda, conexión de conceptos dispares y concepción artística disruptiva.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 text-center">
                  Visual / Kinestésico
                </div>
                <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 text-center">
                  Síntesis de Conceptos
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Ejercicio de Neuroplasticidad */}
      <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/20 flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-400 font-medium">Índice de Neuroplasticidad</div>
          <div className="text-lg font-bold text-purple-300">{neuroScore}% <span className="text-xs text-emerald-400 font-normal">(Entrenamiento activo)</span></div>
        </div>
        <button
          onClick={() => setNeuroScore((prev) => Math.min(100, prev + 5))}
          className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white transition-all flex items-center gap-1 shadow-md shadow-purple-600/30"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Ejercitar Mente
        </button>
      </div>
    </div>
  );
}

// ==========================================
// Módulo 2: Pipeline de Innovación Widget
// ==========================================
export function InnovationPipelineWidget() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { name: '1. Ideación', desc: 'Concepción abstracta de soluciones para dolores del cliente.', status: 'Completado' },
    { name: '2. Validación', desc: 'Entrevistas de empatía y comprobación de demanda de mercado.', status: 'En Proceso' },
    { name: '3. Prototipado (MVP)', desc: 'Construcción del Producto Mínimo Viable funcional.', status: 'Siguiente' },
    { name: '4. Pruebas Piloto', desc: 'Testeo directo con usuarios reales e iteración de feedback.', status: 'Planificado' },
    { name: '5. Escalamiento', desc: 'Lanzamiento comercial y expansión sostenible de ingresos.', status: 'Planificado' },
  ];

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white">Pipeline del Proceso de Innovación</h4>
            <p className="text-xs text-gray-400">De la Idea a la Validación Comercial</p>
          </div>
        </div>
      </div>

      {/* Indicador de Fases del Pipeline */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {steps.map((step, idx) => (
          <button
            key={idx}
            onClick={() => setActiveStep(idx)}
            className={`p-2 rounded-xl text-center text-xs font-semibold transition-all duration-300 border ${
              activeStep === idx
                ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/30'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            P0{idx + 1}
          </button>
        ))}
      </div>

      {/* Detalle de la Fase Seleccionada */}
      <motion.div
        key={activeStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/40 to-cyan-950/40 border border-blue-500/30 mb-6"
      >
        <div className="flex items-center justify-between mb-2">
          <h5 className="font-bold text-base text-blue-300">{steps[activeStep].name}</h5>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
            {steps[activeStep].status}
          </span>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed">{steps[activeStep].desc}</p>
      </motion.div>

      {/* Matriz Multicriterio Simulador */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
        <div className="text-xs font-bold text-gray-300 mb-2 flex items-center gap-2">
          <Target className="w-4 h-4 text-cyan-400" /> Evaluación Multicriterio de Oportunidad
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center text-gray-400">
            <span>Viabilidad Técnica:</span>
            <span className="text-emerald-400 font-mono font-bold">9/10</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full w-[90%]" />
          </div>
          <div className="flex justify-between items-center text-gray-400">
            <span>Atractivo de Mercado:</span>
            <span className="text-blue-400 font-mono font-bold">8.5/10</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-400 h-full w-[85%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// Módulo 3: Ciclo de Vida Tecnológico Widget
// ==========================================
export function TechLifecycleWidget() {
  const [selectedPhase, setSelectedPhase] = useState('crecimiento');
  const [strategy, setStrategy] = useState('fast-follower');

  const phases = {
    introduccion: { title: 'Introducción (I+D)', desc: 'Alto costo, incertidumbre tecnológica y baja adopción inicial.', status: 'Alto Riesgo' },
    crecimiento: { title: 'Crecimiento Acelerado', desc: 'Aceptación en el mercado, reducción de costos unitarios y escalado.', status: 'Máxima Oportunidad' },
    madurez: { title: 'Madurez del Mercado', desc: 'Estandarización, mercado saturado y optimización de costos operativos.', status: 'Margen Estable' },
    declive: { title: 'Declive & Obsolescencia', desc: 'Desplazamiento por tecnologías disruptivas de nueva generación.', status: 'Riesgo de Sustitución' },
  };

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white">Curva S de Vida Tecnológica</h4>
            <p className="text-xs text-gray-400">Administración Estratégica & Roadmap</p>
          </div>
        </div>
      </div>

      {/* Selector de Fase S-Curve */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {Object.keys(phases).map((phaseKey) => (
          <button
            key={phaseKey}
            onClick={() => setSelectedPhase(phaseKey)}
            className={`p-2.5 rounded-xl text-xs font-semibold capitalize transition-all border ${
              selectedPhase === phaseKey
                ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/30'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            {phaseKey}
          </button>
        ))}
      </div>

      {/* Info de la Fase */}
      <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-sm text-emerald-300">{phases[selectedPhase].title}</span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            {phases[selectedPhase].status}
          </span>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed">{phases[selectedPhase].desc}</p>
      </div>

      {/* Estrategia de Entrada & Technology Lock-in Alert */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setStrategy(strategy === 'first-mover' ? 'fast-follower' : 'first-mover')}
          className={`p-3 rounded-2xl border text-left transition-all ${
            strategy === 'first-mover'
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
              : 'bg-teal-500/20 border-teal-500/40 text-teal-200'
          }`}
        >
          <div className="text-[10px] text-gray-400 uppercase font-mono">Estrategia Seleccionada</div>
          <div className="text-xs font-bold mt-1">
            {strategy === 'first-mover' ? 'Pionero (First Mover)' : 'Seguidor Rápido (Fast Follower)'}
          </div>
        </button>

        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0 text-amber-400" />
          <div className="text-[10px]">
            <span className="font-bold block">Technology Lock-in:</span>
            Cuidado con la dependencia exclusiva de proveedores.
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// Módulo 4: TRIZ Explorer Widget
// ==========================================
export function TRIZMatrixWidget() {
  const [paramImprove, setParamImprove] = useState('Velocidad / Rendimiento');
  const [paramWorsen, setParamWorsen] = useState('Consumo Energético');

  const principles = [
    { num: '01', name: 'Segmentación', desc: 'Dividir un objeto o sistema en partes independientes o desmontables.' },
    { num: '15', name: 'Dinamización', desc: 'Permitir que las características de un objeto o entorno cambien para ser óptimas.' },
    { num: '17', name: 'Otra Dimensión', desc: 'Mover un objeto en espacio tridimensional o usar alineación de múltiples capas.' },
    { num: '25', name: 'Autoservicio', desc: 'Hacer que un objeto se sirva a sí mismo realizando funciones auxiliares de reparación.' },
  ];

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white">Matriz de Contradicciones TRIZ</h4>
            <p className="text-xs text-gray-400">39 Parámetros de Ingeniería & 40 Principios Inventivos</p>
          </div>
        </div>
      </div>

      {/* Simulación de la Matriz 39x39 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
          <label className="text-[10px] text-amber-400 font-mono block mb-1">Parámetro a Mejorar (+)</label>
          <select
            value={paramImprove}
            onChange={(e) => setParamImprove(e.target.value)}
            className="w-full bg-black/50 border border-white/20 rounded-xl p-2 text-xs text-white focus:outline-none focus:border-amber-400"
          >
            <option>Velocidad / Rendimiento</option>
            <option>Fuerza / Resistencia</option>
            <option>Facilidad de Uso</option>
            <option>Precisión de Fabricación</option>
          </select>
        </div>

        <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
          <label className="text-[10px] text-rose-400 font-mono block mb-1">Parámetro que Empeora (-)</label>
          <select
            value={paramWorsen}
            onChange={(e) => setParamWorsen(e.target.value)}
            className="w-full bg-black/50 border border-white/20 rounded-xl p-2 text-xs text-white focus:outline-none focus:border-rose-400"
          >
            <option>Consumo Energético</option>
            <option>Peso del Objeto</option>
            <option>Complejidad de Estructura</option>
            <option>Costo Operativo</option>
          </select>
        </div>
      </div>

      {/* Resultado de Principios Recomendados */}
      <div className="space-y-2">
        <div className="text-xs text-gray-400 font-medium mb-2">Principios Inventivos Sugeridos por Altshuler:</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {principles.slice(0, 2).map((item, idx) => (
            <div key={idx} className="p-3 rounded-2xl bg-amber-950/30 border border-amber-500/30">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 font-mono text-xs flex items-center justify-center font-bold">
                  {item.num}
                </span>
                <span className="font-bold text-xs text-amber-200">{item.name}</span>
              </div>
              <p className="text-[11px] text-gray-300 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// Módulo 5: Modelos de Negocio Widget
// ==========================================
export function BusinessModelWidget() {
  const [activeArea, setActiveArea] = useState('oferta');

  const areas = {
    oferta: { name: '1. Oferta de Valor', desc: 'Disrupción en el producto/servicio principal.', trad: 'Venta única física', ideal: 'Suscripción As-a-Service digital' },
    cliente: { name: '2. Relación con Cliente', desc: 'Canales directos de experiencia y datos.', trad: 'Intermediarios masivos', ideal: 'Ecosistema D2C personalizado' },
    cadena: { name: '3. Cadena de Valor', desc: 'Logística, producción y alianzas estratégicas.', trad: 'Cadena lineal rígida', ideal: 'Plataforma conectada API/Red' },
    financiera: { name: '4. Estructura Financiera', desc: 'Captura de valor e ingresos sostenibles.', trad: 'Margen transaccional bajo', ideal: 'Ingresos recurrentes escalables' },
  };

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white">4 Áreas de Innovación en Modelos de Negocio</h4>
            <p className="text-xs text-gray-400">Modelo Tradicional vs Modelo Ideal</p>
          </div>
        </div>
      </div>

      {/* Tabs de las 4 Áreas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {Object.keys(areas).map((key) => (
          <button
            key={key}
            onClick={() => setActiveArea(key)}
            className={`p-2 rounded-xl text-xs font-semibold capitalize transition-all border ${
              activeArea === key
                ? 'bg-rose-600 border-rose-400 text-white shadow-lg shadow-rose-600/30'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Comparativa Tradicional vs Ideal */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <span className="text-[10px] font-mono font-bold text-gray-400 uppercase block mb-1">Modelo Tradicional</span>
          <p className="text-xs font-bold text-red-300 mb-2">{areas[activeArea].trad}</p>
          <p className="text-[11px] text-gray-400">Enfoque rígido en transacciones únicas y canal convencional.</p>
        </div>

        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30">
          <span className="text-[10px] font-mono font-bold text-rose-400 uppercase block mb-1">Modelo Ideal Disruptivo</span>
          <p className="text-xs font-bold text-emerald-300 mb-2">{areas[activeArea].ideal}</p>
          <p className="text-[11px] text-gray-300">Experiencia continua, alta escalabilidad y margen expansivo.</p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// Módulo 6: Plan de Negocios & Calculadora TAM Widget
// ==========================================
export function BusinessPlanWidget() {
  const [tam, setTam] = useState(100);
  const sam = Math.round(tam * 0.4);
  const som = Math.round(sam * 0.25);

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <PieChart className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-white">Calculadora TAM / SAM / SOM & Finanzas</h4>
            <p className="text-xs text-gray-400">Dimensión de Mercado & Métricas Financieras</p>
          </div>
        </div>
      </div>

      {/* Slider TAM */}
      <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex justify-between items-center mb-2 text-xs">
          <span className="text-gray-300 font-medium">Mercado Total Direccionable (TAM Base):</span>
          <span className="text-cyan-300 font-mono font-bold">${tam} Millones USD</span>
        </div>
        <input
          type="range"
          min="10"
          max="500"
          value={tam}
          onChange={(e) => setTam(Number(e.target.value))}
          className="w-full accent-cyan-400 bg-white/10 h-2 rounded-lg cursor-pointer"
        />
      </div>

      {/* Círculos Concéntricos de Mercado */}
      <div className="grid grid-cols-3 gap-3 mb-6 text-center">
        <div className="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30">
          <div className="text-[10px] font-mono text-cyan-400">TAM (Total)</div>
          <div className="text-sm font-bold text-white mt-1">${tam}M</div>
        </div>
        <div className="p-3 rounded-2xl bg-blue-950/40 border border-blue-500/30">
          <div className="text-[10px] font-mono text-blue-400">SAM (Servible)</div>
          <div className="text-sm font-bold text-white mt-1">${sam}M</div>
        </div>
        <div className="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
          <div className="text-[10px] font-mono text-indigo-400">SOM (Obtenible)</div>
          <div className="text-sm font-bold text-white mt-1">${som}M</div>
        </div>
      </div>

      {/* Indicadores Financieros VAN/TIR */}
      <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="font-bold text-emerald-300 block">Tasa Interna de Retorno (TIR Estimada): 34%</span>
            <span className="text-gray-400 text-[10px]">Valor Actual Neto (VAN): +$4.2M USD (Punto de Equilibrio: Mes 14)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
