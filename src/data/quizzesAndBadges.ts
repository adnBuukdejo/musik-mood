import {
  BadgeItem,
  PersonalityQuestion,
  PersonalityResult,
  QuickFactCard,
  QuizQuestion,
} from '../types/music';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'cerita',
    genreId: 'lofi',
    question:
      'Kenapa di lagu Lo-Fi sering ada suara rintik hujan atau gemeresik kaset lama?',
    hint: 'Ingat suasana kamar yang nyaman saat sedang hujan sore.',
    options: [
      'Karena alat perekamnya rusak tidak sengaja',
      'Supaya otak merasa nyaman, tidak kesepian, dan lebih rileks',
      'Untuk mengetes volume speaker agar lebih keras',
      'Karena semua lagu Lo-Fi harus direkam di luar ruangan',
    ],
    correctIndex: 1,
    explanation:
      'Tepat! Suara hujan dan tekstur hangat itu sengaja ditambahkan supaya otak merasa tenang dan nyaman saat belajar atau beristirahat.',
  },
  {
    id: 'q2',
    type: 'tebak-suara',
    genreId: 'nusantara',
    question:
      'Putar contoh nada di bawah ini! Suara tangga nada pentatonik yang bergema seperti perunggu dan bambu ini berasal dari genre apa?',
    hint: 'Tangga nadanya memakai 5 nada yang terasa sangat khas Indonesia.',
    options: ['Rock & Indie', 'Musik Nusantara', 'Hip-Hop & Rap', 'Musik Pop'],
    correctIndex: 1,
    explanation:
      'Keren! Itu adalah tangga nada pentatonik khas Musik Nusantara seperti Gamelan dan Angklung yang lembut menenangkan.',
  },
  {
    id: 'q3',
    type: 'cerita',
    genreId: 'jazz',
    question:
      'Di musik Jazz, pemain sering menciptakan nada secara spontan tanpa membaca catatan. Kemampuan ini disebut apa?',
    hint: 'Mirip seperti mengobrol santai dengan teman tanpa menghafal teks.',
    options: ['Improvisasi', 'Distorsi', 'Koreografi', 'Monolog'],
    correctIndex: 0,
    explanation:
      'Betul banget! Improvisasi membuat penampilan Jazz selalu terasa hidup dan unik setiap kali dimainkan.',
  },
  {
    id: 'q4',
    type: 'tebak-suara',
    genreId: 'reggae',
    question:
      'Dengarkan irama gitar yang jatuh di sela-sela ketukan (mengayun santai ala pantai) ini. Genre apakah ini?',
    hint: 'Berasal dari Jamaika dan diakui UNESCO karena pesan damainya.',
    options: ['Musik Klasik', 'Musik Reggae', 'Hip-Hop & Rap', 'Lo-Fi & Chillout'],
    correctIndex: 1,
    explanation:
      'Benar! Petikan pendek yang mengayun (off-beat) adalah ciri khas paling seru dari musik Reggae.',
  },
  {
    id: 'q5',
    type: 'cerita',
    genreId: 'nusantara',
    question:
      'Rekaman musik tradisional Indonesia apa yang pernah dibawa oleh wahana antariksa NASA Voyager ke luar angkasa?',
    hint: 'Alat musik pukul dari perunggu yang terkenal dari Jawa dan Bali.',
    options: ['Gamelan', 'Gitar Listrik', 'Saksofon', 'Turntable DJ'],
    correctIndex: 0,
    explanation:
      'Hebat! Rekaman Gamelan Jawa terpilih masuk ke piringan emas Voyager untuk memperkenalkan suara budaya Bumi ke luar angkasa.',
  },
  {
    id: 'q6',
    type: 'cerita',
    genreId: 'pop',
    question:
      'Mengapa dulu durasi rata-rata lagu Pop sering dibuat sekitar 3 menit saja?',
    hint: 'Berhubungan dengan benda bulat tempat menyimpan lagu zaman dulu.',
    options: [
      'Karena penyanyi tidak boleh bernyanyi lebih dari 3 menit',
      'Karena kapasitas piringan hitam lama hanya muat sekitar 3 menit per sisi',
      'Karena aturan lomba menyanyi internasional',
      'Supaya baterai HP tidak cepat habis',
    ],
    correctIndex: 1,
    explanation:
      'Cerdas! Piringan hitam berukuran kecil zaman dulu memang hanya muat sekitar 3 menit lagu di satu sisinya.',
  },
  {
    id: 'q7',
    type: 'tebak-suara',
    genreId: 'lofi',
    question:
      'Dengarkan akor lembut berpadu rintik hujan pelan ini. Genre mana yang paling cocok dengan suara tersebut?',
    hint: 'Teman paling pas saat mengerjakan PR atau sebelum tidur.',
    options: ['Rock & Indie', 'Lo-Fi & Chillout', 'Hip-Hop & Rap', 'Musik Pop'],
    correctIndex: 1,
    explanation:
      'Pas sekali! Tempo pelan, nada hangat, dan suara hujan adalah resep utama musik Lo-Fi.',
  },
  {
    id: 'q8',
    type: 'cerita',
    genreId: 'hiphop',
    question:
      'Selain musik Rap dan DJ, dua unsur lain yang membentuk budaya Hip-Hop sejak awal adalah...',
    hint: 'Satu berupa tarian akrobatik, satu lagi seni gambar di dinding.',
    options: [
      'Orkestra dan Balet',
      'Breakdance dan Seni Grafiti',
      'Wayang dan Paduan Suara',
      'Senam Pagi dan Lukisan Cat Air',
    ],
    correctIndex: 1,
    explanation:
      'Mantap! Budaya Hip-Hop punya 4 pilar keren: MC (Rap), DJ, Breakdance, dan Grafiti.',
  },
];

