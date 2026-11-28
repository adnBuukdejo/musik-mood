import {GenreInfo, MoodId} from '../types/music';

export interface MoodProfile {
  id: MoodId;
  label: string;
  shortDesc: string;
  welcomeNote: string;
  readingTip: string;
  accentHex: string;
  bgTintLight: string;
  bgTintDark: string;
}

export const MOOD_PROFILES: MoodProfile[] = [
  {
    id: 'capek',
    label: 'Lagi Capek',
    shortDesc: 'Pengen yang adem & pelan',
    welcomeNote:
      'Santai dulu ya. Hari ini kita pilih genre yang lembut seperti Lo-Fi, Jazz, dan Klasik supaya pikiranmu bisa istirahat.',
    readingTip: 'Baca 1 bagian kecil saja dulu, sambil dengar suara hujan lembut juga boleh.',
    accentHex: '#0D9488',
    bgTintLight: 'bg-teal-50/80 border-teal-200/80',
    bgTintDark: 'dark:bg-teal-950/35 dark:border-teal-800/50',
  },
  {
    id: 'males',
    label: 'Lagi Males',
    shortDesc: 'Butuh bacaan kilat & fun',
    welcomeNote:
      'Nggak perlu mikir berat! Langsung balik Kartu Fakta Kilat atau dengerin musik Pop & Reggae yang ringan.',
    readingTip: 'Cukup klik tombol putar nada atau baca 1 Fun Fact biar mood pelan-pelan naik lagi.',
    accentHex: '#EA580C',
    bgTintLight: 'bg-amber-50/80 border-amber-200/80',
    bgTintDark: 'dark:bg-amber-950/30 dark:border-amber-800/50',
  },
  {
    id: 'bosan',
    label: 'Lagi Bosan',
    shortDesc: 'Pengen coba yang seru',
    welcomeNote:
      'Yuk ubah rasa bosan jadi main musik! Coba campur ketukan di Studio Nada atau tebak suara di Kuis Santai.',
    readingTip: 'Genre Rock, Hip-Hop, dan Nusantara punya ritme seru yang siap bikin harimu lebih hidup.',
    accentHex: '#0284C7',
    bgTintLight: 'bg-sky-50/80 border-sky-200/80',
    bgTintDark: 'dark:bg-sky-950/35 dark:border-sky-800/50',
  },
  {
    id: 'fokus',
    label: 'Santai & Penasaran',
    shortDesc: 'Siap jelajah semua genre',
    welcomeNote:
      'Mantap! Suasana hatimu lagi pas banget untuk mengenal cerita unik di balik semua genre musik dari dunia dan Indonesia.',
    readingTip: 'Kumpulkan semua 8 lencana dengan membaca cerita santai dan mencoba Studio Nada.',
    accentHex: '#7C3AED',
    bgTintLight: 'bg-indigo-50/80 border-indigo-200/80',
    bgTintDark: 'dark:bg-indigo-950/35 dark:border-indigo-800/50',
  },
];

