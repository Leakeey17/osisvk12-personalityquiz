import { MBTIScore, HippocratesScore, TestResult, Candidate, Option } from '../types';
import { SCENARIOS } from '../data/scenarios';

export const MBTI_TITLES: { [key: string]: { title: string; indonesian: string; description: string } } = {
  INTJ: {
    title: "The Architect",
    indonesian: "Perancang Strategis",
    description: "Pemikir imajinatif dan strategis dengan rencana untuk segala hal. Sangat analitis, mandiri, dan didorong oleh kompetensi diri serta efisiensi."
  },
  INTP: {
    title: "The Logician",
    indonesian: "Pemikir Kritis",
    description: "Penemu kreatif dengan hasrat tak tertahankan untuk pengetahuan. Menyukai teori, logika analitis, dan selalu mencari penjelasan logis untuk segala hal."
  },
  ENTJ: {
    title: "The Commander",
    indonesian: "Pemimpin Tegas",
    description: "Pemimpin yang berani, imajinatif, dan bertekad kuat. Selalu menemukan atau menciptakan jalan keluar dalam situasi krisis serta mahir menyusun strategi besar."
  },
  ENTP: {
    title: "The Debater",
    indonesian: "Inovator Visioner",
    description: "Pemikir cerdas dan penasaran yang tidak dapat menolak tantangan intelektual. Sangat adaptif, fleksibel, serta menyukai pemecahan masalah yang out-of-the-box."
  },
  INFJ: {
    title: "The Advocate",
    indonesian: "Penjaga Harmoni",
    description: "Pribadi yang tenang dan mistis, namun sangat menginspirasi dan idealis yang tak kenal lelah. Memiliki komitmen moral yang kuat serta empati mendalam."
  },
  INFP: {
    title: "The Mediator",
    indonesian: "Penyembuh Empatis",
    description: "Orang yang puitis, baik hati, dan altruistik, selalu ingin membantu tujuan baik. Berjiwa bebas, idealis, dan mengutamakan nilai-nilai keharmonisan internal."
  },
  ENFJ: {
    title: "The Protagonist",
    indonesian: "Inspirator Karismatis",
    description: "Pemimpin yang karismatik dan menginspirasi, mampu memikat pendengarnya. Sangat peka terhadap perasaan orang lain dan andal dalam menggerakkan massa."
  },
  ENFP: {
    title: "The Campaigner",
    indonesian: "Eksplorator Kreatif",
    description: "Semangat bebas yang antusias, kreatif, dan komunikatif, selalu dapat menemukan alasan untuk tersenyum. Suka mengeksplorasi ide-ide baru bersama tim."
  },
  ISTJ: {
    title: "The Logistician",
    indonesian: "Pengatur Tertib",
    description: "Individu yang praktis dan mengutamakan fakta, keandalannya tidak dapat diragukan. Sangat berdedikasi pada tugas, aturan tertulis, dan ketertiban organisasi."
  },
  ISFJ: {
    title: "The Defender",
    indonesian: "Pelindung Setia",
    description: "Pelindung yang sangat hangat dan berdedikasi, selalu siap membela orang-orang terdekatnya. Bertanggung jawab, teliti, serta menjaga keharmonisan kelompok."
  },
  ESTJ: {
    title: "The Executive",
    indonesian: "Pengelola Efisien",
    description: "Administrator luar biasa, tidak tertandingi dalam mengelola segala sesuatu atau orang lain. Menghargai tradisi, ketertiban, kejelasan, dan efisiensi operasional."
  },
  ESFJ: {
    title: "The Consul",
    indonesian: "Penyokong Sosial",
    description: "Orang yang sangat peduli, sosial, dan populer, selalu ingin membantu. Menciptakan lingkungan yang rukun, ramah, serta mengutamakan kolaborasi aktif."
  },
  ISTP: {
    title: "The Virtuoso",
    indonesian: "Praktisi Terampil",
    description: "Eksperimenter yang berani dan praktis, menguasai semua jenis alat. Tenang menghadapi keadaan darurat, taktis, dan menyukai pendekatan praktis langsung."
  },
  ISFP: {
    title: "The Adventurer",
    indonesian: "Seniman Harmoni",
    description: "Seniman yang fleksibel dan menawan, selalu siap mengeksplorasi dan mencoba hal baru. Menghindari konflik, mengapresiasi keindahan, serta berempati tinggi."
  },
  ESTP: {
    title: "The Entrepreneur",
    indonesian: "Aksioner Berani",
    description: "Orang yang cerdas, berenergi tinggi, dan sangat perseptif, yang benar-benar menikmati hidup di ambang batas. Cepat mengambil tindakan taktis darurat."
  },
  ESFP: {
    title: "The Entertainer",
    indonesian: "Penyemangat Ceria",
    description: "Spontan, bertenaga, dan antusias—hidup di sekitar mereka tidak pernah membosankan. Suka menjadi pusat kegembiraan, memotivasi tim melalui kesenangan."
  }
};

