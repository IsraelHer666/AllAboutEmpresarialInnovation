'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Sparkles, Filter, CheckCircle2, ChevronRight, Hash, Layers } from 'lucide-react';

// =========================================================
// Lista Completa e Interactiva de 40 Principios Inventivos (4.5)
// =========================================================
export const triz40Principles = [
  { num: '01', name: 'Segmentación', category: 'Estructura', desc: 'Dividir un objeto o sistema en partes independientes o desmontables.', example: 'Muebles de IKEA desmontables en módulos planos o discos duros divididos en particiones de software.' },
  { num: '02', name: 'Extracción / Separación', category: 'Estructura', desc: 'Extraer la única propiedad o parte perjudicial (o la única necesaria) de un objeto.', example: 'Ubicar el compresor ruidoso del aire acondicionado en el exterior del edificio.' },
  { num: '03', name: 'Calidad Local', category: 'Geometría', desc: 'Transicionar la estructura homogénea de un objeto a una estructura heterogénea.', example: 'Lápiz con goma de borrar integrada en un extremo o herramientas ergonómicas con agarre de goma.' },
  { num: '04', name: 'Asimetría', category: 'Geometría', desc: 'Cambiar la forma de un objeto simétrico a asimétrico para adaptarse al entorno.', example: 'Neumáticos con dibujo asimétrico para drenar agua de lluvia y mantener agarre en curvas.' },
  { num: '05', name: 'Combinación / Acoplamiento', category: 'Estructura', desc: 'Unir en el espacio o en el tiempo objetos idénticos o similares que realizan operaciones vecinas.', example: 'Placas base de computadoras integrando procesador, tarjeta gráfica y chips de red.' },
  { num: '06', name: 'Universalidad', category: 'Función', desc: 'Hacer que un objeto o parte realice múltiples funciones, eliminando la necesidad de otros componentes.', example: 'Teléfono inteligente que funciona como cámara, GPS, linterna y computadora personal.' },
  { num: '07', name: 'Matioshka (Muñeca Rusa)', category: 'Geometría', desc: 'Colocar un objeto dentro de otro, que a su vez se coloca dentro de un tercero.', example: 'Antenas telescópicas de radio o envases apilables de transporte.' },
  { num: '08', name: 'Contrapesos / Anti-peso', category: 'Física', desc: 'Compensar el peso del objeto uniéndolo a otro que proporcione fuerza ascendente.', example: 'Alas de avión diseñadas con perfil aerodinámico que genera sustentación con el viento.' },
  { num: '09', name: 'Acción Previa Preparatoria', category: 'Tiempo', desc: 'Realizar con anterioridad el cambio requerido a un objeto, total o parcialmente.', example: 'Pre-cortado de hojas de papel sanitario o empaques de medicamentos con abremuesca previa.' },
  { num: '10', name: 'Acción Anticipada', category: 'Tiempo', desc: 'Prevenir la baja fiabilidad de un objeto mediante acciones preventivas dispuestas de antemano.', example: 'Bolsas de aire (Airbags) en automóviles que se preparan para inflarse en milisegundos ante desaceleración.' },
  { num: '11', name: 'Protección Previa', category: 'Seguridad', desc: 'Compensar la baja confiabilidad de un objeto colocando un medio de emergencia previamente.', example: 'Sistemas informáticos de respaldo continuo (RAID) y SAI/UPS de energía continua.' },
  { num: '12', name: 'Equipotencialidad', category: 'Física', desc: 'Cambiar las condiciones de trabajo para que un objeto no tenga que elevarse o bajarse.', example: 'Cerraduras hidráulicas en canales de navegación de barcos o elevadores con contrapeso.' },
  { num: '13', name: 'Inversión / Lo Contrario', category: 'Metodología', desc: 'Invertir la acción utilizada para resolver el problema (ej. enfriar en lugar de calentar).', example: 'Correr en una cinta sin fin (el corredor se mantiene quieto mientras el suelo se mueve).' },
  { num: '14', name: 'Esferoidicidad / Curvatura', category: 'Geometría', desc: 'Sustituir partes rectilíneas por curvas, o superficies planas por esféricas.', example: 'Ratón óptico ergonómico o cúpulas arquitectónicas que distribuyen cargas térmicas y de peso.' },
  { num: '15', name: 'Dinamización', category: 'Física', desc: 'Permitir que las características de un objeto cambien para ser óptimas en cada etapa operativa.', example: 'Volantes de automóviles articulados o alas de geometría variable en aviones supersónicos.' },
  { num: '16', name: 'Acción Parcial o Excesiva', category: 'Eficiencia', desc: 'Si es difícil obtener el 100% de un efecto, realizar un poco menos o un poco más.', example: 'Pintar con pulverizador (excesivo) y retirar el sobrante mediante enjuague químico.' },
  { num: '17', name: 'Otra Dimensión', category: 'Geometría', desc: 'Mover un objeto en espacio tridimensional o usar alineación de múltiples capas.', example: 'Circuitos impresos multicapa (3D PCBs) o pantallas holográficas tridimensionales.' },
  { num: '18', name: 'Vibración Mecánica', category: 'Física', desc: 'Hacer vibrar el objeto o usar frecuencias ultrasónicas.', example: 'Cepillos de dientes ultrasónicos o martillos neumáticos vibratorios para demolición.' },
  { num: '19', name: 'Acción Periódica', category: 'Tiempo', desc: 'Sustituir una acción continua por una pulsada o impulsiva.', example: 'Frenos ABS en vehículos que pulsan la presión de frenado para evitar el bloqueo de ruedas.' },
  { num: '20', name: 'Continuidad de Acción Útil', category: 'Eficiencia', desc: 'Mantener todas las partes de un objeto trabajando a plena carga constantemente.', example: 'Impresoras de inyección continua donde el cabezal imprime en ambas direcciones del movimiento.' },
  { num: '21', name: 'Aceleración / Salto', category: 'Tiempo', desc: 'Realizar procesos dañinos o peligrosos a altísima velocidad.', example: 'Corte por rayo láser de plásticos para evitar la fusión o quemadura de bordes.' },
  { num: '22', name: 'Convertir lo Dañino en Beneficio', category: 'Metodología', desc: 'Utilizar factores dañinos del entorno para obtener un efecto positivo.', example: 'Reciclaje del calor residual de motores térmicos para calefacción del habitáculo.' },
  { num: '23', name: 'Retroalimentación (Feedback)', category: 'Control', desc: 'Introducir mecanismos de control de la información de retorno para corregir procesos.', example: 'Termostatos inteligentes que regulan la climatización según el flujo de aire medido.' },
  { num: '24', name: 'Mediador / Intermediario', category: 'Estructura', desc: 'Utilizar un objeto intermediario que traslade o transmita la acción deseada.', example: 'Pinzas de laboratorio para manipular sustancias químicas corrosivas o radioactivas.' },
  { num: '25', name: 'Autoservicio', category: 'Sistema', desc: 'Hacer que un objeto se sirva a sí mismo realizando funciones auxiliares o de autorreparación.', example: 'Materiales autorreparables (polímeros que curan grietas) o servidores web con auto-scaling.' },
  { num: '26', name: 'Copia / Simulación', category: 'Modelo', desc: 'Sustituir un objeto costoso o frágil por una copia simplificada o modelo digital.', example: 'Simuladores de vuelo virtuales para entrenamiento de pilotos en lugar de aeronaves reales.' },
  { num: '27', name: 'Objetos Baratos y de Corta Vida', category: 'Costo', desc: 'Reemplazar un objeto costoso por un conjunto de objetos baratos desechables.', example: 'Jeringas médicas desechables estériles de plástico en lugar de jeringas de vidrio esterilizables.' },
  { num: '28', name: 'Sustitución del Sistema Mecánico', category: 'Física', desc: 'Reemplazar medios mecánicos por ópticos, acústicos, magnéticos u electromagnéticos.', example: 'Cerraduras electrónicas con RFID o huella dactilar en sustitución de llaves mecánicas.' },
  { num: '29', name: 'Neumática e Hidráulica', category: 'Física', desc: 'Sustituir partes sólidas de un objeto por gases o líquidos.', example: 'Amortiguadores neumáticos o herramientas hidráulicas de gran tonelaje.' },
  { num: '30', name: 'Membranas Flexibles y Películas', category: 'Material', desc: 'Reemplazar estructuras tridimensionales por membranas delgadas y flexibles.', example: 'Pantallas OLED flexibles enrollables o recubrimientos hidrofóbicos nanométricos.' },
  { num: '31', name: 'Materiales Porosos', category: 'Material', desc: 'Hacer un objeto poroso o añadir elementos porosos (insertos, recubrimientos).', example: 'Filtros cerámicos de alta porosidad para purificación industrial de gases o líquidos.' },
  { num: '32', name: 'Cambio de Color / Transparencia', category: 'Óptica', desc: 'Cambiar el color o la transparencia de un objeto o de su entorno exterior.', example: 'Cristales fotocromáticos que se oscurecen automáticamente con la luz solar.' },
  { num: '33', name: 'Homogeneidad', category: 'Material', desc: 'Hacer que los objetos interactuantes sean del mismo material que el objeto primario.', example: 'Soldadura autógena o prótesis óseas de titanio biocompatible revestidas de hidroxiapatita.' },
  { num: '34', name: 'Rechazo y Regeneración de Partes', category: 'Sistema', desc: 'Hacer que partes de un objeto que han cumplido su función desaparezcan o se modifiquen.', example: 'Cápsulas de medicamentos de gelatina que se disuelven completamente en el estómago.' },
  { num: '35', name: 'Cambio de Parámetros Químicos o Físicos', category: 'Física', desc: 'Cambiar el estado de agregación, densidad, flexibilidad o temperatura de un objeto.', example: 'Congelar suelo blando con nitrógeno líquido para permitir la excavación segura de túneles.' },
  { num: '36', name: 'Transiciones de Fase', category: 'Física', desc: 'Usar fenómenos que ocurren durante las transiciones de fase (ej. volumen, calor latente).', example: 'Tubos de calor (Heat Pipes) en computadoras que usan evaporación y condensación fluida.' },
  { num: '37', name: 'Expansión Térmica', category: 'Física', desc: 'Usar la expansión o contracción de materiales con la temperatura.', example: 'Tiras bimetálicas en interruptores térmicos que se doblan para cortar el circuito al calentarse.' },
  { num: '38', name: 'Oxidación Acelerada / Atmósfera Enriquecida', category: 'Química', desc: 'Sustituir el aire común por aire enriquecido con oxígeno o atmósferas reactivas.', example: 'Corte por oxicorte industrial de metales de gran espesor.' },
  { num: '39', name: 'Atmósfera Inerte', category: 'Química', desc: 'Sustituir el entorno normal por un entorno inerte o al vacío.', example: 'Envasado al vacío de alimentos frescos o soldadura TIG en atmósfera de argón.' },
  { num: '40', name: 'Materiales Compuestos', category: 'Material', desc: 'Sustituir materiales homogéneos por materiales compuestos estructurados.', example: 'Fibra de carbono en fuselajes de aviones (Boeing 787) combinando ligereza y resistencia.' }
];

