import { Scenario } from '../types';

export const SCENARIOS: Scenario[] = [
  // ==========================================
  // PHASE 1: ORIENTASI & RAPAT AWAL OSIS (1-5)
  // ==========================================
  {
    id: 1,
    title: "Rapat Perdana OSIS",
    narrative: "Hari pertama rapat kerja OSIS Viens Kenrich Gen 12. Anggota masih canggung dan malu berbicara. Bagaimana Anda mencairkan suasana?",
    options: [
      { id: 'A', text: "Mengajak semua anggota mengobrol santai dan bermain ice breaking interaktif agar suasana ramai dan akrab.", mbti: 'E', hippocrates: 'San' },
      { id: 'B', text: "Langsung memimpin rapat di depan, membakar semangat dengan memaparkan visi besar kepengurusan ini.", mbti: 'E', hippocrates: 'Kol' },
      { id: 'C', text: "Mengamati situasi terlebih dahulu, mencatat karakter tiap anggota, dan menyiapkan poin pembicaraan tertulis.", mbti: 'I', hippocrates: 'Mel' },
      { id: 'D', text: "Menunggu situasi tenang dengan sabar, tersenyum ramah agar semua anggota merasa nyaman tanpa tekanan.", mbti: 'I', hippocrates: 'Phl' }
    ]
  },
  {
    id: 2,
    title: "Pembagian Tugas Divisi",
    narrative: "Pembagian tugas untuk program kerja tahunan. Ada divisi krusial yang kekurangan anggota karena kurang diminati. Apa tindakan Anda?",
    options: [
      { id: 'A', text: "Mengevaluasi kompetensi dan minat anggota secara objektif lalu menempatkan mereka secara presisi.", mbti: 'S', hippocrates: 'Mel' },
      { id: 'B', text: "Mengusulkan sistem rotasi tugas kreatif agar seluruh anggota bisa belajar banyak keahlian baru.", mbti: 'N', hippocrates: 'San' },
      { id: 'C', text: "Memutuskan secara cepat dan menunjuk langsung beberapa anggota untuk mengisi divisi kosong agar program segera berjalan.", mbti: 'S', hippocrates: 'Kol' },
      { id: 'D', text: "Mengajak diskusi kekeluargaan untuk mencari solusi damai yang disepakati bersama tanpa ada paksaan.", mbti: 'N', hippocrates: 'Phl' }
    ]
  },
  {
    id: 3,
    title: "Anggaran Proposal Dipotong",
    narrative: "Proposal dana kegiatan HUT Sekolah yang diajukan ke Pembina OSIS dipotong anggarannya sebanyak 40%. Bagaimana keputusan Anda?",
    options: [
      { id: 'A', text: "Menghitung ulang alokasi dana secara matematis dan memangkas pengeluaran non-esensial demi efisiensi.", mbti: 'T', hippocrates: 'Kol' },
      { id: 'B', text: "Mengumpulkan tim untuk menjelaskan situasi secara transparan dan memberi semangat agar tidak berkecil hati.", mbti: 'F', hippocrates: 'Phl' },
      { id: 'C', text: "Merancang konsep acara alternatif yang lebih hemat biaya namun tetap unik, seru, dan berkesan.", mbti: 'F', hippocrates: 'San' },
      { id: 'D', text: "Menyusun laporan rincian barang secara ketat untuk diajukan kembali ke sekolah dengan argumen logis.", mbti: 'T', hippocrates: 'Mel' }
    ]
  },
  {
    id: 4,
    title: "Perubahan Jadwal LDKS",
    narrative: "Sekolah mengumumkan jadwal ujian dimajukan. Waktu persiapan LDKS yang semula satu bulan kini dipangkas menjadi hanya 1 minggu. Bagaimana Anda merespons situasi ini?",
    options: [
      { id: 'A', text: "Tetap berpegang pada draf susunan acara tertulis, memperketat kontrol pembagian tugas ke panitia.", mbti: 'J', hippocrates: 'Mel' },
      { id: 'B', text: "Secara spontan menyederhanakan rangkaian acara di tempat dan mengimprovisasi sesi agar lebih praktis.", mbti: 'P', hippocrates: 'Kol' },
      { id: 'C', text: "Menyikapi perubahan dengan antusias, mengajak tim membuat yel-yel seru agar moral kerja tetap membara.", mbti: 'P', hippocrates: 'San' },
      { id: 'D', text: "Mengikuti keputusan pembina dengan tenang, menyesuaikan jadwal perlahan, serta memastikan tim tidak panik.", mbti: 'J', hippocrates: 'Phl' }
    ]
  },
  {
    id: 5,
    title: "Perbedaan Desain PDH",
    narrative: "Desain seragam PDH OSIS menuai perbedaan pendapat. Ada kubu yang menginginkan gaya kasual modern, sementara kubu lain ingin gaya formal. Apa langkah yang Anda ambil?",
    options: [
      { id: 'A', text: "Mengadakan musyawarah terbuka, membiarkan perwakilan kubu presentasi, lalu mengambil keputusan lewat voting.", mbti: 'E', hippocrates: 'San' },
      { id: 'B', text: "Mengambil keputusan akhir secara mandiri dengan cepat untuk menghemat waktu pengerjaan produksi seragam.", mbti: 'E', hippocrates: 'Kol' },
      { id: 'C', text: "Menganalisis detail bahan kain, ketahanan, biaya produksi, serta fungsionalitas kedua desain secara mendalam.", mbti: 'I', hippocrates: 'Mel' },
      { id: 'D', text: "Mendengarkan keluhan kedua belah pihak dengan sabar lalu mengusulkan desain gabungan yang damai bagi semua.", mbti: 'I', hippocrates: 'Phl' }
    ]
  },

  // ==========================================
  // PHASE 2: PERSIAPAN CLASS MEETING (6-10)
  // ==========================================
  {
    id: 6,
    title: "Kelalaian Logistik",
    narrative: "Koordinator perlengkapan lupa membawa kunci gudang penyimpanan barang saat hari persiapan pameran sekolah dimulai. Bagaimana Anda mengatasi kendala ini?",
    options: [
      { id: 'A', text: "Memeriksa daftar inventaris cadangan yang bisa segera dipakai, lalu membuat SOP pengamanan kunci yang ketat.", mbti: 'S', hippocrates: 'Mel' },
      { id: 'B', text: "Menenangkan panitia dengan mengusulkan ide dekorasi kreatif alternatif dari barang-barang di sekitar sekolah.", mbti: 'N', hippocrates: 'San' },
      { id: 'C', text: "Mengambil alih koordinasi lapangan untuk segera mencari opsi sewa alat luar demi menghemat waktu.", mbti: 'S', hippocrates: 'Kol' },
      { id: 'D', text: "Menghampiri koordinator tersebut secara pribadi untuk menenangkannya, lalu mengajak tim mencari solusi bersama.", mbti: 'N', hippocrates: 'Phl' }
    ]
  },
  {
    id: 7,
    title: "Penentuan Lomba",
    narrative: "Terjadi perdebatan lomba Class Meeting. Divisi Olahraga ingin futsal kompetitif, sedangkan Divisi Seni ingin akustik santai. Lomba mana yang akhirnya Anda pilih?",
    options: [
      { id: 'A', text: "Memilih futsal kompetitif karena olahraga terbukti paling efektif memicu antusiasme siswa secara luas.", mbti: 'T', hippocrates: 'Kol' },
      { id: 'B', text: "Menganalisis angket minat siswa secara objektif untuk mengambil keputusan yang paling adil berdasarkan data.", mbti: 'T', hippocrates: 'Mel' },
      { id: 'C', text: "Memilih lomba akustik karena menciptakan atmosfer sekolah yang damai, tenang, dan minim gesekan fisik.", mbti: 'F', hippocrates: 'Phl' },
      { id: 'D', text: "Menggabungkan keduanya menjadi rangkaian acara kreatif, seperti kompetisi futsal yang diiringi live akustik.", mbti: 'F', hippocrates: 'San' }
    ]
  },
  {
    id: 8,
    title: "Panitia yang Kelelahan",
    narrative: "Di tengah padatnya persiapan acara, salah satu panitia andalan Anda sering absen karena kondisi fisiknya menurun drastis. Bagaimana cara Anda menanganinya?",
    options: [
      { id: 'A', text: "Memetakan ulang pembagian tugasnya secara presisi dan memindahkan beban kerjanya ke panitia lain secara adil.", mbti: 'J', hippocrates: 'Mel' },
      { id: 'B', text: "Mengubah perannya secara fleksibel ke bagian yang lebih ringan agar ia bisa bekerja santai sesuai staminanya.", mbti: 'P', hippocrates: 'Phl' },
      { id: 'C', text: "Mengirimkan pesan semangat yang lucu serta membawakan makanan favoritnya agar ia kembali ceria.", mbti: 'P', hippocrates: 'San' },
      { id: 'D', text: "Mengambil alih pekerjaannya secara tegas dan meminta panitia lain meningkatkan kecepatan kerja demi mengejar tenggat.", mbti: 'J', hippocrates: 'Kol' }
    ]
  },
  {
    id: 9,
    title: "Gesekan Senior & Junior",
    narrative: "Pengurus OSIS kelas XI (senior) menuduh pengurus kelas X (junior) lambat bekerja, sedangkan kelas X merasa terlalu didekte. Bagaimana Anda meredam konflik internal ini?",
    options: [
      { id: 'A', text: "Mengadakan permainan kelompok seru di sela rapat untuk mencairkan suasana kaku dan membangun keakraban.", mbti: 'E', hippocrates: 'San' },
      { id: 'B', text: "Mengumpulkan kedua pihak dalam rapat resmi, membacakan deskripsi tugas, dan menegaskan aturan disiplin tim.", mbti: 'E', hippocrates: 'Kol' },
      { id: 'C', text: "Mengamati interaksi mereka dari jauh untuk memahami akar masalah sebelum mendekati ketua angkatan masing-masing.", mbti: 'I', hippocrates: 'Mel' },
      { id: 'D', text: "Mendatangi kedua kubu secara santai sambil membawakan minuman dingin, meminta mereka menurunkan ego demi program kerja.", mbti: 'I', hippocrates: 'Phl' }
    ]
  },
  {
    id: 10,
    title: "Kerusakan Dekorasi",
    narrative: "Hiasan utama panggung Class Meeting yang dibuat selama seminggu rusak tersiram air hujan deras semalam. Acara dimulai besok pagi. Apa solusi taktis Anda?",
    options: [
      { id: 'A', text: "Memeriksa tingkat kerusakan secara detail dan memandu perbaikan bagian dekorasi yang masih bisa diselamatkan.", mbti: 'S', hippocrates: 'Mel' },
      { id: 'B', text: "Menemukan ide konsep dekorasi baru yang minimalis dan estetik yang bisa dibuat cepat dalam waktu beberapa jam.", mbti: 'N', hippocrates: 'San' },
      { id: 'C', text: "Menggerakkan seluruh anggota panitia untuk lembur malam ini guna membuat dekorasi baru dengan cepat.", mbti: 'S', hippocrates: 'Kol' },
      { id: 'D', text: "Menenangkan panitia yang cemas dan lelah, meyakinkan mereka bahwa panggung sederhana pun tetap akan meriah.", mbti: 'N', hippocrates: 'Phl' }
    ]
  },

  // ==========================================
  // PHASE 3: HUBUNGAN EKSTERNAL & NEGOSIASI (11-15)
  // ==========================================
  {
    id: 11,
    title: "Negosiasi Kepala Sekolah",
    narrative: "Kepala Sekolah menolak rencana konser musik internal OSIS karena khawatir mengganggu kegiatan belajar mengajar (KBM). Bagaimana Anda menegosiasikannya?",
    options: [
      { id: 'A', text: "Menyajikan draf proposal jadwal yang sangat logis dan terperinci di hari Sabtu agar sama sekali tidak mengganggu KBM.", mbti: 'T', hippocrates: 'Mel' },
      { id: 'B', text: "Menemui Kepala Sekolah dengan santun, menjelaskan aspirasi seni siswa dengan penuh rasa hormat dan empati.", mbti: 'F', hippocrates: 'Phl' },
      { id: 'C', text: "Memaparkan potensi publikasi kreatif sekolah di media sosial jika acara dikemas dengan inovatif dan modern.", mbti: 'F', hippocrates: 'San' },
      { id: 'D', text: "Menawarkan komitmen jaminan kebersihan dan keamanan yang dikontrol ketat oleh seluruh panitia sebagai jaminan.", mbti: 'T', hippocrates: 'Kol' }
    ]
  },
  {
    id: 12,
    title: "Pengelolaan Dana Usaha",
    narrative: "OSIS berhasil mengumpulkan keuntungan jualan merchandise sebesar 5 juta rupiah. Bagaimana pengelolaan dana tersebut?",
    options: [
      { id: 'A', text: "Mencatat kas secara ketat dan membekukan dana tersebut sebagai tabungan kas darurat yang tidak boleh diganggu.", mbti: 'J', hippocrates: 'Mel' },
      { id: 'B', text: "Mengalokasikan dana secara fleksibel untuk kebutuhan konsumsi spontan anggota saat bertugas di lapangan.", mbti: 'P', hippocrates: 'Phl' },
      { id: 'C', text: "Membuat lomba seru berhadiah menarik di media sosial OSIS untuk meningkatkan interaksi aktif siswa.", mbti: 'P', hippocrates: 'San' },
      { id: 'D', text: "Memutarkan kembali dana tersebut sebagai modal proyek jualan berikutnya agar keuntungan bertambah ganda.", mbti: 'J', hippocrates: 'Kol' }
    ]
  },
  {
    id: 13,
    title: "Pemilihan Penampil Utama",
    narrative: "Panitia berdebat sengit antara mengundang grup band luar yang populer atau memfokuskan panggung untuk bakat siswa sendiri. Keputusan apa yang Anda ambil?",
    options: [
      { id: 'A', text: "Mengusulkan panggung kolaborasi kreatif: band luar tampil berkolaborasi dengan grup musik sekolah.", mbti: 'E', hippocrates: 'San' },
      { id: 'B', text: "Memutuskan mengundang band luar populer demi menjamin kesuksesan penjualan tiket acara secara instan.", mbti: 'E', hippocrates: 'Kol' },
      { id: 'C', text: "Membuat jadwal seleksi dan audisi internal yang terstruktur agar penampilan siswa sekolah tetap berkelas.", mbti: 'I', hippocrates: 'Mel' },
      { id: 'D', text: "Mengadakan musyawarah kekeluargaan yang damai, membiarkan semua sepakat tanpa ada rasa terpaksa.", mbti: 'I', hippocrates: 'Phl' }
    ]
  },
  {
    id: 14,
    title: "Penawaran Sponsor Menantang",
    narrative: "Sebuah brand sponsor menawarkan dana besar, dengan syarat memasang baliho promosi mencolok di pintu gerbang utama sekolah. Bagaimana Anda menanggapi tawaran ini?",
    options: [
      { id: 'A', text: "Menolak tawaran secara tegas karena merusak ketertiban visual lingkungan sekolah yang wajib dijaga kerapiannya.", mbti: 'S', hippocrates: 'Mel' },
      { id: 'B', text: "Menawarkan kompromi promosi digital kreatif di media sosial OSIS sebagai pengganti baliho fisik di gerbang.", mbti: 'N', hippocrates: 'San' },
      { id: 'C', text: "Menerima langsung syarat sponsor demi mengamankan anggaran acara tanpa terlalu memusingkan keluhan visual.", mbti: 'S', hippocrates: 'Kol' },
      { id: 'D', text: "Mendiskusikan opsi ukuran baliho yang lebih kecil dan diletakkan di sudut gerbang yang tidak mengganggu estetika.", mbti: 'N', hippocrates: 'Phl' }
    ]
  },
  {
    id: 15,
    title: "Mati Lampu Saat Lomba",
    narrative: "Di tengah acara lomba menyanyi, listrik sekolah mendadak padam total. Suasana aula menjadi gelap dan penonton mulai gaduh. Apa tindakan darurat pertama Anda?",
    options: [
      { id: 'A', text: "Menggunakan megafon darurat untuk memberikan instruksi tenang dan sistematis kepada seluruh penonton.", mbti: 'T', hippocrates: 'Kol' },
      { id: 'B', text: "Mengajak panitia dan penonton menyalakan senter HP bersama ke arah panggung, mengubah momen menjadi syahdu.", mbti: 'F', hippocrates: 'San' },
      { id: 'C', text: "Menghampiri peserta lomba yang terhenti di panggung untuk menenangkannya secara pribadi agar ia merasa aman.", mbti: 'F', hippocrates: 'Phl' },
      { id: 'D', text: "Segera menuju ruang instalasi listrik bersama penjaga sekolah untuk mencari penyebab korsleting secara teknis.", mbti: 'T', hippocrates: 'Mel' }
    ]
  },

  // ==========================================
  // PHASE 4: KRISIS & HAMBATAN TEKNIS (16-20)
  // ==========================================
  {
    id: 16,
    title: "Pembatalan Stan Bazar",
    narrative: "Menjelang hari-H festival bazar sekolah, lima stan kuliner eksternal mendadak membatalkan partisipasi mereka. Bagaimana Anda menyiasati kekosongan stan tersebut?",
    options: [
      { id: 'A', text: "Menganalisis sisa stan kosong, menata ulang dekorasi tata letak agar bazar tidak terlihat lowong secara visual.", mbti: 'J', hippocrates: 'Mel' },
      { id: 'B', text: "Menghubungi pengurus kelas X & XI secara spontan untuk membuka stan jajanan kreatif perwakilan tiap kelas.", mbti: 'P', hippocrates: 'San' },
      { id: 'C', text: "Menghubungi rekan usaha kuliner lain secara cepat agar langsung mengisi stan kosong dalam waktu sisa.", mbti: 'P', hippocrates: 'Kol' },
      { id: 'D', text: "Menenangkan panitia bazar, mengupayakan pembagian kompensasi stan secara kekeluargaan kepada tenant sisa.", mbti: 'J', hippocrates: 'Phl' }
    ]
  },
  {
    id: 17,
    title: "Kabar Miring di Medsos",
    narrative: "Muncul rumor anonim di media sosial sekolah yang menuduh panitia OSIS tidak adil dalam menentukan juara lomba Class Meeting. Bagaimana sikap Anda untuk meredam kegaduhan ini?",
    options: [
      { id: 'A', text: "Mendatangi perwakilan kelas yang merasa kecewa secara kekeluargaan, mendengarkan keluh kesah, dan meredam ketegangan.", mbti: 'E', hippocrates: 'Phl' },
      { id: 'B', text: "Membuat video klarifikasi resmi yang tegas dan lugas di akun OSIS untuk membantah tuduhan tidak berdasar.", mbti: 'E', hippocrates: 'Kol' },
      { id: 'C', text: "Menyusun infografis transparan berisi rincian poin penilaian juri secara objektif dan mengunggahnya ke publik.", mbti: 'I', hippocrates: 'Mel' },
      { id: 'D', text: "Menanggapi komentar miring secara santai dan ramah, mengajak siswa berdiskusi hangat lewat sesi tanya-jawab medsos.", mbti: 'I', hippocrates: 'San' }
    ]
  },
  {
    id: 18,
    title: "Hujan Deras Saat Pensi",
    narrative: "Acara pensi luar ruangan baru dimulai saat hujan deras tiba-tiba mengguyur. Peralatan elektronik panggung mulai basah. Langkah apa yang segera Anda lakukan?",
    options: [
      { id: 'A', text: "Segera mengomando pemindahan seluruh acara ke dalam aula sekolah sesuai rencana cadangan (Plan B).", mbti: 'S', hippocrates: 'Mel' },
      { id: 'B', text: "Mengubah konsep secara instan menjadi akustik santai di koridor sekolah sambil menunggu hujan reda.", mbti: 'N', hippocrates: 'San' },
      { id: 'C', text: "Menginstruksikan panitia menutup kabel dengan terpal darurat dan melanjutkan acara saat hujan mereda sedikit.", mbti: 'S', hippocrates: 'Kol' },
      { id: 'D', text: "Membagikan jas hujan sisa panitia kepada guru serta penonton terdekat demi kenyamanan fisik mereka.", mbti: 'N', hippocrates: 'Phl' }
    ]
  },
  {
    id: 19,
    title: "Kamera Utama Hilang Kabar",
    narrative: "Saat puncak acara dimulai, koordinator dokumentasi tidak bisa dihubungi dan belum hadir, padahal kamera utama ada padanya. Apa keputusan taktis Anda saat itu?",
    options: [
      { id: 'A', text: "Memutuskan memakai kamera HP panitia sisa untuk mengabadikan momen, mengutamakan dokumentasi tetap jalan.", mbti: 'T', hippocrates: 'Kol' },
      { id: 'B', text: "Menghubungi ekstrakurikuler fotografi sekolah untuk meminjam kamera cadangan segera guna menyelamatkan dokumentasi.", mbti: 'F', hippocrates: 'San' },
      { id: 'C', text: "Melacak keberadaan panitia tersebut secara terstruktur dengan menghubungi kerabat terdekatnya secara logis.", mbti: 'T', hippocrates: 'Mel' },
      { id: 'D', text: "Meminta panitia tetap tenang dan membagi tugas dokumentasi darurat menggunakan alat seadanya secara ceria.", mbti: 'F', hippocrates: 'Phl' }
    ]
  },
  {
    id: 20,
    title: "Selisih Uang Kas",
    narrative: "Terjadi selisih dana kas sebesar 500 ribu rupiah dalam laporan keuangan Class Meeting. Anggota mulai saling mencurigai. Bagaimana Anda menyelesaikan konflik finansial ini?",
    options: [
      { id: 'A', text: "Melakukan audit nota belanja secara teliti, membandingkan bukti transaksi riil untuk membongkar kesalahan input.", mbti: 'J', hippocrates: 'Mel' },
      { id: 'B', text: "Mempercayai bendahara sepenuhnya berdasarkan persahabatan, menenangkan anggota bahwa ini murni kelalaian input.", mbti: 'P', hippocrates: 'San' },
      { id: 'C', text: "Mengumumkan bahwa masalah anggaran di bawah tanggung jawab Anda, meminta panitia fokus menyelesaikan sisa program.", mbti: 'P', hippocrates: 'Kol' },
      { id: 'D', text: "Mengadakan diskusi tertutup secara kekeluargaan, memberikan waktu bendahara memeriksa buku kas tanpa intimidasi.", mbti: 'J', hippocrates: 'Phl' }
    ]
  },

  // ==========================================
  // PHASE 5: EVALUASI & LPJ (21-25)
  // ==========================================
  {
    id: 21,
    title: "LPJ Belum Lengkap",
    narrative: "Sebelum laporan pertanggungjawaban (LPJ) diserahkan ke pembina, Anda mendapati satu divisi belum menandatangani berkas. Apa yang Anda lakukan untuk melengkapinya?",
    options: [
      { id: 'A', text: "Berkoordinasi dengan sekretaris untuk melengkapi berkas secara cepat sebelum batas akhir pengumpulan.", mbti: 'E', hippocrates: 'San' },
      { id: 'B', text: "Menghubungi penanggung jawab divisi secara tegas, memintanya datang ke sekolah untuk menyelesaikannya langsung.", mbti: 'E', hippocrates: 'Kol' },
      { id: 'C', text: "Mengecek berkas secara mandiri dan membetulkan bagian yang rumpang berdasarkan contoh LPJ tahun lalu.", mbti: 'I', hippocrates: 'Mel' },
      { id: 'D', text: "Membantu melengkapi berkas tersebut dengan sabar bersama sekretaris demi keharmonisan administrasi.", mbti: 'I', hippocrates: 'Phl' }
    ]
  },
  {
    id: 22,
    title: "Arsip Dokumentasi",
    narrative: "Seluruh program kerja OSIS telah selesai. Banyak dokumen, berkas proposal, dan file foto yang masih berserakan. Bagaimana Anda mengelola seluruh arsip tersebut?",
    options: [
      { id: 'A', text: "Mengelompokkan berkas fisik berdasarkan tanggal pelaksanaan dan menyimpannya rapi di lemari arsip OSIS.", mbti: 'S', hippocrates: 'Mel' },
      { id: 'B', text: "Membuat folder penyimpanan awan (Google Drive) terstruktur agar mudah diakses oleh pengurus generasi berikutnya.", mbti: 'N', hippocrates: 'San' },
      { id: 'C', text: "Mengajak seluruh pengurus melakukan piket bersama membersihkan ruang OSIS secara kilat agar bersih kembali.", mbti: 'S', hippocrates: 'Kol' },
      { id: 'D', text: "Duduk santai berkumpul bersama anggota, mengenang perjuangan dan keseruan program kerja yang telah sukses dilalui.", mbti: 'N', hippocrates: 'Phl' }
    ]
  },
  {
    id: 23,
    title: "Visi Kepemimpinan OSIS",
    narrative: "Di akhir kepengurusan, Anda diminta menuliskan satu prinsip utama sebagai warisan kepemimpinan Anda untuk OSIS berikutnya. Prinsip mana yang paling mewakili visi Anda?",
    options: [
      { id: 'A', text: "Profesionalitas: Menegakkan aturan organisasi secara tegas, logis, dan objektif demi hasil kerja yang unggul.", mbti: 'T', hippocrates: 'Kol' },
      { id: 'B', text: "Kekeluargaan: Membangun kenyamanan kerja yang penuh empati, merangkul anggota, serta menjaga harmoni tim.", mbti: 'F', hippocrates: 'Phl' },
      { id: 'C', text: "Inovasi: Menjadi wadah kreasi yang ceria, memicu inovasi out-of-the-box, serta menyelenggarakan kegiatan spektakuler.", mbti: 'F', hippocrates: 'San' },
      { id: 'D', text: "Integritas: Menjaga kerapian administrasi, kedalaman analisis data, serta kejujuran mutlak dalam bertugas.", mbti: 'T', hippocrates: 'Mel' }
    ]
  },
  {
    id: 24,
    title: "Menghadapi Kritik Pembina",
    narrative: "Saat sidang evaluasi LPJ, Pembina OSIS mengkritik keras kurangnya koordinasi lapangan pada salah satu divisi acara Anda. Bagaimana Anda merespons kritik tersebut?",
    options: [
      { id: 'A', text: "Menerima kritik dengan lapang dada, mencatat poin evaluasi secara mendetail untuk panduan generasi depan.", mbti: 'J', hippocrates: 'Mel' },
      { id: 'B', text: "Tersenyum dan menganggap kritik tersebut sebagai proses belajar yang berharga untuk mendewasakan karakter.", mbti: 'P', hippocrates: 'San' },
      { id: 'C', text: "Menjawab kritik secara tegas dan lugas, menjelaskan kendala riil di lapangan mengapa keputusan tersebut diambil.", mbti: 'P', hippocrates: 'Kol' },
      { id: 'D', text: "Mengangguk hormat, meminta maaf atas kelalaian koordinasi demi meredakan suasana persidangan agar kembali damai.", mbti: 'J', hippocrates: 'Phl' }
    ]
  },
  {
    id: 25,
    title: "Serah Terima Jabatan",
    narrative: "Hari Sertijab OSIS Viens Kenrich Gen 12 tiba. Sebelum melangkah memberikan estafet kepemimpinan, apa kalimat penutup Anda?",
    options: [
      { id: 'A', text: "Terima kasih atas dedikasi luar biasa kalian! Pertahankan standar disiplin tinggi ini demi nama baik sekolah kita!", mbti: 'J', hippocrates: 'Kol' },
      { id: 'B', text: "Pengalaman ini sungguh berkesan dan seru! Terima kasih telah berbagi tawa dan cerita gila bersama saya! Tetap kompak!", mbti: 'P', hippocrates: 'San' },
      { id: 'C', text: "Terima kasih atas ketulusan dan kesabaran kalian. Ikatan kekeluargaan kita adalah pencapaian terbesar kepengurusan ini.", mbti: 'P', hippocrates: 'Phl' },
      { id: 'D', text: "Arsip kerja dan evaluasi detail ini adalah landasan kokoh bagi kesuksesan pengurus berikutnya. Selamat berjuang.", mbti: 'J', hippocrates: 'Mel' }
    ]
  }
];
