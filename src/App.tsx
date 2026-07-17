import React, { useState, useEffect } from 'react';
import { Candidate, TestResult } from './types';
import OnboardingForm from './components/OnboardingForm';
import StoryTest from './components/StoryTest';
import FinalReport from './components/FinalReport';
import CommitteeDashboard from './components/CommitteeDashboard';
import { calculateResults } from './utils/calculations';
import { Crown, Lock, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY = 'vienskenrich12_osis_records';

export default function App() {
  const [currentView, setCurrentView] = useState<'onboarding' | 'test' | 'report' | 'committee'>('onboarding');
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: 'A' | 'B' | 'C' | 'D' }>({});
  const [currentResult, setCurrentResult] = useState<TestResult | null>(null);
  const [records, setRecords] = useState<TestResult[]>([]);

  // Authentication gate for the database
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [authPasscode, setAuthPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [isCommitteeAuthenticated, setIsCommitteeAuthenticated] = useState(false);

  const handleViewDatabase = () => {
    if (isCommitteeAuthenticated) {
      setCurrentView('committee');
    } else {
      setAuthPasscode('');
      setAuthError('');
      setShowAuthGate(true);
    }
  };

  // Load records from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to load local storage records:', err);
      }
    }
  }, []);

  // Save records to local storage whenever they change
  const saveRecords = (newRecords: TestResult[]) => {
    setRecords(newRecords);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newRecords));
  };

  const handleStartTest = (newCandidate: Candidate) => {
    setCandidate(newCandidate);
    setAnswers({});
    setCurrentView('test');
  };

  const handleFinishTest = (finalAnswers: { [key: number]: 'A' | 'B' | 'C' | 'D' }) => {
    if (!candidate) return;
    
    // Calculate final psychological results
    const result = calculateResults(candidate, finalAnswers);
    setCurrentResult(result);
    
    // Save to database records list
    const updatedRecords = [result, ...records];
    saveRecords(updatedRecords);
    
    setCurrentView('report');
  };

  const handleDeleteRecord = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus hasil seleksi kandidat ini secara permanen dari database?')) {
      const updated = records.filter(r => r.id !== id);
      saveRecords(updated);
    }
  };

  const handleClearAll = () => {
    if (confirm('PERINGATAN: Tindakan ini akan menghapus SELURUH hasil seleksi dari database. Apakah Anda yakin?')) {
      saveRecords([]);
    }
  };

  // Seed high fidelity mock data to quickly demonstrate filters and reporting
  const handleSeedMockData = () => {
    const mockCandidates: Candidate[] = [
      { fullName: 'Amelia Rosa', position: 'Commander', studentClass: 'XI' },
      { fullName: 'Christian Wijaya', position: 'Kader', studentClass: 'X' },
      { fullName: 'Nicholas Hartono', position: 'Commander', studentClass: 'XI' },
      { fullName: 'Jessica Puteri', position: 'Kader', studentClass: 'X' }
    ];

    const mockAnswersList: { [key: number]: 'A' | 'B' | 'C' | 'D' }[] = [
      // Amelia: ENTJ Koleris-Sanguinis (Commander)
      {
        1: 'B', 2: 'C', 3: 'A', 4: 'B', 5: 'B', 6: 'C', 7: 'A', 8: 'D', 9: 'B', 10: 'C',
        11: 'D', 12: 'D', 13: 'B', 14: 'C', 15: 'A', 16: 'C', 17: 'B', 18: 'C', 19: 'A', 20: 'C',
        21: 'B', 22: 'C', 23: 'A', 24: 'C', 25: 'A'
      },
      // Christian: INFP Phlegmatis-Melankolis (Kader)
      {
        1: 'D', 2: 'D', 3: 'B', 4: 'D', 5: 'D', 6: 'D', 7: 'C', 8: 'B', 9: 'D', 10: 'D',
        11: 'B', 12: 'B', 13: 'D', 14: 'D', 15: 'C', 16: 'D', 17: 'A', 18: 'D', 19: 'D', 20: 'D',
        21: 'D', 22: 'D', 23: 'B', 24: 'D', 25: 'C'
      },
      // Nicholas: ISTJ Melankolis-Koleris (Commander)
      {
        1: 'C', 2: 'A', 3: 'D', 4: 'A', 5: 'C', 6: 'A', 7: 'B', 8: 'A', 9: 'C', 10: 'A',
        11: 'A', 12: 'A', 13: 'C', 14: 'A', 15: 'D', 16: 'A', 17: 'C', 18: 'A', 19: 'C', 20: 'A',
        21: 'C', 22: 'A', 23: 'D', 24: 'A', 25: 'D'
      },
      // Jessica: ENFP Sanguinis-Phlegmatis (Kader)
      {
        1: 'A', 2: 'B', 3: 'C', 4: 'C', 5: 'A', 6: 'B', 7: 'D', 8: 'C', 9: 'A', 10: 'B',
        11: 'C', 12: 'C', 13: 'A', 14: 'B', 15: 'B', 16: 'B', 17: 'D', 18: 'B', 19: 'B', 20: 'B',
        21: 'A', 22: 'B', 23: 'C', 24: 'B', 25: 'B'
      }
    ];

    const seededRecords = mockCandidates.map((cand, idx) => {
      const answers = mockAnswersList[idx];
      const result = calculateResults(cand, answers);
      // Give them slightly staggered timestamps in the past
      result.timestamp = new Date(Date.now() - (idx + 1) * 3600000 * 12).toISOString();
      return result;
    });

    saveRecords([...seededRecords, ...records]);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-amber-400/20 selection:text-white relative overflow-x-hidden">
      {/* Background Ambience: Luminous black and gold dawn theme */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(245,158,11,0.06),rgba(0,0,0,0))]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

       {/* Main Container */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          {currentView === 'onboarding' && (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <OnboardingForm
                onSubmit={handleStartTest}
                onViewDatabase={handleViewDatabase}
                databaseCount={records.length}
              />
            </motion.div>
          )}

          {currentView === 'test' && candidate && (
            <motion.div
              key="test"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <StoryTest
                candidate={candidate}
                onFinish={handleFinishTest}
                onCancel={() => setCurrentView('onboarding')}
              />
            </motion.div>
          )}

          {currentView === 'report' && currentResult && (
            <motion.div
              key="report"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FinalReport
                result={currentResult}
                onDone={() => {
                  setCurrentResult(null);
                  setCandidate(null);
                  setCurrentView('onboarding');
                }}
                onViewDatabase={handleViewDatabase}
              />
            </motion.div>
          )}

          {currentView === 'committee' && (
            <motion.div
              key="committee"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CommitteeDashboard
                records={records}
                onDeleteRecord={handleDeleteRecord}
                onClearAll={handleClearAll}
                onSeedData={handleSeedMockData}
                onBack={() => setCurrentView('onboarding')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Passcode Auth Gate Modal Overlay */}
      <AnimatePresence>
        {showAuthGate && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-zinc-950 border border-amber-400/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
            >
              {/* Subtle gold decoration */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 bg-amber-500/10 border border-amber-400/20 rounded-xl text-amber-400">
                  <Lock className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-bold font-mono text-amber-400 uppercase tracking-widest leading-none">OTENTIKASI PANITIA</h3>
                  <h2 className="text-base font-black text-white mt-1 leading-none">Akses Terbatas</h2>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-medium">
                Database hasil seleksi ini dikunci dan hanya dapat diakses oleh Panitia OSIS Viens Kenrich Generasi 12. Silakan masukkan kode akses panitia.
              </p>

              <form onSubmit={(e) => {
                e.preventDefault();
                const lowerCode = authPasscode.trim().toLowerCase();
                if (lowerCode === 'viens12' || lowerCode === 'panitia12' || lowerCode === 'osis12') {
                  setIsCommitteeAuthenticated(true);
                  setShowAuthGate(false);
                  setCurrentView('committee');
                  setAuthError('');
                } else {
                  setAuthError('Passcode salah! Hanya panitia yang dapat mengakses.');
                }
              }} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Passcode Panitia</label>
                  <input
                    type="password"
                    placeholder="Masukkan kode..."
                    value={authPasscode}
                    onChange={(e) => {
                      setAuthPasscode(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    className="w-full bg-black border border-zinc-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-center font-mono text-lg tracking-widest text-amber-400 rounded-xl px-4 py-3 outline-none"
                    autoFocus
                  />
                  {authError && (
                    <p className="text-rose-400 text-xs font-semibold flex items-center gap-1 mt-1 justify-center animate-shake">
                      <span>●</span> {authError}
                    </p>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAuthGate(false)}
                    className="flex-1 py-3 bg-black hover:bg-zinc-900 border border-zinc-850 text-zinc-400 text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black text-xs font-black rounded-xl transition-all cursor-pointer shadow-lg shadow-amber-950/20"
                  >
                    Buka Kunci
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Decorative clean footer */}
      <footer className="py-6 border-t border-zinc-900 bg-black text-center text-zinc-500 text-[10px] sm:text-xs font-bold z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" />
            <span>OSIS VIENS KENRICH GENERASI 12 ● SMA SANTA MARIA 3</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-zinc-400 transition-colors cursor-help">Asesmen Kepribadian</span>
            <span className="h-3 w-px bg-zinc-900" />
            <span className="text-zinc-600 font-mono">Ver. 12.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