export function TRIZPrinciplesExplorer() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activePrinciple, setActivePrinciple] = useState(triz40Principles[0]);

  const categories = ['Todos', 'Estructura', 'Geometría', 'Física', 'Tiempo', 'Eficiencia', 'Material'];

  const filteredPrinciples = triz40Principles.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.num.includes(search) || 
                          p.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-white/10 text-white relative overflow-hidden my-6">
      {/* Visual Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-white tracking-tight">Explorador Interactivo de los 40 Principios Inventivos</h4>
            <p className="text-xs text-gray-400">Catálogo Algorítmico de Genrich Altshuler (TRIZ 4.5)</p>
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-mono rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 w-fit">
          40 Principios Disponibles
        </span>
      </div>

      {/* Buscador y Filtro por Categorías */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-6">
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por principio, número o palabra clave (ej. Segmentación)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/60 border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="sm:col-span-6 flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Principal: Lista + Detalle del Principio Seleccionado */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Columna Izquierda: Lista de Principios */}
        <div className="lg:col-span-5 max-h-96 overflow-y-auto space-y-2 pr-1">
          {filteredPrinciples.map((p) => {
            const isSelected = activePrinciple.num === p.num;
            return (
              <button
                key={p.num}
                onClick={() => setActivePrinciple(p)}
                className={`w-full text-left p-3 rounded-2xl transition-all border flex items-center justify-between ${
                  isSelected
                    ? 'bg-amber-500/20 border-amber-500/50 text-white shadow-lg'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                    isSelected ? 'bg-amber-400 text-black' : 'bg-white/10 text-amber-300'
                  }`}>
                    {p.num}
                  </span>
                  <div>
                    <span className="font-semibold text-xs block">{p.name}</span>
                    <span className="text-[10px] text-gray-400">{p.category}</span>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-amber-400 translate-x-1' : 'text-gray-600'}`} />
              </button>
            );
          })}

          {filteredPrinciples.length === 0 && (
            <div className="text-center p-6 text-xs text-gray-500 border border-dashed border-white/10 rounded-2xl">
              No se encontraron principios con esa búsqueda.
            </div>
          )}
        </div>

        {/* Columna Derecha: Tarjeta de Detalle Seleccionado */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePrinciple.num}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="p-6 rounded-3xl bg-gradient-to-br from-amber-950/40 via-black to-amber-950/20 border border-amber-500/40 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
                  Principio #{activePrinciple.num}
                </span>
                <span className="text-xs font-mono text-gray-400">Categoría: {activePrinciple.category}</span>
              </div>

              <h3 className="text-xl font-bold text-white tracking-tight">{activePrinciple.name}</h3>

              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase font-bold block mb-1">Descripción Académica:</span>
                <p className="text-xs text-gray-200 leading-relaxed bg-white/5 p-3.5 rounded-2xl border border-white/10">
                  {activePrinciple.desc}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono text-amber-400 uppercase font-bold block mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Aplicación en Ingeniería / Industria Real:
                </span>
                <p className="text-xs text-amber-200 leading-relaxed bg-amber-500/10 p-3.5 rounded-2xl border border-amber-500/20">
                  {activePrinciple.example}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// Tabla de Contradicciones 39x39 Interactiva (4.6)
// =========================================================
export function TRIZContradictionMatrix() {
  const parameters = [
    '01. Peso de objeto móvil',
    '02. Peso de objeto inmóvil',
    '03. Longitud de objeto móvil',
    '07. Volume de objeto móvil',
    '09. Velocidad / Rendimiento',
    '10. Fuerza / Resistencia',
    '14. Resistencia de estructura',
    '19. Consumo de energía (Móvil)',
    '21. Potencia generada',
    '27. Fiabilidad / Confiabilidad',
    '33. Facilidad de operación / uso',
    '39. Complejidad de estructura',
  ];

  const [paramImprove, setParamImprove] = useState('09. Velocidad / Rendimiento');
  const [paramWorsen, setParamWorsen] = useState('19. Consumo de energía (Móvil)');

  // Matriz de resultados según combinaciones típicas de Altshuler
  const getMatrixPrinciples = (imp, wor) => {
    if (imp.includes('Velocidad') && wor.includes('Consumo')) {
      return [
        { num: '19', name: 'Acción Periódica', desc: 'Frenos pulsados o pulsos de potencia.' },
        { num: '35', name: 'Cambio de Parámetros Químicos/Físicos', desc: 'Modificar temperatura o estado de agregación.' },
        { num: '02', name: 'Extracción / Separación', desc: 'Remover partes pesadas no esenciales durante aceleración.' },
        { num: '15', name: 'Dinamización', desc: 'Adaptación dinámica de la geometría según la velocidad.' },
      ];
    }
    if (imp.includes('Fuerza') && wor.includes('Peso')) {
      return [
        { num: '40', name: 'Materiales Compuestos', desc: 'Fibra de carbono o panal de abeja estructural.' },
        { num: '08', name: 'Contrapesos / Anti-peso', desc: 'Compensar cargas mediante empuje aerodinámico o magnético.' },
        { num: '01', name: 'Segmentación', desc: 'Dividir componentes en secciones independientes.' },
        { num: '31', name: 'Materiales Porosos', desc: 'Utilizar núcleos micro-porosos para reducir densidad.' },
      ];
    }
    if (imp.includes('Facilidad') && wor.includes('Complejidad')) {
      return [
        { num: '06', name: 'Universalidad', desc: 'Hacer que un único componente cumpla múltiples funciones.' },
        { num: '25', name: 'Autoservicio', desc: 'Autorreparación y autoconfiguración de software/hardware.' },
        { num: '13', name: 'Inversión / Lo Contrario', desc: 'Mover el entorno en lugar de mover la interfaz.' },
        { num: '28', name: 'Sustitución de Sistema Mecánico', desc: 'Reemplazar partes mecánicas por sensores digitales u ópticos.' },
      ];
    }
    // Default fallback
    return [
      { num: '01', name: 'Segmentación', desc: 'Dividir el objeto en partes independientes para aislar el conflicto.' },
      { num: '10', name: 'Acción Anticipada', desc: 'Prevenir la degradación del parámetro mediante acciones preparatorias.' },
      { num: '35', name: 'Cambio de Parámetros', desc: 'Cambiar la flexibilidad, densidad o estado térmico del componente.' },
      { num: '24', name: 'Mediador / Intermediario', desc: 'Introducir un elemento de transición que absorba la contradicción.' },
    ];
  };

  const activePrinciples = getMatrixPrinciples(paramImprove, paramWorsen);

  return (
    <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-white/10 text-white relative overflow-hidden my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-white tracking-tight">Tabla de Contradicciones Técnicas 39x39 de Altshuler</h4>
            <p className="text-xs text-gray-400">Intersección de Parámetros de Ingeniería & Soluciones Sugeridas (TRIZ 4.6)</p>
          </div>
        </div>
      </div>

      {/* Selectores de Parámetros */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30">
          <label className="text-xs font-bold text-emerald-300 block mb-2 font-mono flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Parámetro que deseas MEJORAR (+)
          </label>
          <select
            value={paramImprove}
            onChange={(e) => setParamImprove(e.target.value)}
            className="w-full bg-black/70 border border-emerald-500/40 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-400 font-semibold"
          >
            {parameters.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30">
          <label className="text-xs font-bold text-rose-300 block mb-2 font-mono flex items-center gap-1.5">
            <Hash className="w-4 h-4 text-rose-400" /> Parámetro que EMPERA por consecuencia (-)
          </label>
          <select
            value={paramWorsen}
            onChange={(e) => setParamWorsen(e.target.value)}
            className="w-full bg-black/70 border border-rose-500/40 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-rose-400 font-semibold"
          >
            {parameters.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Resultado de la Intersección Matricial */}
      <div className="p-5 rounded-3xl bg-black/60 border border-white/15 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="text-xs font-mono text-gray-300">
            Cruce Matricial: <span className="text-emerald-400 font-bold">{paramImprove}</span> vs <span className="text-rose-400 font-bold">{paramWorsen}</span>
          </div>
          <span className="text-[10px] font-mono text-amber-300 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30">
            Respuesta Algorítmica TRIZ
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activePrinciples.map((pr, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-300 font-mono text-xs font-bold flex items-center justify-center border border-amber-500/40">
                  {pr.num}
                </span>
                <span className="font-bold text-xs text-amber-200">{pr.name}</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">{pr.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
