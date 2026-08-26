'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, CheckCircle2, XCircle, HelpCircle, RefreshCw, 
  Trophy, Sparkles, DollarSign, Brain, Gamepad2, ArrowRight
} from 'lucide-react';

// =========================================================
// 1. Mini Quiz Clasificador de Costos Fijos, Variables y Totales (6.6)
// =========================================================
export function CostClassifierQuiz() {
  const questions = [
    {
      id: 1,
      item: 'Renta mensual fija del local comercial o nave industrial',
      options: ['Costo Fijo (CF)', 'Costo Variable (CV)', 'Costo Total (CT)'],
      correct: 'Costo Fijo (CF)',
      explanation: 'La renta se paga mes a mes de forma constante, independientemente de si la empresa produce 0 o 10,000 unidades.'
    },
    {
      id: 2,
      item: 'Materia prima (aluminio y plástico) para fabricar cada producto',
      options: ['Costo Fijo (CF)', 'Costo Variable (CV)', 'Costo Total (CT)'],
      correct: 'Costo Variable (CV)',
      explanation: 'El gasto en materia prima aumenta o disminuye en relación directa con la cantidad de unidades fabricadas.'
    },
    {
      id: 3,
      item: 'Comisión del 5% pagada a los vendedores por cada producto vendido',
      options: ['Costo Fijo (CF)', 'Costo Variable (CV)', 'Costo Total (CT)'],
      correct: 'Costo Variable (CV)',
      explanation: 'Al depender de las ventas unitarias realizadas, varía en función del volumen de operaciones.'
    },
    {
      id: 4,
      item: 'Sueldo mensual base del director de administración y finanzas',
      options: ['Costo Fijo (CF)', 'Costo Variable (CV)', 'Costo Total (CT)'],
      correct: 'Costo Fijo (CF)',
      explanation: 'Es un compromiso contractual fijo mensual que no cambia con el nivel de producción de corto plazo.'
    },
    {
      id: 5,
      item: 'Suma global de todos los costos fijos más los costos variables del período (CT = CF + CV)',
      options: ['Costo Fijo (CF)', 'Costo Variable (CV)', 'Costo Total (CT)'],
      correct: 'Costo Total (CT)',
      explanation: 'Representa el costo completo operativo de la organización al consolidar los costos fijos y variables.'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleSelect = (option) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return;
    setIsSubmitted(true);
    if (selectedOption === questions[currentIndex].correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const currentQ = questions[currentIndex];

  return (
    <div className="apple-glass-card rounded-3xl p-4 sm:p-8 border border-white/10 text-white relative overflow-hidden my-4 sm:my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 sm:p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shrink-0">
            <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="font-bold text-base sm:text-lg text-white">Mini Quiz: Clasificación de Costos (CF, CV, CT)</h4>
            <p className="text-[11px] sm:text-xs text-gray-400">Demuestra tus conocimientos identificando los rubros financieros</p>
          </div>
        </div>
        <span className="px-3 py-1 text-[11px] sm:text-xs font-mono rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 w-fit">
          {!quizFinished ? `Pregunta ${currentIndex + 1} / ${questions.length}` : 'Quiz Completado'}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4 sm:space-y-5"
          >
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm font-semibold text-gray-100">
              <span className="text-[11px] font-mono text-cyan-300 block mb-1">Rubro Financiero #{currentIndex + 1}:</span>
              ¿A qué categoría pertenece: <span className="text-cyan-300 font-bold font-sans">"{currentQ.item}"</span>?
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt;
                let btnStyle = 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10';

                if (isSubmitted) {
                  if (opt === currentQ.correct) {
                    btnStyle = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold';
                  } else if (isSelected && opt !== currentQ.correct) {
                    btnStyle = 'bg-rose-500/20 border-rose-500/50 text-rose-300 line-through';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-cyan-500/20 border-cyan-500/50 text-cyan-200 font-bold';
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleSelect(opt)}
                    className={`p-3 sm:p-3.5 rounded-2xl text-xs sm:text-sm transition-all border text-center font-medium ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3.5 sm:p-4 rounded-2xl border text-xs leading-relaxed ${
                  selectedOption === currentQ.correct
                    ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-950/30 border-rose-500/30 text-rose-200'
                }`}
              >
                <div className="font-bold mb-1 flex items-center gap-1.5">
                  {selectedOption === currentQ.correct ? (
                    <><CheckCircle2 className="w-4 h-4 text-emerald-400" /> ¡Correcto!</>
                  ) : (
                    <><XCircle className="w-4 h-4 text-rose-400" /> Incorrecto</>
                  )}
                </div>
                {currentQ.explanation}
              </motion.div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedOption}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold text-white transition-all shadow-lg shadow-cyan-600/30"
                >
                  Comprobar Respuesta
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-600/30"
                >
                  <span>{currentIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6 space-y-4"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center mx-auto">
              <Trophy className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white">¡Quiz de Costos Completado!</h3>
            <p className="text-xs sm:text-sm text-gray-300">
              Obtuviste <span className="text-cyan-300 font-bold text-sm sm:text-base">{score} de {questions.length}</span> aciertos ({Math.round((score / questions.length) * 100)}%).
            </p>

            <button
              onClick={handleRestart}
              className="px-6 py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white transition-all inline-flex items-center gap-2 shadow-lg shadow-cyan-600/30"
            >
              <RefreshCw className="w-4 h-4" /> Reiniciar Quiz
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// =========================================================
// 2. Calculadora de Punto de Equilibrio con Redondeo Superior (6.6)
// =========================================================
export function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState(12500);
  const [unitPrice, setUnitPrice] = useState(75);
  const [variableCost, setVariableCost] = useState(35);

  const margin = Math.max(0.1, unitPrice - variableCost);
  const exactUnits = fixedCosts / margin;
  const breakEvenUnits = Math.ceil(exactUnits);
  const totalCost = fixedCosts + (variableCost * breakEvenUnits);
  const totalRevenue = unitPrice * breakEvenUnits;

  return (
    <div className="apple-glass-card rounded-3xl p-4 sm:p-8 border border-white/10 text-white relative overflow-hidden my-4 sm:my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
            <Calculator className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="font-bold text-base sm:text-lg text-white">Calculadora Interactiva de Punto de Equilibrio</h4>
            <p className="text-[11px] sm:text-xs text-gray-400">Fórmulas: CT = CF + CV y Q = CF / (P - CV_u) con Redondeo Superior</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Entradas del Usuario */}
        <div className="lg:col-span-6 space-y-3 sm:space-y-4">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">
                1. Costos Fijos Totales (CF):
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-mono">$</span>
                <input
                  type="number"
                  value={fixedCosts}
                  onChange={(e) => setFixedCosts(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-black/60 border border-white/20 rounded-xl pl-8 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">
                2. Precio de Venta por Unidad (P):
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-mono">$</span>
                <input
                  type="number"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(Math.max(0.1, Number(e.target.value)))}
                  className="w-full bg-black/60 border border-white/20 rounded-xl pl-8 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">
                3. Costo Variable por Unidad (CV_u):
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-mono">$</span>
                <input
                  type="number"
                  value={variableCost}
                  onChange={(e) => setVariableCost(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-black/60 border border-white/20 rounded-xl pl-8 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Resultados e Interpretación Financiera */}
        <div className="lg:col-span-6 space-y-3 sm:space-y-4">
          <div className="p-4 sm:p-6 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-black to-teal-950/30 border border-emerald-500/40 space-y-3 sm:space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-emerald-500/30 pb-2.5">
              <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold">Unidades de Equilibrio (Q)</span>
              <span className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Redondeo Superior ⌈Q⌉
              </span>
            </div>

            <div className="text-center py-1 sm:py-2">
              <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {breakEvenUnits.toLocaleString()} <span className="text-xs sm:text-sm text-emerald-400 font-normal">Unidades</span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-gray-400 mt-1 font-mono">
                Cálculo exacto: {exactUnits.toFixed(2)} unidades {exactUnits % 1 !== 0 && '(redondeado hacia arriba +1)'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/10">
              <div className="p-2.5 sm:p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[9px] sm:text-[10px] font-mono text-gray-400 block">Costo Total (CT):</span>
                <span className="font-bold text-white text-xs sm:text-sm">${totalCost.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="p-2.5 sm:p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[9px] sm:text-[10px] font-mono text-gray-400 block">Ingreso Total (P × Q):</span>
                <span className="font-bold text-emerald-300 text-xs sm:text-sm">${totalRevenue.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-[10px] sm:text-[11px] text-emerald-200 leading-snug">
              💡 <span className="font-bold">Regla Financiera:</span> Para evitar pérdidas al comercializar partes de unidades, cualquier fracción decimal se redondea hacia el entero superior ($\lceil Q \rceil$).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// 3. Juego de Memorama Académico (Memory Game)
// =========================================================
export function MemoryGame() {
  const cardsData = [
    { id: 1, matchId: 'A', type: 'concept', text: 'Creatividad', color: 'from-purple-500/20 to-indigo-500/20' },
    { id: 2, matchId: 'A', type: 'definition', text: 'Facultad mental para concebir ideas originales y nuevas conexiones.', color: 'from-purple-500/20 to-indigo-500/20' },
    { id: 3, matchId: 'B', type: 'concept', text: 'Innovación', color: 'from-blue-500/20 to-cyan-500/20' },
    { id: 4, matchId: 'B', type: 'definition', text: 'Ejecución exitosa que genera valor ($I = C \\times Im$).', color: 'from-blue-500/20 to-cyan-500/20' },
    { id: 5, matchId: 'C', type: 'concept', text: 'Neuroplasticidad', color: 'from-emerald-500/20 to-teal-500/20' },
    { id: 6, matchId: 'C', type: 'definition', text: 'Capacidad del cerebro para crear y modificar conexiones neuronales.', color: 'from-emerald-500/20 to-teal-500/20' },
    { id: 7, matchId: 'D', type: 'concept', text: 'Pensamiento Lateral', color: 'from-amber-500/20 to-orange-500/20' },
    { id: 8, matchId: 'D', type: 'definition', text: 'Métodos indirectos de Edward de Bono para alterar puntos de partida lógicos.', color: 'from-amber-500/20 to-orange-500/20' },
  ];

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    const shuffled = [...cardsData].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].matchId)) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const card1 = cards[newFlipped[0]];
      const card2 = cards[newFlipped[1]];

      if (card1.matchId === card2.matchId && card1.type !== card2.type) {
        setMatched((prev) => [...prev, card1.matchId]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1200);
      }
    }
  };

  const handleReset = () => {
    const shuffled = [...cardsData].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const isGameWon = matched.length === 4;

  return (
    <div className="apple-glass-card rounded-3xl p-4 sm:p-8 border border-white/10 text-white relative overflow-hidden my-4 sm:my-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 sm:p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 shrink-0">
            <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="font-bold text-sm sm:text-lg text-white">Memorama de Conceptos</h4>
            <p className="text-[10px] sm:text-xs text-gray-400">Encuentra las parejas de Conceptos y Definiciones</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-[11px] sm:text-xs font-mono px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-gray-300">
            Intentos: {moves}
          </span>
          <button
            onClick={handleReset}
            className="p-1.5 sm:p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
            title="Reiniciar Memorama"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isGameWon ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {cards.map((card, idx) => {
            const isFlipped = flipped.includes(idx) || matched.includes(card.matchId);

            return (
              <motion.button
                key={card.id}
                onClick={() => handleCardClick(idx)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`min-h-[110px] sm:min-h-[140px] rounded-2xl p-2.5 sm:p-4 border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden ${
                  isFlipped
                    ? `bg-gradient-to-br ${card.color} border-white/30 text-white shadow-xl`
                    : 'bg-white/5 border-white/10 text-gray-500 hover:border-purple-400/40'
                }`}
              >
                {isFlipped ? (
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="space-y-1"
                  >
                    <span className="text-[9px] sm:text-[10px] font-mono text-purple-300 font-bold uppercase block">
                      {card.type === 'concept' ? '📌 Concepto' : '📖 Definición'}
                    </span>
                    <p className="text-[11px] sm:text-xs font-bold leading-snug">{card.text}</p>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center gap-1 opacity-60">
                    <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
                    <span className="text-[9px] sm:text-[10px] font-mono text-gray-400">Voltear</span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-6 sm:py-8 space-y-3 sm:space-y-4"
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 flex items-center justify-center mx-auto">
            <Trophy className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">¡Felicidades! Has emparejado todos los conceptos</h3>
          <p className="text-xs text-gray-400">Completaste el memorama académico en solo <span className="text-purple-300 font-bold">{moves} intentos</span>.</p>
          <button
            onClick={handleReset}
            className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white transition-all shadow-lg shadow-purple-600/30"
          >
            Jugar de Nuevo
          </button>
        </motion.div>
      )}
    </div>
  );
}
