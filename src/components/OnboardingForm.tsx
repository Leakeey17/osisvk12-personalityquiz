import React, { useState } from 'react';
import { Candidate, Position, StudentClass } from '../types';
import { Shield, User, Award, Crown, Sparkles, Database, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface OnboardingFormProps {
  onSubmit: (candidate: Candidate) => void;
  onViewDatabase: () => void;
  databaseCount: number;
}

export default function OnboardingForm({ onSubmit, onViewDatabase, databaseCount }: OnboardingFormProps) {
  const [fullName, setFullName] = useState('');
  const [position, setPosition] = useState<Position>('Kader');
  const [studentClass, setStudentClass] = useState<StudentClass>('X');
  const [error, setError] = useState('');

  const handleSelectPosition = (pos: Position) => {
    setPosition(pos);
    // Auto-bind class according to position rules
    if (pos === 'Commander') {
      setStudentClass('XI');
    } else {
      setStudentClass('X');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Nama lengkap wajib diisi!');
      return;
    }
    if (fullName.trim().length < 3) {
      setError('Nama terlalu pendek (minimal 3 karakter)');
      return;
    }
    setError('');
    onSubmit({
      fullName: fullName.trim(),
      position,
      studentClass
    });
  };

  return (
    <div className="w-full max-w-xl mx-auto" id="onboarding-container">
      {/* Brand Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center p-3 bg-amber-400/10 border border-amber-500/20 rounded-full text-amber-400 mb-4 shadow-lg shadow-black">
          <Crown className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          TES KEPRIBADIAN
        </h1>
        <p className="text-amber-400 font-mono text-sm tracking-widest mt-1.5 uppercase font-bold">
          Calon Pengurus OSIS Viens Kenrich Generasi 12
        </p>
        <div className="h-[2px] w-36 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        {/* Gold Glow effects */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mb-6">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            Registrasi Calon Pengurus
          </h2>
          <p className="text-zinc-400 text-xs mt-1">
            Masukkan data diri Anda untuk memulai tes kepribadian berbasis skenario harian pengurus OSIS Viens Kenrich Gen 12.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2" htmlFor="full-name">
              <User className="w-4 h-4 text-amber-400" />
              Nama Lengkap
            </label>
            <div className="relative">
              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (e.target.value) setError('');
                }}
                placeholder="Masukkan nama lengkap..."
                className="w-full bg-black/60 border border-zinc-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-zinc-100 placeholder-zinc-600 rounded-lg px-4 py-3 text-sm transition-all outline-none"
              />
            </div>
            {error && (
              <p className="text-rose-400 text-xs font-semibold flex items-center gap-1">
                <span>●</span> {error}
              </p>
            )}
          </div>

          {/* Target Position */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-400" />
              Target Jabatan
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                id="pos-kader"
                onClick={() => handleSelectPosition('Kader')}
                className={`py-3.5 px-4 rounded-xl border text-sm font-bold transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                  position === 'Kader'
                    ? 'bg-amber-400/10 border-amber-400 text-amber-400 shadow-md shadow-amber-950/20'
                    : 'bg-black/40 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                }`}
              >
                <Award className={`w-5 h-5 ${position === 'Kader' ? 'text-amber-400' : 'text-zinc-500'}`} />
                <span>Kader</span>
              </button>
              <button
                type="button"
                id="pos-commander"
                onClick={() => handleSelectPosition('Commander')}
                className={`py-3.5 px-4 rounded-xl border text-sm font-bold transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                  position === 'Commander'
                    ? 'bg-amber-400/10 border-amber-400 text-amber-400 shadow-md shadow-amber-950/20'
                    : 'bg-black/40 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                }`}
              >
                <Shield className={`w-5 h-5 ${position === 'Commander' ? 'text-amber-400' : 'text-zinc-500'}`} />
                <span>Commander</span>
              </button>
            </div>
          </div>

          {/* Student Class (Locked and Auto-binded) */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              Kelas (Ditentukan Otomatis)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                id="class-X"
                disabled
                className={`py-3 rounded-xl border text-sm font-bold transition-all cursor-not-allowed ${
                  studentClass === 'X'
                    ? 'bg-zinc-800 border-amber-400/40 text-amber-400'
                    : 'bg-black/20 border-zinc-950 text-zinc-600'
                }`}
              >
                Kelas X (Kader)
              </button>
              <button
                type="button"
                id="class-XI"
                disabled
                className={`py-3 rounded-xl border text-sm font-bold transition-all cursor-not-allowed ${
                  studentClass === 'XI'
                    ? 'bg-zinc-800 border-amber-400/40 text-amber-400'
                    : 'bg-black/20 border-zinc-950 text-zinc-600'
                }`}
              >
                Kelas XI (Commander)
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="start-adventure-btn"
            className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-black py-3.5 px-4 rounded-xl text-sm transition-all shadow-lg shadow-amber-950/20 hover:shadow-amber-500/10 flex items-center justify-center gap-2 group mt-4 cursor-pointer"
          >
            Mulai Tes Kepribadian
            <Sparkles className="w-4 h-4 transition-transform group-hover:scale-110" />
          </button>
        </form>

        {/* Committee Portal Quick Link */}
        <div className="mt-8 pt-6 border-t border-zinc-800/80 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Lock className="w-3 h-3 text-amber-500" /> PANEL SELEKSI
            </span>
            <span className="text-[10px] text-zinc-500">Khusus Panitia OSIS Gen 12</span>
          </div>
          <button
            type="button"
            id="committee-panel-btn"
            onClick={onViewDatabase}
            className="text-xs bg-black hover:bg-zinc-900 text-amber-400 border border-zinc-800 hover:border-amber-400/30 py-2 px-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer font-bold"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Database (Khusus Panitia)</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