export const MUSIC_GENRES: GenreInfo[] = [
  {
    id: 'lofi',
    name: 'Lo-Fi & Chillout',
    tagline: 'Irama pelan dan hangat yang bikin hati adem seperti sore berhujan.',
    category: 'tenang',
    moodFit: ['capek', 'fokus', 'males'],
    tempoLabel: 'Pelan (70–85 BPM)',
    vibeLabel: 'Hangat & Menenangkan',
    originLabel: 'Populer Global (Era Digital)',
    illustrationPath: '/src/assets/images/genre_pop_chill_1795851655885.jpg',
    accentBgLight: 'bg-[#EEF6F3]',
    accentBgDark: 'dark:bg-[#162724]',
    accentBorderLight: 'border-[#CBE3DA]',
    accentBorderDark: 'dark:border-[#24423C]',
    accentTextLight: 'text-[#0F766E]',
    accentTextDark: 'dark:text-[#5EEAD4]',
    accentHex: '#0D9488',
    ceritaSantai:
      'Lo-Fi adalah singkatan dari Low Fidelity, artinya kualitas rekaman yang sengaja dibuat terdengar agak jadul, lembut, dan tidak terlalu tajam. Bayangkan suara piano hangat ditambah suara rintik hujan atau gemeresik kaset lama—telingamu langsung merasa seperti duduk di kamar nyaman.',
    kenapaEnak:
      'Karena tidak ada suara yang terlalu keras atau mengejutkan, otak kita bisa fokus membaca atau beristirahat tanpa merasa lelah.',
    kamusMini: [
      {
        term: 'Lo-Fi (Low Fidelity)',
        simpleMeaning: 'Suara yang sengaja dibiarkan terasa hangat dan sedikit bertekstur seperti radio lama.',
      },
      {
        term: 'Loop',
        simpleMeaning: 'Potongan musik pendek yang diulang terus dengan halus seperti ombak pantai.',
      },
    ],
    funFacts: [
      'Suara gemeresik piringan hitam atau hujan di lagu Lo-Fi ternyata sengaja ditambahkan supaya otak merasa aman dan tidak kesepian.',
      'Banyak pelajar di seluruh dunia memutar Lo-Fi saat mengerjakan tugas karena temponya mirip detak jantung saat sedang rileks.',
      'Video siaran musik Lo-Fi paling terkenal di dunia pernah diputar tanpa henti selama lebih dari dua tahun!',
    ],
    resepSuara: ['Piano elektrik lembut', 'Ketukan drum pelan', 'Suara hujan atau angin', 'Bas bulat yang hangat'],
    kapanCocok: ['Saat lagi capek sepulang sekolah', 'Menemani membaca buku', 'Sebelum tidur malam'],
    contohMusisi: 'Nujabes, J Dilla, Kupla, dan musisi Lo-Fi Indonesia seperti Pamungkas (versi akustik santai)',
    mitosFakta: {
      myth: 'Musik Lo-Fi itu membosankan karena lagunya mirip-mirip dan pelan.',
      fact: 'Justru kesederhanaan itulah rahasianya! Otak tidak perlu bekerja keras menebak nada yang rumit, sehingga stres cepat turun.',
    },
    audioPreset: {
      bpm: 74,
      waveform: 'sine',
      scale: [261.63, 293.66, 329.63, 392.0, 440.0, 493.88],
      chordIntervals: [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 349.23],
      ],
      bassPattern: [130.81, 110.0, 87.31, 98.0],
      rhythmType: 'lofi',
      ambienceRain: true,
    },
  },
  {
    id: 'pop',
    name: 'Musik Pop',
    tagline: 'Lagu ceria dengan bagian reff yang gampang banget menempel di ingatan.',
    category: 'ceria',
    moodFit: ['males', 'bosan', 'fokus'],
    tempoLabel: 'Sedang – Ceria (100–120 BPM)',
    vibeLabel: 'Ceria & Akrab',
    originLabel: 'Seluruh Dunia',
    illustrationPath: '/src/assets/images/genre_pop_chill_1795851655885.jpg',
    accentBgLight: 'bg-[#FFF5EE]',
    accentBgDark: 'dark:bg-[#2A1D18]',
    accentBorderLight: 'border-[#F8D7C4]',
    accentBorderDark: 'dark:border-[#4D3025]',
    accentTextLight: 'text-[#C2410C]',
    accentTextDark: 'dark:text-[#FDBA74]',
    accentHex: '#EA580C',
    ceritaSantai:
      'Kata "Pop" berasal dari "Populer". Musik Pop dibuat supaya siapa saja bisa langsung ikut bersenandung hanya setelah mendengar satu kali. Liriknya biasanya tentang perasaan sehari-hari: persahabatan, semangat pagi, sampai cerita jatuh cinta anak sekolah.',
    kenapaEnak:
      'Melodinya ringan dan bagian utamanya (reff) diulang beberapa kali, jadi bikin kamu langsung bersemangat saat lagi malas.',
    kamusMini: [
      {
        term: 'Reff (Chorus)',
        simpleMeaning: 'Bagian paling seru dan paling mudah diingat dalam sebuah lagu.',
      },
      {
        term: 'Melodi Catchy',
        simpleMeaning: 'Susunan nada yang langsung nyangkut di kepala bahkan setelah lagunya selesai.',
      },
    ],
    funFacts: [
      'Kebanyakan lagu Pop berdurasi sekitar 3 menit karena dulu piringan hitam hanya muat 3 menit rekaman di satu sisinya!',
      'Hampir ribuan lagu Pop terkenal memakai 4 urutan kunci nada yang sama, tapi tetap terdengar berbeda karena gaya nyanyinya.',
      'Di Indonesia, lagu Pop sudah berkembang sejak era Koes Plus hingga musisi muda zaman sekarang seperti Tulus dan Lyodra.',
    ],
    resepSuara: ['Vokal utama yang jelas', 'Gitar akustik atau piano', 'Drum yang rapi', 'Tambahan suara synth modern'],
    kapanCocok: ['Saat bersiap berangkat sekolah', 'Saat lagi males bersih-bersih kamar', 'Jalan santai bareng teman'],
    contohMusisi: 'Tulus, Raisa, Yura Yunita, Taylor Swift, Bruno Mars',
    mitosFakta: {
      myth: 'Lagu Pop itu gampang dibuat karena nadanya sederhana.',
      fact: 'Membuat lagu yang sederhana tapi bisa disukai jutaan orang justru butuh keahlian menyusun melodi yang sangat teliti!',
    },
    audioPreset: {
      bpm: 108,
      waveform: 'triangle',
      scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
      chordIntervals: [
        [261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66],
        [220.0, 261.63, 329.63],
        [174.61, 220.0, 261.63],
      ],
      bassPattern: [130.81, 98.0, 110.0, 87.31],
      rhythmType: 'pop',
    },
  },
  {
    id: 'jazz',
    name: 'Musik Jazz',
    tagline: 'Musik yang rasanya seperti sahabat lagi ngobrol santai tanpa teks.',
    category: 'tenang',
    moodFit: ['capek', 'fokus'],
    tempoLabel: 'Santai – Ayun (80–105 BPM)',
    vibeLabel: 'Lembut & Bebas',
    originLabel: 'New Orleans, Amerika Serikat',
    illustrationPath: '/src/assets/images/genre_jazz_classic_1795851656907.jpg',
    accentBgLight: 'bg-[#FFF8EC]',
    accentBgDark: 'dark:bg-[#292214]',
    accentBorderLight: 'border-[#F2DEC0]',
    accentBorderDark: 'dark:border-[#493B1F]',
    accentTextLight: 'text-[#B45309]',
    accentTextDark: 'dark:text-[#FCD34D]',
    accentHex: '#D97706',
    ceritaSantai:
      'Jazz lahir dari perpaduan budaya musik di Amerika Serikat lebih dari seratus tahun lalu. Ciri paling unik dari Jazz adalah para pemainnya suka bermain secara spontan sesuai perasaan saat itu—mirip seperti kamu ngobrol sama teman tanpa menghafal naskah!',
    kenapaEnak:
      'Suara saksofon dan piano Jazz punya getaran yang lembut dan mengayun, cocok banget untuk menenangkan pikiran yang tegang.',
    kamusMini: [
      {
        term: 'Improvisasi',
        simpleMeaning: 'Menciptakan nada langsung di tempat saat bermain, tanpa harus terpaku pada kertas catatan.',
      },
      {
        term: 'Swing',
        simpleMeaning: 'Irama yang terasa sedikit mengayun seperti langkah santai.',
      },
    ],
    funFacts: [
      'Dalam pertunjukan Jazz, dua penampilan lagu yang sama bisa terdengar berbeda setiap malam karena pemainnya berimprovisasi!',
      'Di Indonesia, Jazz sangat populer di kalangan pelajar—bahkan festival Jazz terbesar di Asia Tenggara ada di Jakarta (Java Jazz).',
      'Penelitian menunjukkan mendengarkan Jazz lembut bisa membantu menurunkan detak jantung setelah aktivitas padat.',
    ],
    resepSuara: ['Saksofon atau terompet', 'Piano akustik', 'Bas petik (contrabass)', 'Ketukan sapu drum (brush)'],
    kapanCocok: ['Saat sore hari minum teh hangat', 'Waktu membaca cerita santai', 'Saat ingin suasana kafe yang tenang'],
    contohMusisi: 'Indra Lesmana, Maliq & D’Essentials, Laufey, Ella Fitzgerald',
    mitosFakta: {
      myth: 'Musik Jazz hanya untuk orang dewasa dan susah dimengerti anak SMP.',
      fact: 'Sekarang banyak musisi Jazz muda seperti Laufey atau lagu pop bernuansa Jazz yang enak banget didengar anak sekolah!',
    },
    audioPreset: {
      bpm: 88,
      waveform: 'triangle',
      scale: [293.66, 329.63, 349.23, 392.0, 440.0, 523.25],
      chordIntervals: [
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 293.66, 349.23],
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
      ],
      bassPattern: [146.83, 196.0, 130.81, 110.0],
      rhythmType: 'jazz',
    },
  },
  {
    id: 'klasik',
    name: 'Musik Klasik',
    tagline: 'Karya musik ratusan tahun yang megah, rapi, dan menenangkan otak.',
    category: 'tenang',
    moodFit: ['capek', 'fokus'],
    tempoLabel: 'Beragam (60–110 BPM)',
    vibeLabel: 'Damai & Mengalir',
    originLabel: 'Eropa (Abad ke-17–19)',
    illustrationPath: '/src/assets/images/genre_jazz_classic_1795851656907.jpg',
    accentBgLight: 'bg-[#F3F4FB]',
    accentBgDark: 'dark:bg-[#1B1D33]',
    accentBorderLight: 'border-[#D7DAF2]',
    accentBorderDark: 'dark:border-[#31355C]',
    accentTextLight: 'text-[#4338CA]',
    accentTextDark: 'dark:text-[#A5B4FC]',
    accentHex: '#4F46E5',
    ceritaSantai:
      'Musik Klasik adalah musik dari zaman dahulu yang dimainkan oleh puluhan alat musik sekaligus dalam sebuah kelompok besar bernama orkestra. Walaupun usianya sudah ratusan tahun, melodinya masih sering dipakai sebagai latar film animasi sampai musik penenang sebelum tidur.',
    kenapaEnak:
      'Susunan nadanya sangat teratur seperti aliran sungai yang jernih, bikin otak yang berantakan terasa lebih tertata.',
    kamusMini: [
      {
        term: 'Orkestra',
        simpleMeaning: 'Kelompok besar pemain musik yang main bareng dengan biola, seruling, terompet, dan piano.',
      },
      {
        term: 'Komposer',
        simpleMeaning: 'Penulis atau pencipta lagu dalam musik klasik.',
      },
    ],
    funFacts: [
      'Mozart mulai menciptakan musik pertamanya saat baru berusia 5 tahun—lebih muda dari anak kelas 1 SD!',
      'Beethoven tetap bisa menciptakan lagu-lagu indah meski pendengarannya sudah sangat berkurang; ia merasakan getaran nada lewat lantai kayu.',
      'Banyak film kartun terkenal seperti Tom & Jerry memakai musik klasik untuk menggambarkan adegan kejar-kejaran dengan lucu.',
    ],
    resepSuara: ['Biola dan cello', 'Piano grand', 'Seruling (flute)', 'Timpani (drum orkestra)'],
    kapanCocok: ['Saat belajar tanpa gangguan lirik', 'Ketika mata lelah dan ingin relaksasi', 'Saat hujan turun di sore hari'],
    contohMusisi: 'Wolfgang Amadeus Mozart, Ludwig van Beethoven, Addie MS (Twilite Orchestra)',
    mitosFakta: {
      myth: 'Dengar musik klasik langsung bikin nilai matematika otomatis naik.',
      fact: 'Musik klasik tidak langsung menyulap nilai ujian, tapi ia membuat suasana hati lebih tenang sehingga kamu bisa berpikir lebih jernih!',
    },
    audioPreset: {
      bpm: 78,
      waveform: 'sine',
      scale: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 523.25],
      chordIntervals: [
        [261.63, 329.63, 392.0, 523.25],
        [174.61, 261.63, 349.23, 440.0],
        [196.0, 293.66, 392.0, 493.88],
        [261.63, 329.63, 392.0, 523.25],
      ],
      bassPattern: [130.81, 87.31, 98.0, 130.81],
      rhythmType: 'klasik',
    },
  },
  {
    id: 'rock',
    name: 'Rock & Indie',
    tagline: 'Suara gitar yang kuat dan jujur untuk menyalurkan semangat.',
    category: 'ceria',
    moodFit: ['bosan', 'males'],
    tempoLabel: 'Cepat – Bertenaga (115–135 BPM)',
    vibeLabel: 'Semangat & Ekspresif',
    originLabel: 'Amerika Serikat & Inggris (1950-an)',
    illustrationPath: '/src/assets/images/genre_rock_hiphop_1795851656812.jpg',
    accentBgLight: 'bg-[#EFF6FF]',
    accentBgDark: 'dark:bg-[#172133]',
    accentBorderLight: 'border-[#C9DDFB]',
    accentBorderDark: 'dark:border-[#2A3E5E]',
    accentTextLight: 'text-[#0369A1]',
    accentTextDark: 'dark:text-[#7DD3FC]',
    accentHex: '#0284C7',
    ceritaSantai:
      'Rock terkenal dengan petikan gitar listrik yang bertenaga dan ketukan drum yang mantap. Sementara "Indie" (dari kata Independent) adalah band atau musisi yang berkarya secara mandiri dengan warna musik yang segar dan sering kali lebih santai.',
    kenapaEnak:
      'Cocok banget kalau kamu lagi bosan atau mengantuk di siang hari—energi dari gitar dan drumnya bikin semangat langsung menyala!',
    kamusMini: [
      {
        term: 'Riff Gitar',
        simpleMeaning: 'Urutan petikan gitar pendek yang diulang-ulang dan jadi ciri khas sebuah lagu.',
      },
      {
        term: 'Indie',
        simpleMeaning: 'Musisi yang berkarya mandiri tanpa terikat perusahaan rekaman besar.',
      },
    ],
    funFacts: [
      'Gitar listrik awalnya diciptakan bukan untuk musik keras, melainkan supaya suara gitar tidak kalah kencang dari suara terompet di band besar!',
      'Musik Indie di Indonesia tumbuh subur dari acara pensi (pentas seni) sekolah SMP dan SMA.',
      'Mengetukkan kaki mengikuti ketukan drum Rock ternyata bisa melepaskan ketegangan otot setelah duduk belajar terlalu lama.',
    ],
    resepSuara: ['Gitar listrik & gitar bas', 'Drum akustik', 'Vokal penuh ekspresi', 'Kadang ditambah keyboard'],
    kapanCocok: ['Saat olahraga ringan atau beres-beres', 'Saat bosan dan butuh suntikan semangat', 'Acara pensi sekolah'],
    contohMusisi: 'Sheila On 7, Efek Rumah Kaca, Reality Club, Coldplay (era awal)',
    mitosFakta: {
      myth: 'Semua musik Rock pasti berisik dan bikin pusing.',
      fact: 'Banyak sub-genre Rock seperti Soft Rock dan Indie Pop yang melodinya justru hangat, manis, dan nyaman di telinga!',
    },
    audioPreset: {
      bpm: 120,
      waveform: 'sawtooth',
      scale: [196.0, 220.0, 246.94, 293.66, 329.63, 392.0],
      chordIntervals: [
        [196.0, 293.66, 392.0],
        [164.81, 246.94, 329.63],
        [130.81, 196.0, 261.63],
        [146.83, 220.0, 293.66],
      ],
      bassPattern: [98.0, 82.41, 65.41, 73.42],
      rhythmType: 'rock',
    },
  },
  {
    id: 'hiphop',
    name: 'Hip-Hop & Rap',
    tagline: 'Bercerita lewat rima kata yang ritmis di atas ketukan drum yang asyik.',
    category: 'ceria',
    moodFit: ['bosan', 'males'],
    tempoLabel: 'Mantap (85–105 BPM)',
    vibeLabel: 'Kreatif & Ritmis',
    originLabel: 'Bronx, New York (1970-an)',
    illustrationPath: '/src/assets/images/genre_rock_hiphop_1795851656812.jpg',
    accentBgLight: 'bg-[#FDF2F8]',
    accentBgDark: 'dark:bg-[#2B1826]',
    accentBorderLight: 'border-[#F5CFE6]',
    accentBorderDark: 'dark:border-[#4F2944]',
    accentTextLight: 'text-[#BE185D]',
    accentTextDark: 'dark:text-[#F9A8D4]',
    accentHex: '#DB2777',
    ceritaSantai:
      'Hip-Hop berawal dari pesta jalanan anak muda di New York yang kreatif memakai alat pemutar piringan hitam (turntable) untuk mengulang bagian drum paling asyik. Di atas ketukan itu, seorang penyanyi (rapper) membacakan lirik berirama seperti puisi cepat.',
    kenapaEnak:
      'Ketukannya bikin kepala otomatis ikut mengangguk, dan liriknya penuh permainan kata yang seru buat melatih kosakata!',
    kamusMini: [
      {
        term: 'Beat',
        simpleMeaning: 'Ketukan dasar yang menjadi pijakan lagu supaya enak diikuti gerakan.',
      },
      {
        term: 'Sampling',
        simpleMeaning: 'Mengambil potongan kecil lagu lama lalu dirangkai ulang menjadi musik baru.',
      },
    ],
    funFacts: [
      'Hip-Hop tidak cuma soal musik, tapi punya 4 pilar budaya: DJ, Rap (MC), Breakdance, dan Seni Grafiti.',
      'Banyak musisi Hip-Hop Indonesia yang menggabungkan rap dengan bahasa daerah seperti bahasa Jawa, Sunda, atau Papua!',
      'Belajar membuat rima rap ternyata sering dipakai guru bahasa untuk melatih kelancaran berbicara dan menulis puisi.',
    ],
    resepSuara: ['Ketukan drum mantap (beat)', 'Bas dalam (sub-bass)', 'Potongan suara unik (sample)', 'Vokal rap berima'],
    kapanCocok: ['Saat jalan kaki santai', 'Saat ingin latihan menulis pantun atau puisi seru', 'Nongkrong bareng sahabat'],
    contohMusisi: 'Iwa K, Rich Brian, Saykoji, Ramengvrl',
    mitosFakta: {
      myth: 'Rap itu cuma berbicara cepat tanpa aturan nada.',
      fact: 'Rapper harus sangat peka terhadap ketukan, rima kata, dan napas—sama sulitnya dengan menyanyi bernada tinggi!',
    },
    audioPreset: {
      bpm: 94,
      waveform: 'triangle',
      scale: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
      chordIntervals: [
        [220.0, 261.63, 329.63],
        [174.61, 220.0, 261.63],
        [196.0, 246.94, 293.66],
        [164.81, 196.0, 246.94],
      ],
      bassPattern: [110.0, 87.31, 98.0, 82.41],
      rhythmType: 'hiphop',
    },
  },
  {
    id: 'reggae',
    name: 'Musik Reggae',
    tagline: 'Irama santai dari pantai Jamaika yang mengajak kita tersenyum tenang.',
    category: 'tenang',
    moodFit: ['capek', 'males', 'bosan'],
    tempoLabel: 'Santai (70–90 BPM)',
    vibeLabel: 'Rileks & Cerah',
    originLabel: 'Jamaika (1960-an)',
    illustrationPath: '/src/assets/images/genre_reggae_nusantara_1795851657174.jpg',
    accentBgLight: 'bg-[#F1F8EE]',
    accentBgDark: 'dark:bg-[#19281A]',
    accentBorderLight: 'border-[#CCE3C2]',
    accentBorderDark: 'dark:border-[#2C4A2E]',
    accentTextLight: 'text-[#15803D]',
    accentTextDark: 'dark:text-[#86EFAC]',
    accentHex: '#16A34A',
    ceritaSantai:
      'Reggae berasal dari pulau tropis Jamaika. Hal yang bikin Reggae langsung dikenali adalah ketukan gitarnya yang unik—bunyinya muncul di sela-sela ketukan utama (disebut off-beat), jadi rasanya seperti bergoyang pelan di atas ayunan pantai.',
    kenapaEnak:
      'Lirik Reggae biasanya membawa pesan perdamaian, persahabatan, dan rasa syukur, sangat ampuh mengusir rasa stres.',
    kamusMini: [
      {
        term: 'Off-beat (Skank)',
        simpleMeaning: 'Petikan gitar pendek yang jatuh di antara ketukan utama, bikin efek mengayun santai.',
      },
      {
        term: 'Groove',
        simpleMeaning: 'Rasa nyaman pada irama yang bikin tubuh ingin bergoyang pelan secara alami.',
      },
    ],
    funFacts: [
      'Pada tahun 2018, UNESCO resmi mengakui musik Reggae sebagai warisan budaya takbenda dunia karena pesan damainya!',
      'Musisi legendaris Bob Marley sangat terkenal sampai-sampai lagu-lagunya diputar hampir di setiap pantai di seluruh dunia.',
      'Di Indonesia, Reggae sangat akrab di telinga lewat karya musisi seperti Tony Q Rastafara dan Steven & Coconuttreez.',
    ],
    resepSuara: ['Gitar petikan pendek (off-beat)', 'Bas yang tebal dan lembut', 'Drum santai', 'Organ atau ukulele'],
    kapanCocok: ['Saat liburan atau santai di rumah', 'Sore hari melihat langit senja', 'Saat pikiran terasa sumpek'],
    contohMusisi: 'Bob Marley, Tony Q Rastafara, Shaggy Dog, Momonon',
    mitosFakta: {
      myth: 'Musik Reggae cuma cocok didengar di pantai.',
      fact: 'Kamu bisa memutar Reggae kapan saja di kamar saat hujan supaya suasana terasa hangat dan cerah lagi!',
    },
    audioPreset: {
      bpm: 80,
      waveform: 'sine',
      scale: [261.63, 293.66, 329.63, 392.0, 440.0],
      chordIntervals: [
        [261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66],
        [220.0, 261.63, 329.63],
        [174.61, 220.0, 261.63],
      ],
      bassPattern: [130.81, 98.0, 110.0, 87.31],
      rhythmType: 'reggae',
    },
  },
  {
    id: 'nusantara',
    name: 'Musik Nusantara',
    tagline: 'Kekayaan bunyi bambu dan perunggu Indonesia yang diakui dunia.',
    category: 'nusantara',
    moodFit: ['capek', 'bosan', 'fokus'],
    tempoLabel: 'Mengalir (72–100 BPM)',
    vibeLabel: 'Harmonis & Bangga',
    originLabel: 'Berbagai Daerah di Indonesia',
    illustrationPath: '/src/assets/images/genre_reggae_nusantara_1795851657174.jpg',
    accentBgLight: 'bg-[#FAF5EB]',
    accentBgDark: 'dark:bg-[#292116]',
    accentBorderLight: 'border-[#EBDCB8]',
    accentBorderDark: 'dark:border-[#4B3D24]',
    accentTextLight: 'text-[#9A3412]',
    accentTextDark: 'dark:text-[#FDBA74]',
    accentHex: '#B45309',
    ceritaSantai:
      'Indonesia punya ratusan alat musik tradisional yang ajaib! Mulai dari Angklung dari bambu Sunda yang satu alat hanya punya satu nada (jadi harus dimainkan bareng-bareng), Gamelan Jawa dan Bali dari perunggu yang suaranya bergema menenangkan, sampai Sasando dari daun lontar Nusa Tenggara Timur.',
    kenapaEnak:
      'Tangga nada tradisional Indonesia (seperti Pelog dan Slendro) punya getaran suara alami yang membuat suasana hati terasa adem dan dekat dengan alam.',
    kamusMini: [
      {
        term: 'Pentatonik',
        simpleMeaning: 'Tangga nada yang cuma memakai 5 nada utama—lebih sedikit dari 7 nada biasa, tapi terdengar sangat damai.',
      },
      {
        term: 'Gotong Royong Nada',
        simpleMeaning: 'Cara bermain angklung di mana setiap orang memegang satu nada dan saling bekerja sama menciptakan lagu.',
      },
    ],
    funFacts: [
      'Angklung dan Gamelan sudah diakui oleh UNESCO sebagai Warisan Budaya Takbenda Dunia kebanggaan Indonesia!',
      'Alat musik Gamelan pernah dibawa oleh ilmuwan luar angkasa NASA sebagai rekaman musik Bumi di wahana antariksa Voyager!',
      'Sekarang banyak lagu modern dan soundtrack game dunia yang memakai suara Gamelan karena bunyinya yang unik.',
    ],
    resepSuara: ['Angklung bambu', 'Gamelan perunggu & gong', 'Suling bambu', 'Kendang dan Sasando'],
    kapanCocok: ['Saat ingin merasa tenang dan menyatu dengan alam', 'Pelajaran Seni Budaya di sekolah', 'Saat kangen suasana kampung halaman'],
    contohMusisi: 'Saung Angklung Udjo, Waldjinah, Dewa Budjana, Didi Kempot, Alffy Rev (perpaduan modern)',
    mitosFakta: {
      myth: 'Musik tradisional itu kuno dan tidak bisa digabung dengan musik modern.',
      fact: 'Banyak musisi muda Indonesia memadukan Gamelan dan Angklung dengan musik Pop dan Elektronik hingga viral di dunia!',
    },
    audioPreset: {
      bpm: 82,
      waveform: 'sine',
      scale: [261.63, 293.66, 349.23, 392.0, 466.16, 523.25],
      chordIntervals: [
        [261.63, 392.0, 523.25],
        [293.66, 392.0, 587.33],
        [349.23, 466.16, 523.25],
        [261.63, 349.23, 392.0],
      ],
      bassPattern: [130.81, 146.83, 174.61, 130.81],
      rhythmType: 'nusantara',
    },
  },
];