export function calculateResults(
  candidate: Candidate,
  answers: { [key: number]: 'A' | 'B' | 'C' | 'D' }
): TestResult {
  // 1. Initialize scores
  const mbtiScore: MBTIScore = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  const hippocratesScore: HippocratesScore = { Kol: 0, San: 0, Mel: 0, Phl: 0 };

  // 2. Tallies
  SCENARIOS.forEach((scenario) => {
    const selectedOptionId = answers[scenario.id];
    if (selectedOptionId) {
      const option = scenario.options.find((opt) => opt.id === selectedOptionId);
      if (option) {
        mbtiScore[option.mbti]++;
        hippocratesScore[option.hippocrates]++;
      }
    }
  });

  // 3. Calculate Percentages
  // E_I: Max 6 questions. Let's make it robust in case of dynamic tallies
  const sumEI = (mbtiScore.E + mbtiScore.I) || 1;
  const sumSN = (mbtiScore.S + mbtiScore.N) || 1;
  const sumTF = (mbtiScore.T + mbtiScore.F) || 1;
  const sumJP = (mbtiScore.J + mbtiScore.P) || 1;

  const pctE = Math.round((mbtiScore.E / sumEI) * 100);
  const pctS = Math.round((mbtiScore.S / sumSN) * 100);
  const pctT = Math.round((mbtiScore.T / sumTF) * 100);
  const pctJ = Math.round((mbtiScore.J / sumJP) * 100);

  const mbtiType = [
    pctE >= 50 ? 'E' : 'I',
    pctS >= 50 ? 'S' : 'N',
    pctT >= 50 ? 'T' : 'F',
    pctJ >= 50 ? 'J' : 'P'
  ].join('');

  const mbtiPercentages = {
    E_I: pctE,
    S_N: pctS,
    T_F: pctT,
    J_P: pctJ
  };

  // 4. Calculate Hippocrates Temperament Dominant & Secondary
  const temps = [
    { key: 'Koleris', score: hippocratesScore.Kol, code: 'Kol' },
    { key: 'Sanguinis', score: hippocratesScore.San, code: 'San' },
    { key: 'Melankolis', score: hippocratesScore.Mel, code: 'Mel' },
    { key: 'Phlegmatis', score: hippocratesScore.Phl, code: 'Phl' }
  ];

  // Sort descending by score
  temps.sort((a, b) => b.score - a.score);

  const dominant = temps[0].key;
  const secondary = temps[1].key;
  const dominantTemperament = `${dominant}-${secondary}`;

  return {
    id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    candidate,
    timestamp: new Date().toISOString(),
    answers,
    mbtiScore,
    hippocratesScore,
    mbtiType,
    mbtiPercentages,
    dominantTemperament
  };
}// Generate the beautiful custom summary markdown requested in FASE 4
export function generateMarkdownReport(result: TestResult): string {
  const { candidate, mbtiType, mbtiPercentages, dominantTemperament, mbtiScore, hippocratesScore } = result;
  const mbtiInfo = MBTI_TITLES[mbtiType] || { title: "The Leader", indonesian: "Pemimpin", description: "" };

  // Calculate detailed percentages for MBTI types E/I, S/N, T/F, J/P
  const pE = mbtiPercentages.E_I;
  const pI = 100 - pE;
  const pS = mbtiPercentages.S_N;
  const pN = 100 - pS;
  const pT = mbtiPercentages.T_F;
  const pF = 100 - pT;
  const pJ = mbtiPercentages.J_P;
  const pP = 100 - pJ;

  // Tailored description combining MBTI and Hippocrates
  let characterDescParagraph1 = "";
  let characterDescParagraph2 = "";

  if (dominantTemperament.startsWith("Koleris")) {
    characterDescParagraph1 = `Sebagai seorang pemimpin dengan perpaduan tipe **${mbtiType} (${mbtiInfo.indonesian})** dan temperamen **${dominantTemperament}**, Anda adalah kekuatan pendorong yang dinamis di dalam tim OSIS. Anda memiliki visi yang jelas mengenai arah program kerja serta keberanian luar biasa untuk mengambil keputusan sulit di tengah krisis. Kombinasi ini membuat Anda sangat efektif sebagai pemecah kebuntuan dan penggerak utama program kerja.`;
    characterDescParagraph2 = `Namun, dorongan yang kuat ini kadang membuat Anda terlihat tidak sabar atau menuntut terhadap anggota regu yang berjalan lebih lambat. Anda unggul dalam menetapkan standar tinggi, mengelola rute logistik acara secara tegas, serta mengambil alih komando lapangan ketika situasi mendesak. Kehadiran Anda memberikan rasa aman taktis bagi anggota yang membutuhkan arahan jelas.`;
  } else if (dominantTemperament.startsWith("Sanguinis")) {
    characterDescParagraph1 = `Sebagai seorang pemimpin berkepribadian **${mbtiType} (${mbtiInfo.indonesian})** dengan temperamen **${dominantTemperament}**, Anda adalah sumber energi positif dan inspirasi utama bagi tim Anda. Anda memimpin dengan antusiasme yang menular, mampu menyatukan kubu kelas X dan XI melalui suasana ceria, serta mengubah kepanikan saat terjadi kendala panggung menjadi pertunjukan yang seru. Kreativitas Anda yang tanpa batas selalu melahirkan solusi out-of-the-box.`;
    characterDescParagraph2 = `Fokus utama Anda adalah menjaga moral dan kegembiraan kelompok tetap tinggi selama persiapan kegiatan. Anda sangat persuasif saat bernegosiasi dengan pihak luar sekolah dan piawai menyelenggarakan acara-acara spektakuler (seperti Class Meeting atau Pensi) yang menarik keterlibatan massa. Tantangan terbesar Anda terletak pada menjaga konsistensi rencana anggaran dan detail administratif.`;
  } else if (dominantTemperament.startsWith("Melankolis")) {
    characterDescParagraph1 = `Dengan perpaduan tipe **${mbtiType} (${mbtiInfo.indonesian})** dan temperamen **${dominantTemperament}**, kepemimpinan Anda didasarkan pada ketelitian data, analisis mendalam, serta integritas moral yang tinggi. Anda adalah penyeimbang logis yang meneliti sekring listrik saat padam, menghitung anggaran belanja secara rinci, serta mengorganisasi arsip dan draf LPJ secara rapi dan sunyi di tengah kesibukan organisasi.`;
    characterDescParagraph2 = `Setiap langkah kegiatan yang Anda ambil direncanakan dengan presisi tinggi demi meminimalisasi risiko kegagalan. Anda sangat teratur dalam mengelola dana usaha mandiri serta menyusun draf anggaran tertulis rupiah demi rupiah. Anda perlu berhati-hati agar tidak terjebak dalam kecemasan analitis (analysis paralysis) ketika realitas lapangan menuntut tindakan spontan yang cepat.`;
  } else { // Phlegmatis
    characterDescParagraph1 = `Sebagai seorang pemimpin tipe **${mbtiType} (${mbtiInfo.indonesian})** dengan temperamen **${dominantTemperament}**, Anda adalah pilar kedamaian, kestabilan, dan harmoni sejati di dalam OSIS. Gaya kepemimpinan Anda tenang, suportif, dan sangat mendengarkan aspirasi seluruh anggota regu. Anda menepis perang dingin kelompok angkatan melalui pendekatan personal, merangkul panitia yang lelah, serta memastikan seluruh anggota merasa aman dan nyaman.`;
    characterDescParagraph2 = `Anda lebih memilih rute kegiatan yang aman serta damai demi kenyamanan bersama ketimbang memburu kecepatan dengan mengorbankan kesolidan tim. Kesabaran Anda menenangkan kepanikan massa dalam situasi kritis laksana lentera yang teduh. Fokus utama Anda adalah menciptakan lingkungan kekeluargaan yang saling percaya, meskipun terkadang Anda cenderung menghindari konfrontasi tegas yang diperlukan dalam menegakkan kedisiplinan organisasi.`;
  }

  // Gaya Mengambil Keputusan & Manajemen Konflik
  let decisionStyle = "";
  let conflictStyle = "";
  let blindSpots = "";
  let focus3Months = "";
  let emotionalTips = "";

  if (mbtiType.includes("T")) {
    decisionStyle = `Berbasis logika objektif, efisiensi waktu, dan analisis parameter risiko. Anda mengutamakan pencapaian tujuan bersama dan perhitungan matematis yang adil di atas perasaan individu.`;
  } else {
    decisionStyle = `Berbasis empati, nilai kemanusiaan, dan keharmonisan kelompok. Anda menyentuh hati rekan tim secara personal, mendengarkan intuisi moral, serta mengupayakan kompromi agar tidak ada yang tersisih.`;
  }

  if (dominantTemperament.includes("Kol")) {
    conflictStyle = `Konfrontatif, tegas, dan berorientasi pada penyelesaian masalah secepatnya. Anda berani mengambil tanggung jawab penuh dan meredam kekacauan dengan komando langsung.`;
    blindSpots = `Kecenderungan bersikap otoriter, kurang sabar terhadap proses adaptasi anggota lain, serta berisiko mengabaikan kondisi emosional tim demi mengejar target kerja yang cepat.`;
    focus3Months = `Fokus pada pembuatan pemetaan program kerja OSIS yang terstruktur, menunjuk koordinator bidang yang kompeten, serta mendelegasikan tugas secara adil.`;
    emotionalTips = `Praktikkan jeda 5 detik sebelum merespons kritik di rapat. Sadarilah bahwa tidak semua anggota tim memiliki ritme kerja secepat Anda, dan empati adalah bagian dari efektivitas kepemimpinan.`;
  } else if (dominantTemperament.includes("San")) {
    conflictStyle = `Cenderung mencairkan konflik dengan humor, interaksi kreatif, dan komunikasi persuasif yang menyenangkan seluruh pihak agar ketegangan mereda secara alami.`;
    blindSpots = `Kelemahan pada ketahanan administrasi, ketidakstabilan fokus pada rencana jangka panjang, dan kecenderungan menghindari detail data anggaran yang rumit.`;
    focus3Months = `Mendesain konsep acara OSIS yang inovatif, ramah kolaboratif, serta mengadakan sesi upgrading pengurus untuk mempererat bonding internal.`;
    emotionalTips = `Gunakan jurnal pendamping atau sekretaris tepercaya untuk menjaga kedisiplinan jadwal Anda. Hindari membuat janji spontan yang terlalu manis kepada pengurus tanpa kalkulasi logistik.`;
  } else if (dominantTemperament.includes("Mel")) {
    conflictStyle = `Analitis dan perfeksionis. Anda mencari kebenaran faktual secara tenang, mengaudit sumber masalah, serta menetapkan aturan evaluasi formal yang jelas.`;
    blindSpots = `Kecenderungan terlalu mengkritik diri sendiri dan orang lain secara berlebihan, rentan mengalami kecemasan saat realitas lapangan tidak sesuai rencana tertulis.`;
    focus3Months = `Menyusun dokumen SOP (Standar Operasional Prosedur) administrasi OSIS yang rapi, mengaudit aset inventaris, serta meninjau anggaran secara saksama.`;
    emotionalTips = `Terimalah bahwa ketidaksempurnaan adalah bagian dari realitas organisasi. Saat terjadi kegagalan rencana, belajarlah untuk mengapresiasi usaha tim terlebih dahulu sebelum mengaudit kesalahan mereka.`;
  } else {
    conflictStyle = `Menghindari konfrontasi langsung, bertindak sebagai mediator yang sabar, serta menenangkan emosi semua pihak melalui pendekatan kekeluargaan yang damai.`;
    blindSpots = `Kesulitan mengambil keputusan tegas dalam situasi darurat, cenderung menunda teguran penting demi menjaga kedamaian semu, serta berisiko memendam stres sendiri.`;
    focus3Months = `Menyelenggarakan forum curhat berkala (kotak saran/sharing session) pengurus, menjaga kestabilan iklim kerja internal, serta menjadi jembatan damai guru dan murid.`;
    emotionalTips = `Latihlah keberanian untuk mengatakan 'tidak' demi kesehatan kepemimpinan Anda. Menegakkan aturan disiplin secara tegas bukanlah tindakan kebencian, melainkan bentuk pelindungan kepada organisasi.`;
  }

  return `### 📋 HASIL TES KEPRIBADIAN OSIS VIENS KENRICH GENERASI 12

**IDENTITAS KANDIDAT**
* **Nama Lengkap:** ${candidate.fullName}
* **Jabatan:** ${candidate.position}
* **Kelas:** ${candidate.studentClass}

**1. PROFIL PSIKOLOGIS UTAMA**
* **Tipe MBTI:** **${mbtiType} - ${mbtiInfo.title}** (${mbtiInfo.indonesian})
  * Extrovert (E) ${pE}% vs Introvert (I) ${pI}%
  * Sensing (S) ${pS}% vs Intuition (N) ${pN}%
  * Thinking (T) ${pT}% vs Feeling (F) ${pF}%
  * Judging (J) ${pJ}% vs Perceiving (P) ${pP}%
* **Temperamen Dominan:** **${dominantTemperament}**
* **Deskripsi Karakter:**
  ${characterDescParagraph1}

  ${characterDescParagraph2}

**2. ANALISIS KEPEMIMPINAN MENDALAM**
* **Gaya Mengambil Keputusan:** ${decisionStyle}
* **Manajemen Konflik & Kolaborasi:** ${conflictStyle}
* **Titik Buta (Blind Spots):** ${blindSpots}

**3. SARAN PENGEMBANGAN DIRI (PERSONALIZED)**
* **Fokus 3 Bulan Pertama:** ${focus3Months}
* **Tips Regulasi Emosi:** ${emotionalTips}

**[AREA KHUSUS PANITIA - DATABASE RECORD]**
\`\`\`json
{
  "nama": "${candidate.fullName}",
  "jabatan": "${candidate.position}",
  "kelas": "${candidate.studentClass}",
  "hasil_mbti": "${mbtiType}",
  "persentase_mbti": {"E_I": "${pE}%", "S_N": "${pS}%", "T_F": "${pT}%", "J_P": "${pJ}%"},
  "hasil_hipokrates": "${dominantTemperament}",
  "skor_hipokrates": {"Kol": ${hippocratesScore.Kol}, "San": ${hippocratesScore.San}, "Mel": ${hippocratesScore.Mel}, "Phl": ${hippocratesScore.Phl}}
}
\`\`\``;
}
