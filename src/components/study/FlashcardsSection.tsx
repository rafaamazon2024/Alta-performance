import React, { useState } from 'react';
import { Layers, RotateCw, CheckCircle2, AlertCircle, Plus, Trash2 } from 'lucide-react';
import { StudyDayItem, DayFlashcard } from '../../types';
import { datePlus } from '../../services/studyCycleService';

interface FlashcardsSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const FlashcardsSection: React.FC<FlashcardsSectionProps> = ({ day, onUpdateDay }) => {
  const flashcards = day.dayFlashcards || [];
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRating = (id: string, rating: DayFlashcard['rating']) => {
    const updated = flashcards.map(fc => {
      if (fc.id !== id) return fc;
      const isCorrect = rating === 'facil' || rating === 'medio';
      return {
        ...fc,
        rating,
        lastReviewed: datePlus(new Date(),0),
        nextReview: datePlus(new Date(),rating==='dificil'?1:rating==='medio'?3:7),
        correctCount: (fc.correctCount || 0) + (isCorrect ? 1 : 0),
        errorCount: (fc.errorCount || 0) + (!isCorrect ? 1 : 0)
      };
    });

    onUpdateDay({
      ...day,
      dayFlashcards: updated
    });
  };

  const handleAddFlashcard = () => {
    const newFc: DayFlashcard = {
      id: `fc-${day.dayNumber}-${Date.now()}`,
      front: `Conceito Chave do Dia ${day.dayNumber}`,
      back: `Definição e aplicação do conceito de alta performance.`,
      rating: 'nao_revisado',
      correctCount: 0,
      errorCount: 0
    };

    onUpdateDay({
      ...day,
      dayFlashcards: [...flashcards, newFc]
    });
  };

  const handleDeleteFlashcard = (id: string) => {
    onUpdateDay({
      ...day,
      dayFlashcards: flashcards.filter(f => f.id !== id)
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Clique no cartão para virar e ver a resposta. Classifique a facilidade para agendar revisões.
        </p>
        <button
          type="button"
          onClick={handleAddFlashcard}
          className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 flex items-center gap-1 bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 px-3 py-1.5 rounded-xl cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Adicionar Flashcard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {flashcards.map((fc, idx) => {
          const isFlipped = !!flippedMap[fc.id];

          return (
            <div
              key={fc.id}
              className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                <span className="text-xs font-extrabold text-orange-500 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> Flashcard #{idx + 1}
                </span>

                <div className="flex items-center gap-2">
                  {fc.rating !== 'nao_revisado' ? (
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
                      {fc.rating === 'facil' ? 'Fácil' : fc.rating === 'medio' ? 'Médio' : 'Difícil'}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md">
                      Não revisado
                    </span>
                  )}

                  {flashcards.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteFlashcard(fc.id)}
                      className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div
                onClick={() => toggleFlip(fc.id)}
                className="min-h-[100px] p-4 bg-slate-50 dark:bg-slate-900/90 rounded-xl border border-slate-200/80 dark:border-slate-700/80 flex flex-col items-center justify-center text-center cursor-pointer hover:border-orange-400 transition-all select-none"
              >
                {!isFlipped ? (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      FRENTE (CONCEITO)
                    </span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {fc.front}
                    </p>
                    <span className="text-[10px] text-orange-500 font-semibold mt-2 block flex items-center justify-center gap-1">
                      <RotateCw className="w-3 h-3" /> Clique para virar
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider block mb-1">
                      VERSO (RESPOSTA/EXPLICAÇÃO)
                    </span>
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {fc.back}
                    </p>
                    <span className="text-[10px] text-slate-400 font-semibold mt-2 block">
                      Clique para voltar
                    </span>
                  </div>
                )}
              </div>

              {/* Rating Buttons */}
              <div className="flex items-center justify-between gap-1.5 pt-2">
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  Classificar:
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleRating(fc.id, 'facil')}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 cursor-pointer"
                  >
                    Fácil
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRating(fc.id, 'medio')}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 hover:bg-amber-200 cursor-pointer"
                  >
                    Médio
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRating(fc.id, 'dificil')}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-red-100 dark:bg-red-950/80 text-red-800 dark:text-red-300 hover:bg-red-200 cursor-pointer"
                  >
                    Difícil
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