export const PERSONALITY_QUESTIONS: PersonalityQuestion[] = [
  {
    id: 'p1',
    prompt: 'Saat bel pulang sekolah berbunyi, kegiatan santai mana yang paling pengen kamu lakukan?',
    options: [
      {label: 'Rebahan di kamar sambil lihat hujan di luar jendela', genreTarget: 'lofi'},
      {label: 'Ngobrol seru dan ketawa bareng teman di jalan pulang', genreTarget: 'pop'},
      {label: 'Main musik, gambar, atau bikin sesuatu yang kreatif', genreTarget: 'jazz'},
      {label: 'Jalan-jalan ke tempat asri atau latihan ekskul seni', genreTarget: 'nusantara'},
      {label: 'Olahraga ringan atau gerak aktif biar segar lagi', genreTarget: 'rock'},
    ],
  },
  {
    id: 'p2',
    prompt: 'Kalau hidupmu hari ini dijadikan warna langit, warna apa yang paling cocok?',
    options: [
      {label: 'Biru senja yang adem dan kalem', genreTarget: 'lofi'},
      {label: 'Kuning cerah penuh sinar matahari pagi', genreTarget: 'pop'},
      {label: 'Oranye hangat seperti lampu kafe sore', genreTarget: 'jazz'},
      {label: 'Hijau daun rindang setelah hujan', genreTarget: 'nusantara'},
      {label: 'Biru laut dengan angin kencang yang menyegarkan', genreTarget: 'rock'},
    ],
  },
  {
    id: 'p3',
    prompt: 'Cara belajarmu kalau lagi malas atau capek biasanya gimana?',
    options: [
      {label: 'Pelan-pelan saja ditemani teh hangat dan suara tenang', genreTarget: 'lofi'},
      {label: 'Cari bagian yang paling seru dan gampang diingat dulu', genreTarget: 'pop'},
      {label: 'Bikin catatan warna-warni sesuai gayaku sendiri', genreTarget: 'jazz'},
      {label: 'Belajar kelompok bareng teman biar saling bantu', genreTarget: 'nusantara'},
      {label: 'Diselingi gerak atau kuis cepat biar nggak ngantuk', genreTarget: 'rock'},
    ],
  },
  {
    id: 'p4',
    prompt: 'Jika bisa memilih satu alat musik untuk langsung mahir hari ini, kamu pilih...',
    options: [
      {label: 'Piano elektrik dengan suara lembut', genreTarget: 'lofi'},
      {label: 'Gitar akustik buat nyanyi bareng teman', genreTarget: 'pop'},
      {label: 'Saksofon yang nadanya merdu dan unik', genreTarget: 'jazz'},
      {label: 'Angklung atau Gamelan buat main bareng sekelas', genreTarget: 'nusantara'},
      {label: 'Drum atau gitar listrik yang penuh energi', genreTarget: 'rock'},
    ],
  },
];

