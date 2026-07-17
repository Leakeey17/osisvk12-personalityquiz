import React, { useState } from 'react';
import { TestResult } from '../types';
import { generateMarkdownReport, MBTI_TITLES } from '../utils/calculations';
import { Copy, Check, ShieldCheck, FileText, LayoutGrid, User, Activity, AlertCircle, Crown, Database, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface FinalReportProps {
  result: TestResult;
  onDone: () => void;
  onViewDatabase: () => void;
}

export default function FinalReport({ result, onDone, onViewDatabase }: FinalReportProps) {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedJSON, setCopiedJSON] = useState(false);

  const markdownReport = generateMarkdownReport(result);
  const mbtiInfo = MBTI_TITLES[result.mbtiType] || { title: "The Leader", indonesian: "Pemimpin", description: "" };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdownReport);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const jsonRecord = {
    nama: result.candidate.fullName,
    jabatan: result.candidate.position,
    kelas: result.candidate.studentClass,
    hasil_mbti: result.mbtiType,
    persentase_mbti: {
      E_I: `${result.mbtiPercentages.E_I}%`,
      S_N: `${result.mbtiPercentages.S_N}%`,
      T_F: `${result.mbtiPercentages.T_F}%`,
      J_P: `${result.mbtiPercentages.J_P}%`
    },
    hasil_hipokrates: result.dominantTemperament,
    skor_hipokrates: {
      Kol: result.hippocratesScore.Kol,
      San: result.hippocratesScore.San,
      Mel: result.hippocratesScore.Mel,
      Phl: result.hippocratesScore.Phl
    }
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonRecord, null, 2));
    setCopiedJSON(true);
    setTimeout(() => setCopiedJSON(false), 2000);
  };

  const pE = result.mbtiPercentages.E_I;
  const pI = 100 - pE;
  const pS = result.mbtiPercentages.S_N;
  const pN = 100 - pS;
  const pT = result.mbtiPercentages.T_F;
  const pF = 100 - pT;
  const pJ = result.mbtiPercentages.J_P;
  const pP = 100 - pJ;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8" id="report-container">
      {/* Visual Result Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-950 border border-zinc-850 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-zinc-800 pb-6 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400 animate-pulse" />
              <span className="text-xs font-black font-mono text-amber-400 uppercase tracking-widest">HASIL ASESMEN KEPRIBADIAN</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">OSIS VIENS KENRICH GENERASI 12</h2>
            <p className="text-zinc-400 text-xs">SMA Santa Maria 3 ● Laporan Karakter Calon Pengurus</p>
          </div>
          <div className="bg-black px-4 py-2.5 rounded-xl border border-zinc-800 flex items-center gap-3 shadow-inner">
            <User className="w-5 h-5 text-amber-400" />
            <div className="text-left">
              <h4 className="text-xs font-black text-white leading-tight">{result.candidate.fullName}</h4>
              <p className="text-[10px] text-zinc-400 font-mono font-bold mt-0.5">{result.candidate.position} ● Kelas {result.candidate.studentClass}</p>
            </div>
          </div>
        </div>

        {/* Twin core profiling columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* MBTI card */}
          <div className="bg-black/40 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">MBTI PROFIL</div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Kepribadian Utama</span>
              <h3 className="text-4xl font-black text-white mt-1 mb-2 tracking-tighter">
                {result.mbtiType}
              </h3>
              <h4 className="text-base font-extrabold text-zinc-200">{mbtiInfo.title}</h4>
              <p className="text-xs font-semibold text-zinc-500 italic mb-4">({mbtiInfo.indonesian})</p>
              <p className="text-xs text-zinc-300 leading-relaxed font-medium">{mbtiInfo.description}</p>
            </div>

            {/* Slider percentages */}
            <div className="space-y-3.5 mt-6 border-t border-zinc-900 pt-4">
              {/* E vs I */}
              <div>
                <div className="flex justify-between text-[11px] font-mono font-semibold text-zinc-400 mb-1">
                  <span>E (Extrovert) {pE}%</span>
                  <span>{pI}% I (Introvert)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden flex">
                  <div className="h-full bg-amber-400" style={{ width: `${pE}%` }} />
                  <div className="h-full bg-zinc-800" style={{ width: `${pI}%` }} />
                </div>
              </div>
              {/* S vs N */}
              <div>
                <div className="flex justify-between text-[11px] font-mono font-semibold text-zinc-400 mb-1">
                  <span>S (Sensing) {pS}%</span>
                  <span>{pN}% N (Intuition)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden flex">
                  <div className="h-full bg-amber-400" style={{ width: `${pS}%` }} />
                  <div className="h-full bg-zinc-800" style={{ width: `${pN}%` }} />
                </div>
              </div>
              {/* T vs F */}
              <div>
                <div className="flex justify-between text-[11px] font-mono font-semibold text-zinc-400 mb-1">
                  <span>T (Thinking) {pT}%</span>
                  <span>{pF}% F (Feeling)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden flex">
                  <div className="h-full bg-amber-400" style={{ width: `${pT}%` }} />
                  <div className="h-full bg-zinc-800" style={{ width: `${pF}%` }} />
                </div>
              </div>
              {/* J vs P */}
              <div>
                <div className="flex justify-between text-[11px] font-mono font-semibold text-zinc-400 mb-1">
                  <span>J (Judging) {pJ}%</span>
                  <span>{pP}% P (Perceiving)</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden flex">
                  <div className="h-full bg-amber-400" style={{ width: `${pJ}%` }} />
                  <div className="h-full bg-zinc-800" style={{ width: `${pP}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Hippocrates temperaments card */}
          <div className="bg-black/40 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">HIPOKRATES</div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Temperamen Utama</span>
              <h3 className="text-2xl font-black text-white mt-1 mb-2 tracking-tight">
                {result.dominantTemperament}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-medium">
                Representasi dinamika kekuatan sosial dan taktis di lapangan saat menghadapi krisis, koordinasi, hingga pelaksanaan acara sekolah.
              </p>
            </div>

            {/* Bars for 4 temperaments */}
            <div className="space-y-4">
              {/* Koleris */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-amber-400">Koleris (Tegas / Dominan)</span>
                  <span className="text-zinc-400 font-mono">{result.hippocratesScore.Kol} Poin</span>
                </div>
                <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(result.hippocratesScore.Kol / 12) * 100}%` }} />
                </div>
              </div>

              {/* Sanguinis */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-yellow-400">Sanguinis (Antusias / Sosial)</span>
                  <span className="text-zinc-400 font-mono">{result.hippocratesScore.San} Poin</span>
                </div>
                <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(result.hippocratesScore.San / 12) * 100}%` }} />
                </div>
              </div>

              {/* Melankolis */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-zinc-300">Melankolis (Analitis / Struktur)</span>
                  <span className="text-zinc-400 font-mono">{result.hippocratesScore.Mel} Poin</span>
                </div>
                <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-300 rounded-full" style={{ width: `${(result.hippocratesScore.Mel / 12) * 100}%` }} />
                </div>
              </div>

              {/* Phlegmatis */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-zinc-500">Phlegmatis (Damai / Suportif)</span>
                  <span className="text-zinc-400 font-mono">{result.hippocratesScore.Phl} Poin</span>
                </div>
                <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-500 rounded-full" style={{ width: `${(result.hippocratesScore.Phl / 12) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed qualitative blocks */}
        <div className="space-y-6 mt-8 pt-6 border-t border-zinc-850">
          <div>
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono mb-2 flex items-center gap-1.5">
              <Activity className="w-4 h-4" /> Deskripsi Karakter Terintegrasi
            </h4>
            <div className="text-zinc-300 text-sm leading-relaxed space-y-3 pl-4 border-l border-amber-400/30 font-medium">
              {markdownReport.split('**Deskripsi Karakter:**')[1]?.split('**2. ANALISIS KEPEMIMPINAN MENDALAM**')[0]
                ?.trim()
                ?.split('\n\n')
                ?.map((para, i) => (
                  <p key={i}>{para.replace(/\*\*/g, '')}</p>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div>
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono mb-2 flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> Manajemen Kepemimpinan
              </h4>
              <div className="text-zinc-300 text-xs sm:text-sm space-y-3 bg-black/40 p-4 border border-zinc-900 rounded-xl font-medium">
                <div>
                  <span className="font-bold text-white block mb-0.5">Gaya Mengambil Keputusan</span>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {markdownReport.split('**Gaya Mengambil Keputusan:**')[1]?.split('**Manajemen Konflik & Kolaborasi:**')[0]?.replace(/\*\*/g, '')?.trim()}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-white block mb-0.5">Konflik & Kolaborasi</span>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {markdownReport.split('**Manajemen Konflik & Kolaborasi:**')[1]?.split('**Titik Buta (Blind Spots):**')[0]?.replace(/\*\*/g, '')?.trim()}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-widest font-mono mb-2 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Titik Buta (Blind Spots) & Saran
              </h4>
              <div className="text-zinc-300 text-xs sm:text-sm space-y-3 bg-black/40 p-4 border border-zinc-900 rounded-xl font-medium">
                <div>
                  <span className="font-bold text-rose-300 block mb-0.5">Kelemahan Alami</span>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {markdownReport.split('**Titik Buta (Blind Spots):**')[1]?.split('**3. SARAN PENGEMBANGAN DIRI (PERSONALIZED)**')[0]?.replace(/\*\*/g, '')?.trim()}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-emerald-400 block mb-0.5">Fokus 3 Bulan Pertama</span>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {markdownReport.split('**Fokus 3 Bulan Pertama:**')[1]?.split('**Tips Regulasi Emosi:**')[0]?.replace(/\*\*/g, '')?.trim()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Action Footer */}
        <div className="mt-8 pt-6 border-t border-zinc-850 flex flex-col sm:flex-row gap-3">
          <button
            onClick={onDone}
            id="done-btn"
            className="flex-1 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-black py-3 px-4 rounded-xl text-sm transition-all text-center cursor-pointer shadow-lg shadow-amber-950/20"
          >
            Selesai & Keluar
          </button>
          <button
            onClick={onViewDatabase}
            id="view-db-from-report-btn"
            className="px-5 py-3 bg-black hover:bg-zinc-900 border border-zinc-800 text-amber-400 hover:text-amber-300 text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4 text-amber-500" />
            <span>Database (Khusus Panitia)</span>
          </button>
        </div>
      </motion.div>

      {/* RAW MARKDOWN & JSON FOR COMMITTEE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Copyable Markdown Report */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
              <h3 className="text-sm font-bold text-zinc-250 flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                Raw Markdown Report
              </h3>
              <button
                onClick={handleCopyMarkdown}
                id="copy-md-btn"
                className="text-xs bg-black hover:bg-zinc-900 text-amber-400 border border-zinc-800 hover:border-amber-400/30 py-1 px-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer font-bold"
              >
                {copiedText ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Salin Laporan</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] text-zinc-500 mb-3 font-semibold">Format teks murni Markdown yang wajib diserahkan kepada Panitia Seleksi OSIS Viens Kenrich Gen 12.</p>
          </div>
          <textarea
            readOnly
            value={markdownReport}
            className="w-full h-48 bg-black text-[10px] font-mono text-zinc-400 p-3 rounded-lg border border-zinc-900 outline-none resize-none focus:border-zinc-800 font-semibold"
          />
        </div>

        {/* Copyable JSON Record */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
              <h3 className="text-sm font-bold text-zinc-250 flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-amber-400" />
                Database JSON Record
              </h3>
              <button
                onClick={handleCopyJSON}
                id="copy-json-btn"
                className="text-xs bg-black hover:bg-zinc-900 text-amber-400 border border-zinc-800 hover:border-amber-400/30 py-1 px-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer font-bold"
              >
                {copiedJSON ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Salin JSON</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] text-zinc-500 mb-3 font-semibold">Struktur data terformat untuk penyimpanan terstruktur basis data panitia.</p>
          </div>
          <pre className="w-full h-48 bg-black text-[10px] font-mono text-amber-400 p-3 rounded-lg border border-zinc-900 overflow-auto scrollbar-thin font-bold">
            <code>{JSON.stringify(jsonRecord, null, 2)}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
