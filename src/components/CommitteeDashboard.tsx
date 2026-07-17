import React, { useState } from 'react';
import { TestResult } from '../types';
import { Search, SlidersHorizontal, Trash2, ArrowLeft, Download, RefreshCw, ChevronRight, User, Shield, Award, Sparkles, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import FinalReport from './FinalReport';

interface CommitteeDashboardProps {
  records: TestResult[];
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onSeedData: () => void;
  onBack: () => void;
}

export default function CommitteeDashboard({
  records,
  onDeleteRecord,
  onClearAll,
  onSeedData,
  onBack
}: CommitteeDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPosition, setFilterPosition] = useState<string>('All');
  const [filterClass, setFilterClass] = useState<string>('All');
  const [filterMBTI, setFilterMBTI] = useState<string>('All');
  
  // Selected record for details view
  const [selectedRecord, setSelectedRecord] = useState<TestResult | null>(null);

  // Filter and search logic
  const filteredRecords = records.filter((rec) => {
    const matchesSearch = rec.candidate.fullName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPosition = filterPosition === 'All' || rec.candidate.position === filterPosition;
    const matchesClass = filterClass === 'All' || rec.candidate.studentClass === filterClass;
    const matchesMBTI = filterMBTI === 'All' || rec.mbtiType === filterMBTI;

    return matchesSearch && matchesPosition && matchesClass && matchesMBTI;
  });

  // Extract unique MBTI types present in records for filter dropdown
  const uniqueMBTIs = Array.from(new Set(records.map((r) => r.mbtiType)));

  // Download all records as JSON file
  const handleExportAll = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `mbti_osis_vienskenrich12_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  if (selectedRecord) {
    return (
      <div className="space-y-4">
        {/* Detail view header */}
        <div className="flex items-center justify-between bg-zinc-950 border border-zinc-850 p-4 rounded-xl">
          <button
            onClick={() => setSelectedRecord(null)}
            className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Kandidat
          </button>
          <span className="text-[10px] font-mono text-zinc-500 font-bold">ID Sesi: {selectedRecord.id}</span>
        </div>

        {/* Re-use FinalReport component */}
        <FinalReport
          result={selectedRecord}
          onDone={() => setSelectedRecord(null)}
          onViewDatabase={() => setSelectedRecord(null)}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6" id="committee-dashboard-container">
      {/* Header and Quick Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-950 border border-zinc-850 p-6 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-all mb-2 cursor-pointer uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Registrasi
          </button>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-400" />
            Database Hasil Seleksi OSIS
          </h2>
          <p className="text-xs text-zinc-400">Viens Kenrich Generasi 12 ● Panel Khusus Tim Penguji</p>
        </div>

        {/* Stats widget */}
        <div className="flex gap-4">
          <div className="bg-black border border-zinc-850 px-4 py-2 rounded-xl text-center min-w-[80px]">
            <span className="text-[10px] font-bold text-zinc-500 block uppercase tracking-wider">Total</span>
            <span className="text-xl font-black text-white">{records.length}</span>
          </div>
          <div className="bg-black border border-zinc-850 px-4 py-2 rounded-xl text-center min-w-[80px]">
            <span className="text-[10px] font-bold text-zinc-500 block uppercase tracking-wider">Commander</span>
            <span className="text-xl font-black text-amber-400">
              {records.filter(r => r.candidate.position === 'Commander').length}
            </span>
          </div>
          <div className="bg-black border border-zinc-850 px-4 py-2 rounded-xl text-center min-w-[80px]">
            <span className="text-[10px] font-bold text-zinc-500 block uppercase tracking-wider">Kader</span>
            <span className="text-xl font-black text-yellow-400">
              {records.filter(r => r.candidate.position === 'Kader').length}
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Cari nama kandidat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-zinc-800 focus:border-amber-400 focus:ring-0 text-zinc-200 placeholder-zinc-600 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none transition-all"
            />
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-2">
            {records.length > 0 && (
              <button
                onClick={handleExportAll}
                className="bg-black hover:bg-zinc-900 text-amber-400 border border-zinc-800 hover:border-amber-400/30 py-2.5 px-3.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Backup (.json)</span>
              </button>
            )}

            {records.length > 0 ? (
              <button
                onClick={onClearAll}
                className="bg-rose-950/20 hover:bg-rose-950/40 text-rose-300 border border-rose-900/30 py-2.5 px-3.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset Database</span>
              </button>
            ) : (
              <button
                onClick={onSeedData}
                className="bg-amber-400/10 hover:bg-amber-400/20 text-amber-400 border border-amber-500/30 py-2.5 px-3.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                <span>Seed Simulasi Kandidat</span>
              </button>
            )}
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-zinc-900 text-xs font-bold">
          <span className="text-zinc-500 flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" /> Filter Cepat:
          </span>

          {/* Jabatan Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-zinc-500 uppercase">Jabatan</span>
            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
              className="bg-black border border-zinc-800 text-zinc-300 rounded px-2.5 py-1 outline-none text-xs"
            >
              <option value="All">Semua Jabatan</option>
              <option value="Commander">Commander</option>
              <option value="Kader">Kader</option>
            </select>
          </div>

          {/* Kelas Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-zinc-500 uppercase">Kelas</span>
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="bg-black border border-zinc-800 text-zinc-300 rounded px-2.5 py-1 outline-none text-xs"
            >
              <option value="All">Semua Kelas</option>
              <option value="X">Kelas X</option>
              <option value="XI">Kelas XI</option>
            </select>
          </div>

          {/* MBTI Filter */}
          {uniqueMBTIs.length > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-zinc-500 uppercase">MBTI</span>
              <select
                value={filterMBTI}
                onChange={(e) => setFilterMBTI(e.target.value)}
                className="bg-black border border-zinc-800 text-zinc-300 rounded px-2.5 py-1 outline-none text-xs"
              >
                <option value="All">Semua Tipe ({uniqueMBTIs.length})</option>
                {uniqueMBTIs.map((mbti) => (
                  <option key={mbti} value={mbti}>{mbti}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Database Candidates Table/List */}
      <div className="bg-zinc-950 border border-zinc-850 rounded-2xl overflow-hidden shadow-xl">
        {filteredRecords.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black text-zinc-400 text-[10px] font-bold font-mono uppercase tracking-wider border-b border-zinc-850">
                  <th className="p-4">Kandidat</th>
                  <th className="p-4">Jabatan & Kelas</th>
                  <th className="p-4">Hasil MBTI & Temperamen</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/60 font-semibold">
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-black/40 transition-all group"
                  >
                    {/* Name block */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-black border border-zinc-850 group-hover:border-amber-400/30 rounded-full flex items-center justify-center text-zinc-400 group-hover:text-amber-400 transition-all">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-zinc-200 text-sm block">
                            {record.candidate.fullName}
                          </span>
                          <span className="text-[10px] text-zinc-500 block font-mono font-bold">
                            {new Date(record.timestamp).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Class & Position */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                          record.candidate.position === 'Commander' ? 'text-amber-400' : 'text-yellow-400'
                        }`}>
                          <Shield className="w-3 h-3" />
                          {record.candidate.position}
                        </span>
                        <span className="text-xs text-zinc-400 font-bold">
                          Kelas {record.candidate.studentClass}
                        </span>
                      </div>
                    </td>

                    {/* MBTI & Temperament */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-black text-white flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-amber-400" />
                          {record.mbtiType}
                        </span>
                        <span className="text-[11px] text-zinc-400 font-bold">
                          {record.dominantTemperament}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedRecord(record)}
                          id={`detail-record-btn-${record.id}`}
                          className="bg-black hover:bg-zinc-900 text-amber-400 hover:text-amber-350 border border-zinc-800 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <span>Buka Laporan</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => onDeleteRecord(record.id)}
                          id={`delete-record-btn-${record.id}`}
                          className="text-zinc-600 hover:text-rose-400 hover:bg-rose-950/20 p-2 rounded-lg transition-all cursor-pointer"
                          title="Hapus Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Award className="w-12 h-12 text-zinc-700 mx-auto mb-3 animate-pulse" />
            <h4 className="text-zinc-300 font-bold">Database Masih Kosong</h4>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 leading-relaxed">
              Belum ada kandidat yang menyelesaikan tes kepribadian OSIS Viens Kenrich Gen 12 saat ini. Silakan seed simulasi kandidat di bawah untuk melakukan uji coba.
            </p>
            <button
              onClick={onSeedData}
              id="seed-empty-btn"
              className="mt-4 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black py-2.5 px-4 rounded-xl text-xs transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Seed Simulasi Kandidat</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