export const PERSONALITY_RESULTS: Record<PersonalityResult['genreTarget'], PersonalityResult> = {
  lofi: {
    genreTarget: 'lofi',
    title: 'Jiwa Lo-Fi yang Damai',
    description:
      'Kamu suka suasana tenang, nggak suka terburu-buru, dan jago menjaga ketenangan di tengah hari yang sibuk.',
    activityTip: 'Coba nyalakan latar "Hujan Sore & Piano" di menu Musik & Istirahat saat membaca.',
    accentHex: '#0D9488',
  },
  pop: {
    genreTarget: 'pop',
    title: 'Sahabat Pop yang Ceria',
    description:
      'Kamu mudah akrab dengan siapa saja, suka hal-hal yang positif, dan cepat menularkan semangat baik ke temanmu.',
    activityTip: 'Coba buka Kartu Fakta Kilat atau putar tempo ceria di Studio Campur Nada!',
    accentHex: '#EA580C',
  },
  jazz: {
    genreTarget: 'jazz',
    title: 'Pemikir Jazz yang Kreatif',
    description:
      'Kamu punya cara berpikir unik dan suka kebebasan berkreasi tanpa harus kaku mengikuti satu cara saja.',
    activityTip: 'Eksperimen dengan mencampur berbagai lapisan alat musik di Studio Campur Nada.',
    accentHex: '#D97706',
  },
  nusantara: {
    genreTarget: 'nusantara',
    title: 'Harmoni Nusantara yang Hangat',
    description:
      'Kamu menghargai kebersamaan, menyukai ketenangan alam, dan bangga terhadap kekayaan cerita budaya.',
    activityTip: 'Coba dengarkan simulasi nada pentatonik Nusantara dan kuis tebak suara!',
    accentHex: '#B45309',
  },
  rock: {
    genreTarget: 'rock',
    title: 'Energi Rock & Indie yang Berani',
    description:
      'Kamu punya semangat besar, suka tantangan seru, dan butuh aktivitas interaktif supaya tidak cepat bosan.',
    activityTip: 'Naikkan tempo di Studio Campur Nada ke 120 BPM dan selesaikan semua kuis santai!',
    accentHex: '#0284C7',
  },
};

