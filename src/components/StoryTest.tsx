import React, { useState, useEffect } from 'react';
import { Candidate, Scenario, Option } from '../types';
import { SCENARIOS } from '../data/scenarios';
import { Sparkles, ArrowRight, UserCheck, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StoryTestProps {
  candidate: Candidate;
  onFinish: (answers: { [key: number]: 'A' | 'B' | 'C' | 'D' }) => void;
  onCancel: () => void;
}

export default function StoryTest({ candidate, onFinish, onCancel }: StoryTestProps) {
  const [showIntro, setShowIntro] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: 'A' | 'B' | 'C' | 'D' }>({});
  
  // For rendering transition feedback based on last choice
  const [transitionMessage, setTransitionMessage] = useState('');
  
  // Shuffled options for the current question
  const [shuffledOptions, setShuffledOptions] = useState<Option[]>([]);

  const currentScenario = SCENARIOS[currentQuestionIndex];

  // Determine current phase
  const getPhaseNameAndIcon = (qId: number) => {
    if (qId <= 5) return { name: "Fase 1: Orientasi & Rapat Awal OSIS", color: "text-amber-400 bg-amber-950/40 border-amber-500/20" };
    if (qId <= 10) return { name: "Fase 2: Persiapan Class Meeting", color: "text-amber-400 bg-amber-950/40 border-amber-500/20" };
    if (qId <= 15) return { name: "Fase 3: Hubungan Eksternal & Negosiasi", color: "text-amber-400 bg-amber-950/40 border-amber-500/20" };
    if (qId <= 20) return { name: "Fase 4: Krisis & Hambatan Teknis", color: "text-amber-400 bg-amber-950/40 border-amber-500/20" };
    return { name: "Fase 5: Evaluasi & LPJ Akhir", color: "text-amber-400 bg-amber-950/40 border-amber-500/20" };
  };

  // Fisher-Yates Shuffle implementation
  const shuffleArray = (array: Option[]): Option[] => {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Shuffle options whenever the current scenario changes
  useEffect(() => {
    if (currentScenario) {
      setShuffledOptions(shuffleArray(currentScenario.options));
    }
  }, [currentQuestionIndex]);

  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D', originalOptionText: string) => {
    const updatedAnswers = { ...answers, [currentScenario.id]: optionId };
    setAnswers(updatedAnswers);

    // Save choice to generate a reactive narrative transition
    const trimmedAnswerText = originalOptionText.length > 55 ? originalOptionText.substring(0, 55) + "..." : originalOptionText;
    setTransitionMessage(`Keputusan Anda: "${trimmedAnswerText}"`);

    // Go to next question or submit results
    if (currentQuestionIndex < SCENARIOS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }, 300); // Small delay to enjoy choice click effect
    } else {
      onFinish(updatedAnswers);
    }
  };

  if (showIntro) {
    return (
      <div className="w-full max-w-2xl mx-auto" id="test-intro-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle gold glow overlays */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-yellow-500/5 rounded-full blur-3xl" />

          {/* Heading */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-500/10 border border-amber-400/20 rounded-xl text-amber-400">
              <Crown className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono">PANDUAN TES</span>
              <h2 className="text-xl font-black text-white">Mulai Asesmen OSIS Gen 12</h2>
            </div>
          </div>

          {/* Intro Text */}
          <div className="text-zinc-300 text-sm leading-relaxed space-y-4 mb-8">
            <p className="font-bold text-amber-400 text-base">
              Selamat datang, calon pengurus OSIS Viens Kenrich Generasi 12!
            </p>
            <p>
              Tes ini dirancang khusus menggunakan studi kasus harian sekolah untuk memetakan kepribadian, gaya kepemimpinan, dan kecocokan divisi Anda. Tidak ada jawaban benar atau salah. Jawablah sesuai insting utama Anda.
            </p>
            <div className="p-4 bg-black/60 border border-zinc-800 rounded-xl space-y-2.5">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Ketentuan Pengujian
              </h4>
              <ul className="text-xs text-zinc-400 space-y-2 list-none pl-1">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">✔</span>
                  <span>Menyelesaikan <span className="text-white font-bold">25 Skenario Berkesinambungan</span> seputar dinamika kepengurusan OSIS.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">✔</span>
                  <span>Setiap keputusan dianalisis secara presisi mewakili dimensi kepribadian <span className="text-amber-400 font-semibold">MBTI (16 Tipe)</span> dan <span className="text-amber-400 font-semibold">Hipokrates (4 Temperamen)</span>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">✔</span>
                  <span>Pilihan yang diambil di awal akan memengaruhi narasi penyelesaian ke skenario selanjutnya.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowIntro(false)}
              id="begin-expedition-btn"
              className="flex-1 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-black py-3 px-4 rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              Mulai Tes Sekarang
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
            <button
              onClick={onCancel}
              id="cancel-expedition-btn"
              className="px-4 py-3 bg-black hover:bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-zinc-200 text-sm font-bold rounded-xl transition-all cursor-pointer"
            >
              Kembali
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const progressPct = ((currentQuestionIndex) / SCENARIOS.length) * 100;
  const phaseInfo = getPhaseNameAndIcon(currentScenario.id);

  return (
    <div className="w-full max-w-2xl mx-auto" id="test-main-container">
      {/* Top Progress Info Panel */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-bold font-mono px-3 py-1 rounded-full border ${phaseInfo.color}`}>
              {phaseInfo.name}
            </span>
          </div>
          <span className="text-xs font-mono text-zinc-400 font-semibold">
            Progress Soal: <span className="text-amber-400 font-bold">{currentQuestionIndex + 1}</span> dari <span className="text-white">25</span> ({Math.round(progressPct)}%)
          </span>
        </div>
        {/* Progress Bar Container */}
        <div className="w-full h-2 bg-black border border-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-amber-400 to-yellow-500"
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="space-y-6">
        {/* Main Scenario Block */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
            id={`scenario-card-${currentScenario.id}`}
          >
            {/* Gold gradient design overlay */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-bl-full pointer-events-none" />

            {/* Dynamic Choice Continuity Feedback */}
            {transitionMessage && (
              <div className="mb-4 text-xs font-bold text-amber-400 bg-amber-400/5 border border-amber-400/20 px-3 py-2.5 rounded-xl flex items-center gap-1.5 animate-fadeIn">
                <UserCheck className="w-4 h-4 text-amber-400" />
                <span>{transitionMessage}</span>
              </div>
            )}

            {/* Scenario Title */}
            <h3 className="text-base sm:text-lg font-black text-white mb-3.5 flex items-center gap-2">
              <span className="text-amber-400">Skenario {currentScenario.id}</span>
              <span className="text-zinc-400">|</span>
              <span>{currentScenario.title}</span>
            </h3>

            {/* Narrative block */}
            <p className="text-zinc-300 text-sm leading-relaxed mb-6 bg-black/60 p-4 border border-zinc-900 rounded-xl font-medium italic">
              "{currentScenario.narrative}"
            </p>

            {/* Action Options */}
            <div className="space-y-3">
              {shuffledOptions.map((option, index) => {
                const letters = ['A', 'B', 'C', 'D'];
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(option.id, option.text)}
                    id={`option-btn-${option.id}`}
                    className="w-full text-left bg-black hover:bg-zinc-900 active:bg-zinc-950 border border-zinc-900 hover:border-amber-400/40 p-4 rounded-xl text-xs sm:text-sm text-zinc-300 hover:text-white transition-all duration-150 flex items-start gap-3 group relative cursor-pointer"
                  >
                    {/* Letter badge */}
                    <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-lg bg-zinc-900 text-zinc-400 group-hover:bg-amber-400/10 group-hover:text-amber-400 font-mono font-black text-xs border border-zinc-800 group-hover:border-amber-400/30">
                      {letters[index]}
                    </span>
                    <span className="leading-relaxed flex-1 font-medium">{option.text}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