export const QUICK_FACT_CARDS: QuickFactCard[] = [
  {
    id: 'qf1',
    genreName: 'Musik Nusantara',
    title: 'Musik Bumi di Luar Angkasa',
    fact: 'Rekaman Gamelan Jawa pernah dikirim NASA lewat wahana Voyager pada 1977 untuk memperkenalkan musik manusia ke luar angkasa!',
    accentHex: '#B45309',
  },
  {
    id: 'qf2',
    genreName: 'Lo-Fi & Chillout',
    title: 'Hujan Buatan untuk Otak Tenang',
    fact: 'Suara rintik hujan dan kaset tua di musik Lo-Fi membantu otak merasa hangat sehingga stres belajar cepat berkurang.',
    accentHex: '#0D9488',
  },
  {
    id: 'qf3',
    genreName: 'Musik Klasik',
    title: 'Komposer Cilik Usia 5 Tahun',
    fact: 'Mozart sudah bisa menulis karya musik pertamanya saat masih berumur 5 tahun, seumuran anak TK!',
    accentHex: '#4F46E5',
  },
  {
    id: 'qf4',
    genreName: 'Musik Reggae',
    title: 'Musik Damai Pilihan Dunia',
    fact: 'Reggae resmi diakui UNESCO sebagai warisan budaya dunia karena pesan persahabatan dan kedamaiannya.',
    accentHex: '#16A34A',
  },
  {
    id: 'qf5',
    genreName: 'Musik Pop',
    title: 'Rahasia Lagu 3 Menit',
    fact: 'Dulu lagu Pop dibuat sekitar 3 menit karena piringan hitam kecil hanya muat 3 menit lagu di satu sisi.',
    accentHex: '#EA580C',
  },
  {
    id: 'qf6',
    genreName: 'Musik Jazz',
    title: 'Ngobrol Tanpa Naskah',
    fact: 'Di panggung Jazz, musisi sering mengarang melodi langsung di tempat—jadi konser kemarin dan hari ini bisa terdengar beda!',
    accentHex: '#D97706',
  },
  {
    id: 'qf7',
    genreName: 'Hip-Hop & Rap',
    title: 'Seni Melatih Rima Kata',
    fact: 'Belajar menulis lirik Rap membantu melatih kecepatan berpikir, perbendaharaan kata, dan rasa percaya diri.',
    accentHex: '#DB2777',
  },
  {
    id: 'qf8',
    genreName: 'Rock & Indie',
    title: 'Asal Usul Gitar Listrik',
    fact: 'Gitar listrik awalnya dibuat agar suaranya cukup terdengar di tengah grup musik besar, bukan untuk musik keras!',
    accentHex: '#0284C7',
  },
];

export const BADGE_LIST: BadgeItem[] = [
  {
    id: 'pendengar-pertama',
    title: 'Pendengar Pertama',
    description: 'Membuka dan membaca cerita santai genre musik pertamamu.',
    requirementLabel: 'Baca 1 genre',
    colorHex: '#0D9488',
  },
  {
    id: 'penjelajah-irama',
    title: 'Penjelajah Irama',
    description: 'Sudah mengenal 4 genre musik berbeda dengan santai.',
    requirementLabel: 'Baca 4 genre',
    colorHex: '#0284C7',
  },
  {
    id: 'maestro-nusantara',
    title: 'Maestro Nusantara',
    description: 'Mempelajari kekayaan Gamelan, Angklung, dan Musik Nusantara.',
    requirementLabel: 'Buka Nusantara',
    colorHex: '#B45309',
  },
  {
    id: 'detektif-nada',
    title: 'Detektif Nada',
    description: 'Berhasil menjawab minimal 3 pertanyaan di Kuis Santai.',
    requirementLabel: '3 soal kuis',
    colorHex: '#DB2777',
  },
  {
    id: 'koki-musik',
    title: 'Koki Musik',
    description: 'Mencoba meracik melodi dan tempo di Studio Campur Nada.',
    requirementLabel: 'Coba Studio Nada',
    colorHex: '#EA580C',
  },
  {
    id: 'penjaga-tenang',
    title: 'Penjaga Ketenangan',
    description: 'Menyelesaikan sesi istirahat sejenak dan latihan napas tenang.',
    requirementLabel: '1x Istirahat',
    colorHex: '#4F46E5',
  },
  {
    id: 'kolektor-fakta',
    title: 'Kolektor Fakta Unik',
    description: 'Membalik minimal 4 Kartu Fakta Kilat saat santai.',
    requirementLabel: '4 Fakta Kilat',
    colorHex: '#16A34A',
  },
  {
    id: 'sahabat-harmoni',
    title: 'Sahabat Harmoni',
    description: 'Mengumpulkan minimal 120 Poin Harmoni tanpa terburu-buru.',
    requirementLabel: '120 Poin',
    colorHex: '#7C3AED',
  },
];
