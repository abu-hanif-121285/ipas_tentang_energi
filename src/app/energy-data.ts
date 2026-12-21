export type Difficulty = "Mudah" | "Sedang" | "Menantang";

export type Question = {
  id: string;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};

type QuestionSeed = {
  topic: string;
  forms: [string, string, string];
  answer: string;
  distractors: [string, string, string];
  explanation: string;
};

export const zones = [
  { id: 1, name: "ENERGY STATION", title: "Pintu Gerbang Energi", icon: "⚡", guide: "EVO", color: "#56d7ff", terrain: "Stasiun awal" },
  { id: 2, name: "SOLAR PLANET", title: "Planet Surya", icon: "☀️", guide: "SOLAR", color: "#ffbf55", terrain: "Lembah matahari" },
  { id: 3, name: "WIND VALLEY", title: "Lembah Angin", icon: "🌬️", guide: "WINDY", color: "#73e8c2", terrain: "Bukit berangin" },
  { id: 4, name: "HYDRO WORLD", title: "Dunia Air", icon: "💧", guide: "HYDRO", color: "#54c8ff", terrain: "Air terjun kristal" },
  { id: 5, name: "THERMAL DESERT", title: "Gurun Termal", icon: "🌋", guide: "THERMO", color: "#ff9468", terrain: "Gurun panas" },
  { id: 6, name: "ELECTRIC CITY", title: "Kota Listrik", icon: "🏙️", guide: "VOLT", color: "#a7a0ff", terrain: "Kota bercahaya" },
  { id: 7, name: "TRANSFORMATION LAB", title: "Laboratorium Perubahan", icon: "🔬", guide: "EVO", color: "#63e2ff", terrain: "Laboratorium" },
  { id: 8, name: "RENEWABLE PLANET", title: "Planet Terbarukan", icon: "🌱", guide: "SOLAR", color: "#81e88e", terrain: "Hutan energi" },
  { id: 9, name: "ENERGY SAVER CITY", title: "Kota Hemat Energi", icon: "🌿", guide: "WINDY", color: "#80e9ce", terrain: "Kota hijau" },
  { id: 10, name: "ENERGY MASTER", title: "Benteng Energy Master", icon: "🏆", guide: "EVO", color: "#ffd56f", terrain: "Benteng kristal" },
] as const;

export const robots = [
  { name: "EVO", fullName: "Energy Virtual Operator", specialty: "Pemandu penjelajah energi", icon: "🤖", color: "#63dfff", description: "Ramah, sigap, dan selalu siap memberi petunjuk saat kamu menjelajah." },
  { name: "SOLAR", fullName: "Solar Scout", specialty: "Energi matahari", icon: "☀️", color: "#ffc45c", description: "Optimistis dan ahli mengubah cahaya matahari menjadi listrik." },
  { name: "WINDY", fullName: "Wind Navigator", specialty: "Energi angin", icon: "🌬️", color: "#60e7c1", description: "Lincah membaca arah angin dan menggerakkan turbin." },
  { name: "HYDRO", fullName: "Hydro Guardian", specialty: "Energi air", icon: "💧", color: "#5bcaff", description: "Tenang dan cermat menjaga aliran air serta turbin." },
  { name: "VOLT", fullName: "Voltage Engineer", specialty: "Energi listrik", icon: "⚡", color: "#ae9dff", description: "Jenius rangkaian listrik yang menghidupkan kota." },
  { name: "THERMO", fullName: "Thermal Explorer", specialty: "Energi panas", icon: "🔥", color: "#ff856d", description: "Berani meneliti panas dan perubahan energi dengan aman." },
];

export const lessons = [
  {
    id: "konsep", title: "Apa itu Energi?", eyebrow: "DASAR ENERGI", icon: "⚡", color: "#6cdcff",
    intro: "Energi adalah kemampuan untuk melakukan kerja atau menyebabkan perubahan. Energi membuat tubuh dapat bergerak, lampu menyala, dan air mengalir.",
    sections: [
      { heading: "Mengapa energi penting?", body: "Makhluk hidup membutuhkan energi untuk tumbuh, bergerak, berpikir, dan menjaga tubuh tetap bekerja. Manusia memperoleh energi kimia dari makanan. Benda dan mesin memerlukan sumber energi agar dapat bekerja." },
      { heading: "Energi dapat berpindah dan berubah", body: "Energi tidak hilang begitu saja. Energi dapat berpindah dari satu benda ke benda lain atau berubah bentuk. Saat lampu menyala, energi listrik berubah terutama menjadi cahaya dan sebagian menjadi panas." },
      { heading: "Amati di sekitarmu", body: "Ketika kamu menendang bola, otot menggunakan energi kimia dari makanan untuk memberi gerak pada bola. Saat bola berada di tempat tinggi, bola memiliki energi potensial gravitasi." },
    ],
    examples: ["Tubuh memakai energi dari makanan untuk berlari.", "Baterai memberi energi agar senter dapat menyala.", "Air di tempat tinggi dapat memutar turbin saat mengalir turun."],
    reflection: "Perubahan apa yang terjadi saat kamu menyalakan senter? Dari mana energi senter berasal?",
    summary: "Energi memungkinkan kerja dan perubahan. Energi dapat berpindah atau berubah bentuk, tetapi jumlah energi total tetap dalam prosesnya.",
  },
  {
    id: "bentuk", title: "Bentuk-Bentuk Energi", eyebrow: "KENALI ENERGINYA", icon: "💎", color: "#b79aff",
    intro: "Energi hadir dalam beberapa bentuk. Satu benda dapat memiliki lebih dari satu bentuk energi sekaligus.",
    sections: [
      { heading: "Panas dan cahaya", body: "Energi panas berhubungan dengan suhu dan gerak partikel. Energi cahaya dapat dilihat dan membantu tumbuhan membuat makanan. Matahari memancarkan keduanya." },
      { heading: "Listrik, gerak, dan bunyi", body: "Energi listrik mengalir dalam rangkaian. Energi gerak (kinetik) dimiliki benda yang bergerak. Bunyi dihasilkan oleh getaran dan merambat melalui medium seperti udara, air, atau benda padat." },
      { heading: "Kimia dan potensial", body: "Energi kimia tersimpan dalam makanan, baterai, dan bahan bakar. Energi potensial adalah energi tersimpan karena posisi atau keadaan benda, misalnya air di bendungan atau karet yang diregangkan." },
    ],
    examples: ["Panci di atas kompor memiliki energi panas.", "Bel berbunyi karena bagian di dalamnya bergetar.", "Bola yang melaju memiliki energi gerak, sedangkan bola di rak tinggi memiliki energi potensial."],
    reflection: "Bentuk energi apa yang kamu temukan pada mainan baterai? Apakah ada lebih dari satu?",
    summary: "Bentuk energi utama: panas, cahaya, listrik, gerak/kinetik, bunyi, kimia, dan potensial.",
  },
  {
    id: "sumber", title: "Sumber-Sumber Energi", eyebrow: "DARI MANA ASALNYA?", icon: "🌞", color: "#ffc45c",
    intro: "Sumber energi menyediakan energi yang dimanfaatkan manusia dan makhluk hidup. Sumbernya beragam, dari alam hingga makanan.",
    sections: [
      { heading: "Matahari, angin, dan air", body: "Matahari memberi cahaya dan panas serta menggerakkan siklus air dan angin. Angin dapat memutar turbin. Air yang mengalir atau jatuh dapat memutar turbin pembangkit listrik." },
      { heading: "Makanan, biomassa, dan bahan bakar", body: "Makanan menyimpan energi kimia bagi tubuh. Biomassa berasal dari bahan organik seperti sisa tanaman. Batu bara, minyak bumi, dan gas alam adalah bahan bakar fosil yang terbentuk sangat lama dari sisa makhluk hidup purba." },
      { heading: "Panas bumi", body: "Panas dari dalam bumi disebut energi panas bumi atau geotermal. Di wilayah yang sesuai, panas ini dapat digunakan untuk menghasilkan listrik dan pemanasan." },
    ],
    examples: ["Panel surya menangkap cahaya matahari.", "Turbin angin menghasilkan listrik di daerah berangin.", "Sisa tanaman dapat diolah menjadi biogas dengan proses yang tepat."],
    reflection: "Sumber energi apa yang paling mudah kamu amati di lingkungan rumah atau sekolah?",
    summary: "Sumber energi dapat berasal dari matahari, angin, air, makanan, bahan bakar fosil, biomassa, dan panas bumi.",
  },
  {
    id: "perubahan", title: "Perubahan Bentuk Energi", eyebrow: "ENERGI BERTRANSFORMASI", icon: "🔁", color: "#65e5c7",
    intro: "Energi dapat berubah dari satu bentuk ke bentuk lain. Perubahan ini terjadi pada hampir semua alat dan kegiatan sehari-hari.",
    sections: [
      { heading: "Peralatan rumah tangga", body: "Lampu mengubah energi listrik menjadi cahaya dan panas. Kipas mengubah listrik menjadi gerak serta bunyi. Setrika mengubah listrik menjadi panas." },
      { heading: "Tubuh dan alam", body: "Tubuh mengubah energi kimia dari makanan menjadi gerak dan panas. Pembakaran mengubah energi kimia bahan bakar menjadi panas dan cahaya. Benda jatuh mengubah energi potensial gravitasi menjadi energi kinetik." },
      { heading: "Pembangkit energi", body: "Panel surya mengubah energi cahaya menjadi listrik. Generator mengubah energi gerak menjadi listrik, misalnya pada pembangkit angin dan air." },
    ],
    examples: ["Baterai → energi listrik → cahaya pada senter.", "Angin → gerak baling-baling → listrik pada generator.", "Air di bendungan → gerak turbin → energi listrik."],
    reflection: "Pilih satu alat di rumah. Sebutkan energi masuk dan energi keluarnya.",
    summary: "Perubahan energi dapat menghasilkan bentuk utama dan bentuk lain, misalnya panas atau bunyi sebagai keluaran tambahan.",
  },
  {
    id: "terbarukan", title: "Terbarukan atau Tidak?", eyebrow: "MASA DEPAN BUMI", icon: "🌱", color: "#87e990",
    intro: "Sumber energi dibedakan berdasarkan kemampuan alam untuk menggantikannya kembali dalam waktu yang relatif singkat.",
    sections: [
      { heading: "Energi terbarukan", body: "Matahari, angin, air, panas bumi, dan biomassa dapat diperbarui. Ketersediaan dan dampaknya tetap bergantung pada lokasi, cara pengelolaan, dan teknologi yang digunakan." },
      { heading: "Energi tidak terbarukan", body: "Batu bara, minyak bumi, dan gas alam terbentuk selama jutaan tahun. Persediaannya terbatas dan tidak dapat diganti dalam waktu singkat setelah digunakan." },
      { heading: "Manfaat dan dampak", body: "Energi terbarukan dapat mengurangi emisi saat pembangkit beroperasi, tetapi pembangunan fasilitasnya tetap perlu mempertimbangkan lahan, ekosistem, biaya, dan kebutuhan masyarakat. Pembakaran bahan bakar fosil menghasilkan polusi udara dan gas rumah kaca." },
    ],
    examples: ["Panel surya menghasilkan listrik saat tersedia cahaya.", "Batu bara dipakai di pembangkit listrik, tetapi jumlahnya terbatas.", "Pembangkit air perlu dirancang agar dampak bendungan pada sungai dan makhluk hidup diperhatikan."],
    reflection: "Mengapa sebuah kota sebaiknya menggunakan beragam sumber energi, bukan hanya satu?",
    summary: "Terbarukan dapat dipulihkan relatif cepat; tidak terbarukan terbatas. Semua sumber perlu digunakan secara bijak dan direncanakan dengan memperhatikan lingkungan.",
  },
  {
    id: "hemat", title: "Jadi Penjaga Energi", eyebrow: "AKSI KECIL, DAMPAK BESAR", icon: "🌿", color: "#80e9ce",
    intro: "Menghemat energi berarti menggunakan energi secukupnya dan secara efisien tanpa mengurangi kebutuhan penting.",
    sections: [
      { heading: "Di rumah", body: "Matikan lampu dan alat ketika tidak dipakai, manfaatkan cahaya serta udara alami, cabut pengisi daya setelah digunakan, dan pilih lampu hemat energi." },
      { heading: "Di sekolah", body: "Gunakan lampu hanya saat diperlukan, matikan proyektor setelah pelajaran, tutup pintu saat pendingin ruangan menyala, dan laporkan keran yang bocor." },
      { heading: "Mengapa perlu hemat?", body: "Menghemat energi mengurangi pemborosan sumber daya dan dapat menekan kebutuhan pembakaran bahan bakar fosil. Dampaknya membantu mengurangi polusi dan emisi, sambil tetap menjaga kenyamanan serta keselamatan." },
    ],
    examples: ["Membuka tirai pada siang hari agar tidak perlu menyalakan lampu.", "Mematikan kipas saat ruang kelas kosong.", "Berjalan kaki atau bersepeda untuk perjalanan dekat jika aman."],
    reflection: "Satu kebiasaan hemat energi apa yang akan kamu mulai minggu ini?",
    summary: "Gunakan energi sesuai kebutuhan, matikan alat setelah dipakai, dan pilih kebiasaan yang baik untuk lingkungan.",
  },
];

const seeds: QuestionSeed[] = [
  { topic: "Konsep energi", forms: ["Apakah arti energi yang paling tepat?", "Kemampuan untuk melakukan kerja atau menyebabkan perubahan disebut apa?", "EVO ingin menjelaskan energi kepada teman. Penjelasan yang tepat adalah apa?"], answer: "Kemampuan melakukan kerja atau menyebabkan perubahan", distractors: ["Benda yang selalu diam", "Ukuran panjang suatu benda", "Warna yang dimiliki sumber cahaya"], explanation: "Energi memungkinkan terjadinya kerja atau perubahan, misalnya benda bergerak atau lampu menyala." },
  { topic: "Konsep energi", forms: ["Dari mana tubuh manusia memperoleh energi untuk bergerak?", "Energi kimia yang digunakan tubuh terutama diperoleh dari apa?", "Saat bermain, tubuh mendapatkan energi dari apa?"], answer: "Makanan", distractors: ["Suara", "Bayangan", "Tanah saja"], explanation: "Makanan menyimpan energi kimia yang digunakan tubuh untuk bergerak, tumbuh, dan menjalankan fungsi tubuh." },
  { topic: "Konsep energi", forms: ["Benda apa yang membutuhkan energi agar dapat bekerja?", "Mengapa kipas listrik dapat berputar saat dinyalakan?", "Apa yang membuat alat dapat melakukan tugasnya?"], answer: "Kipas menerima energi listrik yang berubah menjadi gerak", distractors: ["Kipas mendapat energi dari bayangannya", "Kipas bekerja tanpa perubahan energi", "Kipas hanya membutuhkan warna terang"], explanation: "Kipas menggunakan energi listrik dan mengubahnya terutama menjadi gerak baling-baling." },
  { topic: "Konsep energi", forms: ["Sebagian besar sumber energi di Bumi berasal dari mana?", "Sumber utama yang menggerakkan siklus air dan membantu terbentuknya angin adalah apa?", "Energi yang menghangatkan Bumi dan membantu tumbuhan tumbuh berasal dari mana?"], answer: "Matahari", distractors: ["Bulan", "Bintang jatuh", "Inti seluruh benda buatan"], explanation: "Matahari adalah sumber utama cahaya dan panas serta berperan besar dalam banyak proses energi di Bumi." },
  { topic: "Konsep energi", forms: ["Apa yang terjadi pada energi ketika berubah bentuk?", "Saat energi listrik menjadi cahaya, apakah energi lenyap begitu saja?", "Bagaimana energi dapat berpindah dalam suatu alat?"], answer: "Energi berubah bentuk atau berpindah, bukan hilang begitu saja", distractors: ["Energi selalu berubah menjadi massa", "Semua energi berhenti ada", "Energi hanya dapat muncul dari warna"], explanation: "Energi dapat berpindah dan berubah bentuk. Dalam proses nyata, sebagian dapat menyebar sebagai panas atau bunyi." },
  { topic: "Konsep energi", forms: ["Bola diam di rak tinggi memiliki energi tersimpan karena posisinya. Energi apa itu?", "Air yang tertahan di bendungan memiliki energi apa karena berada di ketinggian?", "Benda yang ditarik ke atas dapat menyimpan energi apa?"], answer: "Energi potensial gravitasi", distractors: ["Energi bunyi", "Energi listrik", "Energi cahaya"], explanation: "Benda yang berada pada posisi tinggi memiliki energi potensial gravitasi yang dapat berubah menjadi energi gerak saat jatuh." },
  { topic: "Bentuk energi", forms: ["Bentuk energi yang berkaitan dengan suhu benda adalah apa?", "Panci yang menjadi panas memiliki energi apa?", "Energi yang berpindah dari benda lebih panas ke benda lebih dingin disebut apa?"], answer: "Energi panas (termal)", distractors: ["Energi bunyi", "Energi potensial", "Energi kimia saja"], explanation: "Energi panas berkaitan dengan suhu dan perpindahan panas dari wilayah yang lebih hangat ke lebih dingin." },
  { topic: "Bentuk energi", forms: ["Energi yang dapat dilihat dan dipancarkan lampu disebut apa?", "Bentuk energi yang membantu kita melihat benda adalah apa?", "Panel surya menerima bentuk energi apa dari Matahari?"], answer: "Energi cahaya", distractors: ["Energi bunyi", "Energi gerak", "Energi potensial"], explanation: "Energi cahaya dapat dilihat dan dapat dimanfaatkan panel surya untuk menghasilkan listrik." },
  { topic: "Bentuk energi", forms: ["Energi yang mengalir dalam rangkaian untuk menyalakan alat disebut apa?", "Senter dapat menyala setelah rangkaian baterainya tertutup karena ada energi apa?", "Energi apa yang digunakan televisi saat tersambung ke sumber daya?"], answer: "Energi listrik", distractors: ["Energi potensial gravitasi", "Energi bunyi saja", "Energi angin"], explanation: "Energi listrik mengalir dalam rangkaian dan dapat diubah menjadi cahaya, bunyi, panas, atau gerak." },
  { topic: "Bentuk energi", forms: ["Benda yang sedang bergerak memiliki energi apa?", "Sepeda yang melaju memiliki energi gerak yang disebut juga apa?", "Energi yang dimiliki bola saat menggelinding adalah apa?"], answer: "Energi kinetik", distractors: ["Energi kimia saja", "Energi potensial saja", "Energi listrik"], explanation: "Energi kinetik adalah energi yang dimiliki benda karena gerakannya." },
  { topic: "Bentuk energi", forms: ["Getaran yang merambat dan dapat didengar disebut energi apa?", "Bel berbunyi karena getaran menghasilkan bentuk energi apa?", "Speaker mengubah energi listrik terutama menjadi energi apa yang terdengar?"], answer: "Energi bunyi", distractors: ["Energi potensial", "Energi kimia", "Energi cahaya saja"], explanation: "Bunyi dihasilkan oleh getaran dan merambat melalui medium seperti udara." },
  { topic: "Bentuk energi", forms: ["Bentuk energi yang tersimpan dalam makanan dan baterai disebut apa?", "Bensin menyimpan energi dalam bentuk apa sebelum dibakar?", "Energi tersimpan dalam zat makanan disebut energi apa?"], answer: "Energi kimia", distractors: ["Energi bunyi", "Energi cahaya", "Energi kinetik"], explanation: "Energi kimia tersimpan dalam ikatan zat, misalnya makanan, baterai, dan bahan bakar." },
  { topic: "Bentuk energi", forms: ["Karet yang diregangkan menyimpan energi apa?", "Pegas yang ditekan memiliki energi tersimpan karena bentuknya, yaitu apa?", "Selain posisi, perubahan bentuk benda juga dapat menyimpan energi apa?"], answer: "Energi potensial elastis", distractors: ["Energi listrik", "Energi bunyi", "Energi cahaya"], explanation: "Benda elastis yang diregangkan atau ditekan dapat menyimpan energi potensial elastis." },
  { topic: "Sumber energi", forms: ["Matahari tergolong sumber energi apa?", "Manakah sumber energi yang dapat tersedia kembali setiap hari?", "Energi panel surya berasal dari sumber apa?"], answer: "Sumber energi terbarukan", distractors: ["Bahan bakar fosil", "Logam tambang", "Sumber yang hanya ada sekali"], explanation: "Matahari merupakan sumber energi terbarukan yang terus memancarkan cahaya dan panas." },
  { topic: "Sumber energi", forms: ["Apa yang menyebabkan udara bergerak dan menghasilkan angin?", "Angin terbentuk terutama karena pemanasan permukaan Bumi yang tidak merata oleh apa?", "Perbedaan suhu dan tekanan udara dapat membuat apa bergerak?"], answer: "Udara bergerak karena perbedaan pemanasan dan tekanan", distractors: ["Cahaya bulan menarik udara", "Air laut berubah menjadi batu", "Bumi berhenti berputar"], explanation: "Pemanasan Matahari yang tidak merata menimbulkan perbedaan suhu dan tekanan sehingga udara bergerak." },
  { topic: "Sumber energi", forms: ["Pada PLTA, air yang mengalir memutar bagian apa?", "Energi gerak air di pembangkit listrik digunakan untuk memutar apa?", "Bagian PLTA yang berputar lalu membantu generator menghasilkan listrik adalah apa?"], answer: "Turbin", distractors: ["Panel surya", "Kompor", "Baterai kering"], explanation: "Aliran air memutar turbin yang terhubung ke generator." },
  { topic: "Sumber energi", forms: ["Batu bara terbentuk dari sisa organisme purba selama waktu yang sangat lama. Batu bara termasuk apa?", "Mengapa batu bara disebut bahan bakar fosil?", "Sumber energi yang persediaannya terbatas dan terbentuk sangat lama adalah apa?"], answer: "Sumber energi tidak terbarukan", distractors: ["Sumber energi yang terbentuk tiap hari", "Sumber energi cahaya", "Sumber energi bunyi"], explanation: "Batu bara membutuhkan waktu geologis yang sangat lama untuk terbentuk, sehingga tidak dapat diganti cepat." },
  { topic: "Sumber energi", forms: ["Sumber energi yang berasal dari bahan organik seperti sisa tanaman disebut apa?", "Serpihan kayu dan sisa tanaman yang dimanfaatkan sebagai energi termasuk apa?", "Bahan organik yang dapat diolah menjadi energi disebut apa?"], answer: "Biomassa", distractors: ["Batu bara", "Energi bunyi", "Logam"], explanation: "Biomassa adalah bahan organik dari tumbuhan atau hewan yang dapat dimanfaatkan sebagai sumber energi." },
  { topic: "Sumber energi", forms: ["Energi panas yang berasal dari dalam Bumi disebut apa?", "Pembangkit geotermal memanfaatkan energi apa?", "Di daerah tertentu, panas dari batuan bawah permukaan dapat menjadi sumber energi apa?"], answer: "Energi panas bumi", distractors: ["Energi angin", "Energi bunyi", "Energi potensial elastis"], explanation: "Panas bumi atau geotermal berasal dari panas di dalam Bumi dan dapat digunakan untuk pembangkit di lokasi yang sesuai." },
  { topic: "Sumber energi", forms: ["Tubuh menggunakan zat gizi dari makanan sebagai sumber energi dalam bentuk apa?", "Bahan bakar yang digunakan sel tubuh setelah makanan dicerna menyimpan energi apa?", "Energi yang tersimpan dalam nasi dan buah bagi tubuh adalah energi apa?"], answer: "Energi kimia", distractors: ["Energi cahaya", "Energi bunyi", "Energi nuklir"], explanation: "Makanan menyimpan energi kimia yang diolah tubuh menjadi energi untuk aktivitas." },
  { topic: "Perubahan energi", forms: ["Lampu yang menyala mengubah energi listrik terutama menjadi apa?", "Perubahan energi utama pada lampu adalah dari listrik menjadi apa?", "Saat sakelar lampu dinyalakan, energi listrik berubah menjadi cahaya dan sedikit apa?"], answer: "Energi cahaya dan sebagian energi panas", distractors: ["Energi potensial saja", "Energi kimia saja", "Energi air"], explanation: "Lampu mengubah listrik menjadi cahaya; sebagian energi juga dilepaskan sebagai panas." },
  { topic: "Perubahan energi", forms: ["Perubahan energi utama pada kipas angin adalah apa?", "Energi listrik pada kipas berubah menjadi energi apa yang membuat baling-baling berputar?", "Kipas yang bergerak menunjukkan perubahan listrik menjadi apa?"], answer: "Energi gerak", distractors: ["Energi kimia", "Energi potensial gravitasi", "Energi cahaya saja"], explanation: "Motor kipas mengubah energi listrik menjadi gerak baling-baling, disertai bunyi dan panas kecil." },
  { topic: "Perubahan energi", forms: ["Setrika mengubah energi listrik terutama menjadi energi apa?", "Agar pakaian licin, setrika listrik menghasilkan bentuk energi apa?", "Kawat pemanas pada setrika mengubah listrik menjadi apa?"], answer: "Energi panas", distractors: ["Energi bunyi", "Energi potensial", "Energi cahaya saja"], explanation: "Elemen pemanas setrika mengubah energi listrik menjadi energi panas." },
  { topic: "Perubahan energi", forms: ["Saat berlari, energi kimia dari makanan berubah menjadi apa?", "Tubuh mengubah energi makanan menjadi gerak dan sebagian menjadi apa?", "Energi kimia makanan membantu otot bergerak serta menghasilkan apa?"], answer: "Energi gerak dan panas", distractors: ["Energi listrik saja", "Energi cahaya saja", "Energi potensial tanpa perubahan"], explanation: "Tubuh menggunakan energi kimia untuk kerja otot; sebagian energi dilepas sebagai panas." },
  { topic: "Perubahan energi", forms: ["Saat kayu terbakar, energi kimia berubah terutama menjadi apa?", "Pembakaran bahan bakar melepaskan energi kimia sebagai panas dan apa?", "Api menghasilkan panas dan cahaya dari perubahan energi apa?"], answer: "Energi panas dan cahaya", distractors: ["Energi listrik saja", "Energi potensial saja", "Energi bunyi saja"], explanation: "Pembakaran mengubah energi kimia bahan bakar menjadi panas dan cahaya, serta menghasilkan zat sisa." },
  { topic: "Perubahan energi", forms: ["Panel surya mengubah energi cahaya Matahari menjadi energi apa?", "Apa keluaran utama sel surya saat menerima cahaya?", "Perubahan energi yang berlangsung pada panel surya adalah cahaya menjadi apa?"], answer: "Energi listrik", distractors: ["Energi bunyi", "Energi kimia makanan", "Energi gerak langsung"], explanation: "Sel fotovoltaik mengubah sebagian energi cahaya menjadi energi listrik." },
  { topic: "Perubahan energi", forms: ["Generator pada turbin angin mengubah energi gerak menjadi apa?", "Ketika poros generator berputar, energi yang dihasilkan adalah apa?", "Pembangkit angin mengubah putaran turbin menjadi energi apa?"], answer: "Energi listrik", distractors: ["Energi kimia", "Energi cahaya langsung", "Energi bunyi saja"], explanation: "Generator mengubah energi mekanik dari putaran menjadi energi listrik." },
  { topic: "Perubahan energi", forms: ["Ketika bola jatuh, energi potensial gravitasi berubah menjadi apa?", "Semakin dekat benda jatuh ke tanah, energi geraknya bertambah. Energi apa yang berubah menjadi gerak?", "Bola yang dilepaskan dari ketinggian mengubah energi posisinya menjadi energi apa?"], answer: "Energi kinetik", distractors: ["Energi kimia", "Energi listrik", "Energi bunyi saja"], explanation: "Saat jatuh, energi potensial gravitasi berubah menjadi energi kinetik." },
  { topic: "Energi berkelanjutan", forms: ["Apa ciri utama sumber energi terbarukan?", "Mengapa sinar Matahari dan angin disebut terbarukan?", "Sumber energi yang dapat pulih kembali dalam waktu relatif singkat disebut apa?"], answer: "Dapat tersedia kembali secara alami dalam waktu relatif singkat", distractors: ["Jumlahnya selalu berkurang tanpa pulih", "Terbentuk hanya dalam jutaan tahun", "Hanya dapat digunakan sekali"], explanation: "Sumber terbarukan dapat dipulihkan oleh proses alam relatif cepat dibandingkan skala penggunaan manusia." },
  { topic: "Energi berkelanjutan", forms: ["Manakah yang termasuk energi tidak terbarukan?", "Contoh bahan bakar fosil yang persediaannya terbatas adalah apa?", "Batu bara, minyak bumi, dan gas alam termasuk kelompok apa?"], answer: "Bahan bakar fosil", distractors: ["Angin dan matahari", "Air mengalir", "Panas bumi"], explanation: "Batu bara, minyak bumi, dan gas alam termasuk sumber energi tidak terbarukan." },
  { topic: "Energi berkelanjutan", forms: ["Mengapa minyak bumi disebut tidak terbarukan?", "Apa alasan utama persediaan gas alam perlu dihemat?", "Bahan bakar fosil terbentuk jauh lebih lambat daripada waktu penggunaannya. Apa akibatnya?"], answer: "Terbentuk sangat lama dan persediaannya terbatas", distractors: ["Dapat dibuat dari cahaya dalam sehari", "Selalu tumbuh kembali setiap malam", "Tidak mengandung energi"], explanation: "Bahan bakar fosil terbentuk selama jutaan tahun, sehingga persediaannya terbatas pada skala kehidupan manusia." },
  { topic: "Energi berkelanjutan", forms: ["Salah satu keuntungan memakai panel surya saat beroperasi adalah apa?", "Energi matahari dapat membantu mengurangi apa saat listrik dihasilkan?", "Mengapa energi surya dapat menjadi pilihan lebih bersih saat digunakan?"], answer: "Tidak membakar bahan bakar fosil secara langsung saat menghasilkan listrik", distractors: ["Tidak membutuhkan bahan atau lahan apa pun", "Menghasilkan listrik tanpa cahaya", "Selalu tersedia sama kuat setiap waktu"], explanation: "Panel surya tidak membakar bahan bakar saat beroperasi, meski pembuatan dan pemasangannya tetap memiliki dampak." },
  { topic: "Energi berkelanjutan", forms: ["Apa salah satu dampak pembakaran bahan bakar fosil?", "Asap pembangkit berbahan bakar batu bara dapat menambah apa di atmosfer?", "Menggunakan banyak bahan bakar fosil dapat memperburuk masalah apa?"], answer: "Polusi udara dan emisi gas rumah kaca", distractors: ["Hujan menjadi sumber listrik", "Angin berhenti bertiup selamanya", "Oksigen bertambah tanpa batas"], explanation: "Pembakaran bahan bakar fosil melepaskan polutan udara dan gas rumah kaca." },
  { topic: "Energi berkelanjutan", forms: ["Mengapa bendungan PLTA perlu direncanakan dengan baik?", "Apa yang perlu diperhatikan ketika membangun pembangkit air?", "Pembangkit air terbarukan, tetapi pembangunan bendungan dapat memengaruhi apa?"], answer: "Aliran sungai, habitat, dan kehidupan masyarakat sekitar", distractors: ["Warna panel surya", "Jumlah bintang di langit", "Bentuk awan saja"], explanation: "Bendungan dapat mengubah aliran sungai dan memengaruhi ekosistem serta masyarakat, jadi perlu perencanaan." },
  { topic: "Energi berkelanjutan", forms: ["Kapan biomassa dapat dikelola sebagai sumber energi terbarukan?", "Apa syarat agar pemanfaatan biomassa tetap berkelanjutan?", "Mengapa pengambilan bahan biomassa perlu diatur?"], answer: "Bahan organik dipulihkan dan dikelola agar tidak melebihi ketersediaannya", distractors: ["Semua hutan ditebang sekaligus", "Sisa tanaman dibakar tanpa kendali", "Bahan organik tidak pernah diganti"], explanation: "Biomassa dapat diperbarui jika bahan bakunya dikelola dengan baik dan tidak menyebabkan kerusakan lingkungan." },
  { topic: "Hemat energi", forms: ["Apa tindakan sederhana yang menghemat listrik di ruang kosong?", "Saat meninggalkan kelas, apa yang sebaiknya dilakukan pada lampu yang tidak dibutuhkan?", "Bagaimana cara mengurangi listrik yang terbuang saat tidak ada orang di ruangan?"], answer: "Mematikan lampu dan alat yang tidak digunakan", distractors: ["Membiarkan semua alat menyala", "Menutup semua ventilasi", "Menyalakan lebih banyak lampu"], explanation: "Mematikan peralatan yang tidak dibutuhkan mengurangi pemakaian energi." },
  { topic: "Hemat energi", forms: ["Mengapa lampu LED sering dipilih sebagai lampu hemat energi?", "Dibanding lampu pijar lama dengan terang serupa, lampu LED umumnya menggunakan apa?", "Lampu apa yang umumnya lebih efisien untuk menghasilkan cahaya?"], answer: "Lebih sedikit energi listrik", distractors: ["Lebih banyak bahan bakar", "Energi angin langsung", "Tidak menggunakan energi sama sekali"], explanation: "Lampu LED umumnya menggunakan lebih sedikit listrik daripada lampu pijar untuk keluaran cahaya yang sebanding." },
  { topic: "Hemat energi", forms: ["Apa kebiasaan baik setelah selesai memakai pengisi daya?", "Untuk mengurangi pemakaian siaga, apa yang dapat dilakukan pada charger yang tidak digunakan?", "Bagaimana cara bijak menggunakan pengisi daya?"], answer: "Melepasnya dari stopkontak setelah digunakan dengan aman", distractors: ["Membiarkannya tertancap selamanya", "Menutupinya dengan kain saat panas", "Memutus kabel dengan menariknya"], explanation: "Melepas charger yang tidak digunakan dapat mengurangi pemakaian siaga. Selalu pegang kepala steker dengan aman." },
  { topic: "Hemat energi", forms: ["Apa cara memanfaatkan cahaya alami di siang hari?", "Jika kelas terang oleh sinar Matahari, tindakan hemat apa yang bisa dilakukan?", "Bagaimana mengurangi penggunaan lampu pada siang hari?"], answer: "Membuka tirai jika aman dan cahaya cukup", distractors: ["Menutup jendela rapat dan menyalakan semua lampu", "Menyalakan proyektor", "Membiarkan lampu menyala di ruangan kosong"], explanation: "Cahaya alami dapat dimanfaatkan bila cukup dan tidak menimbulkan silau atau panas berlebihan." },
  { topic: "Hemat energi", forms: ["Saat pendingin ruangan digunakan, cara apa membantu menghemat energi?", "Agar udara dingin tidak banyak keluar, apa yang sebaiknya dilakukan?", "Kebiasaan apa yang membantu AC bekerja lebih efisien?"], answer: "Menutup pintu dan jendela serta mengatur suhu dengan bijak", distractors: ["Membiarkan pintu terbuka", "Mengatur suhu terendah sepanjang waktu", "Menyalakan AC di ruang kosong"], explanation: "Menutup pintu dan mengatur suhu nyaman membantu mengurangi beban pendingin ruangan." },
  { topic: "Hemat energi", forms: ["Apa pilihan yang baik untuk perjalanan dekat jika aman?", "Cara bergerak yang dapat mengurangi penggunaan bahan bakar untuk jarak pendek adalah apa?", "Untuk pergi ke tempat dekat, pilihan hemat energi dan sehat adalah apa?"], answer: "Berjalan kaki atau bersepeda", distractors: ["Menyalakan kendaraan lalu diam", "Menggunakan dua mobil sekaligus", "Membiarkan mesin menyala lama"], explanation: "Berjalan kaki atau bersepeda untuk jarak dekat jika aman dapat mengurangi penggunaan bahan bakar dan bermanfaat bagi kesehatan." },
  { topic: "Hemat energi", forms: ["Apa manfaat menghemat energi bagi lingkungan?", "Mengapa penggunaan energi fosil yang lebih efisien dapat membantu lingkungan?", "Apa hubungan hemat energi dengan sumber daya alam?"], answer: "Mengurangi pemborosan sumber daya dan dapat menekan polusi", distractors: ["Membuat energi bertambah tanpa batas", "Menghentikan semua proses alam", "Membuat alat tidak membutuhkan perawatan"], explanation: "Penghematan dapat mengurangi kebutuhan energi dan pembakaran bahan bakar, sehingga membantu menekan polusi dan penggunaan sumber daya." },
  { topic: "Penerapan energi", forms: ["Panel surya biasanya menghasilkan listrik lebih baik ketika menerima apa?", "Apa yang membantu panel surya menangkap energi Matahari?", "Agar panel surya bekerja, komponen apa harus menerima cahaya?"], answer: "Cahaya Matahari yang cukup", distractors: ["Suara keras", "Air hujan saja", "Angin tanpa cahaya"], explanation: "Sel surya memerlukan cahaya untuk menghasilkan listrik; arah dan intensitas cahaya memengaruhi hasilnya." },
  { topic: "Penerapan energi", forms: ["Mengapa air di tempat tinggi dapat memutar turbin saat dialirkan?", "Energi apa yang dimiliki air sebelum mengalir turun dari bendungan?", "Apa yang membuat air di ketinggian mampu melakukan kerja saat jatuh?"], answer: "Energi potensial gravitasi", distractors: ["Energi bunyi", "Energi kimia dari daun", "Energi cahaya"], explanation: "Air di tempat tinggi memiliki energi potensial gravitasi yang berubah menjadi gerak saat mengalir turun." },
  { topic: "Penerapan energi", forms: ["Apa yang dibutuhkan agar bunyi dapat merambat ke telinga kita?", "Bunyi merambat melalui apa?", "Mengapa bunyi tidak dapat merambat di ruang hampa?"], answer: "Medium seperti udara, air, atau benda padat", distractors: ["Cahaya saja", "Ruang hampa tanpa partikel", "Warna benda"], explanation: "Bunyi memerlukan medium berupa partikel yang bergetar, sehingga tidak merambat melalui ruang hampa." },
  { topic: "Penerapan energi", forms: ["Pembangkit listrik tenaga angin memanfaatkan energi apa sebelum menjadi listrik?", "Urutan perubahan energi pada turbin angin yang tepat adalah apa?", "Apa yang memutar baling-baling turbin angin?"], answer: "Energi gerak angin", distractors: ["Energi kimia makanan", "Energi cahaya dari bulan", "Energi panas dari es"], explanation: "Angin yang bergerak memutar baling-baling; generator kemudian mengubah gerak menjadi listrik." },
  { topic: "Penerapan energi", forms: ["Apa yang terjadi pada energi baterai saat senter dinyalakan?", "Energi kimia dalam baterai pada senter berubah melalui listrik menjadi apa?", "Senter menyala ketika energi yang tersimpan di baterai akhirnya menghasilkan apa?"], answer: "Energi cahaya dan sebagian panas", distractors: ["Energi potensial gravitasi saja", "Energi air", "Energi makanan"], explanation: "Energi kimia baterai berubah menjadi energi listrik, lalu lampu menghasilkan cahaya dan sedikit panas." },
  { topic: "Penerapan energi", forms: ["Apa kesamaan panel surya dan kincir angin?", "Mengapa kedua teknologi itu dapat mendukung energi bersih?", "Panel surya dan turbin angin sama-sama dapat menghasilkan apa?"], answer: "Listrik dengan memanfaatkan sumber energi terbarukan", distractors: ["Batu bara", "Bahan bakar minyak secara langsung", "Makanan untuk tubuh"], explanation: "Panel surya memanfaatkan cahaya Matahari dan turbin memanfaatkan angin untuk menghasilkan listrik." },
  { topic: "Penerapan energi", forms: ["Apa yang dapat terjadi ketika energi gerak berubah karena gesekan?", "Mengapa rem sepeda terasa hangat setelah digunakan?", "Gesekan pada benda bergerak biasanya mengubah sebagian energi menjadi apa?"], answer: "Energi panas", distractors: ["Energi cahaya saja", "Energi kimia baru", "Energi potensial meningkat selalu"], explanation: "Gesekan mengubah sebagian energi gerak menjadi panas, sehingga permukaan dapat terasa hangat." },
  { topic: "Penerapan energi", forms: ["Saat seseorang memukul drum, apa yang bergetar untuk menghasilkan bunyi?", "Energi gerak tangan saat memukul drum berubah menjadi getaran dan apa?", "Bunyi drum timbul karena bagian drum mengalami apa?"], answer: "Getaran", distractors: ["Pembekuan", "Penguapan", "Perubahan warna saja"], explanation: "Pukulan membuat membran drum bergetar, dan getaran itu menghasilkan bunyi." },
  { topic: "Penerapan energi", forms: ["Apa contoh perubahan energi kimia menjadi gerak pada kehidupan sehari-hari?", "Ketika anak bersepeda setelah makan, perubahan energi yang terjadi adalah apa?", "Energi makanan yang digunakan otot saat berlari berubah menjadi apa?"], answer: "Energi kimia menjadi energi gerak", distractors: ["Energi bunyi menjadi cahaya", "Energi potensial menjadi listrik", "Energi cahaya menjadi makanan secara langsung di otot"], explanation: "Tubuh menggunakan energi kimia dari makanan untuk menggerakkan otot." },
  { topic: "Penerapan energi", forms: ["Mengapa satu sumber energi saja belum tentu cocok untuk semua daerah?", "Apa alasan kota perlu mempertimbangkan beberapa sumber energi?", "Pemilihan sumber energi yang baik perlu menyesuaikan apa?"], answer: "Ketersediaan lokal, biaya, kebutuhan, dan dampak lingkungan", distractors: ["Warna gedung saja", "Jumlah kendaraan mainan", "Nama robot penjaga"], explanation: "Sumber energi berbeda ketersediaan, biaya, keandalan, dan dampaknya; perencanaan perlu menimbang semuanya." },
  { topic: "Penerapan energi", forms: ["Bagaimana energi listrik pada speaker menjadi bunyi?", "Speaker menghasilkan bunyi karena listrik menyebabkan bagian tertentu apa?", "Perubahan energi pada speaker adalah listrik menjadi getaran dan apa?"], answer: "Energi bunyi", distractors: ["Energi potensial gravitasi", "Energi kimia", "Energi air"], explanation: "Arus listrik membuat komponen speaker bergetar sehingga menghasilkan gelombang bunyi." },
  { topic: "Penerapan energi", forms: ["Apa bentuk energi utama yang berpindah dari api ke tangan yang dekat?", "Saat tangan terasa hangat di dekat benda panas, energi apa yang diterima?", "Panas merambat dari benda bersuhu tinggi ke benda yang lebih dingin sebagai apa?"], answer: "Energi panas", distractors: ["Energi bunyi", "Energi kimia saja", "Energi potensial"], explanation: "Energi panas berpindah dari benda bersuhu lebih tinggi ke benda yang lebih rendah suhunya." },
];

export const questionBank: Question[] = seeds.flatMap((seed, index) => seed.forms.map((prompt, variant) => ({
  id: `ERA-${String(index + 1).padStart(2, "0")}-${variant + 1}`,
  topic: seed.topic,
  difficulty: variant === 0 ? "Mudah" : variant === 1 ? "Sedang" : "Menantang",
  prompt,
  options: [seed.answer, ...seed.distractors],
  answer: seed.answer,
  explanation: seed.explanation,
})));

export const trueFalseQuestions = [
  { statement: "Makanan menyimpan energi kimia yang digunakan tubuh.", answer: true, explanation: "Zat gizi pada makanan menyimpan energi kimia bagi tubuh." },
  { statement: "Lampu mengubah energi listrik menjadi cahaya dan sebagian panas.", answer: true, explanation: "Itulah perubahan energi yang terjadi pada lampu." },
  { statement: "Batu bara dapat terbentuk kembali dalam beberapa hari.", answer: false, explanation: "Batu bara terbentuk selama waktu geologis yang sangat lama." },
  { statement: "Benda yang bergerak memiliki energi kinetik.", answer: true, explanation: "Energi kinetik adalah energi karena gerak." },
  { statement: "Angin dapat digunakan untuk memutar turbin.", answer: true, explanation: "Energi gerak angin memutar baling-baling turbin." },
  { statement: "Energi bunyi dapat merambat di ruang hampa.", answer: false, explanation: "Bunyi membutuhkan medium seperti udara atau air." },
  { statement: "Panel surya memanfaatkan cahaya Matahari untuk menghasilkan listrik.", answer: true, explanation: "Sel surya mengubah sebagian energi cahaya menjadi listrik." },
  { statement: "Setrika listrik mengubah energi listrik menjadi panas.", answer: true, explanation: "Elemen pemanas pada setrika mengubah listrik menjadi panas." },
  { statement: "Minyak bumi termasuk sumber energi terbarukan.", answer: false, explanation: "Minyak bumi adalah bahan bakar fosil yang persediaannya terbatas." },
  { statement: "Air di tempat tinggi dapat memiliki energi potensial gravitasi.", answer: true, explanation: "Posisi di ketinggian membuat air memiliki energi potensial gravitasi." },
  { statement: "Kipas angin menghasilkan gerak dari energi listrik.", answer: true, explanation: "Motor listrik memutar baling-baling kipas." },
  { statement: "Semua sumber energi terbarukan tidak memiliki dampak lingkungan sama sekali.", answer: false, explanation: "Dampak tetap ada dan perlu dikelola, misalnya pembangunan bendungan atau fasilitas energi." },
  { statement: "Mematikan lampu di ruang kosong merupakan kebiasaan hemat energi.", answer: true, explanation: "Lampu yang tidak dibutuhkan sebaiknya dimatikan." },
  { statement: "Baterai menyimpan energi kimia.", answer: true, explanation: "Reaksi kimia di baterai menyediakan energi listrik saat rangkaian bekerja." },
  { statement: "Generator dapat mengubah energi gerak menjadi listrik.", answer: true, explanation: "Generator mengubah energi mekanik pada poros menjadi energi listrik." },
  { statement: "Panas selalu berpindah dari benda lebih dingin ke benda lebih panas secara alami.", answer: false, explanation: "Secara alami panas berpindah dari suhu lebih tinggi ke suhu lebih rendah." },
  { statement: "Biomassa dapat berasal dari bahan organik seperti sisa tanaman.", answer: true, explanation: "Biomassa berasal dari bahan organik yang dapat dimanfaatkan sebagai energi." },
  { statement: "Bola yang jatuh dapat mengubah energi potensial menjadi energi kinetik.", answer: true, explanation: "Saat jatuh, energi posisi berubah menjadi energi gerak." },
  { statement: "Berjalan kaki untuk perjalanan dekat yang aman dapat mengurangi penggunaan bahan bakar.", answer: true, explanation: "Berjalan kaki dapat menggantikan perjalanan kendaraan bermotor untuk jarak dekat." },
  { statement: "Sumber energi terbarukan dapat pulih relatif cepat melalui proses alam.", answer: true, explanation: "Matahari, angin, air, panas bumi, dan biomassa dapat diperbarui dengan pengelolaan yang sesuai." },
];

export const matchingPairs = [
  { left: "Matahari", right: "Panel surya menghasilkan listrik", category: "sumber" },
  { left: "Angin", right: "Memutar turbin angin", category: "sumber" },
  { left: "Air mengalir", right: "Memutar turbin PLTA", category: "sumber" },
  { left: "Makanan", right: "Energi kimia bagi tubuh", category: "sumber" },
  { left: "Batu bara", right: "Bahan bakar fosil tidak terbarukan", category: "sumber" },
  { left: "Panas bumi", right: "Geotermal", category: "sumber" },
  { left: "Lampu", right: "Listrik menjadi cahaya dan panas", category: "perubahan" },
  { left: "Kipas angin", right: "Listrik menjadi gerak", category: "perubahan" },
  { left: "Setrika", right: "Listrik menjadi panas", category: "perubahan" },
  { left: "Speaker", right: "Listrik menjadi bunyi", category: "perubahan" },
  { left: "Generator", right: "Gerak menjadi listrik", category: "perubahan" },
  { left: "Bola jatuh", right: "Potensial menjadi kinetik", category: "perubahan" },
  { left: "Matahari", right: "Terbarukan", category: "kategori" },
  { left: "Minyak bumi", right: "Tidak terbarukan", category: "kategori" },
  { left: "Biomassa", right: "Bahan organik yang dikelola", category: "kategori" },
  { left: "Benda bergerak", right: "Energi kinetik", category: "bentuk" },
  { left: "Baterai", right: "Menyimpan energi kimia", category: "bentuk" },
  { left: "Bel bergetar", right: "Energi bunyi", category: "bentuk" },
  { left: "Air di bendungan", right: "Energi potensial gravitasi", category: "bentuk" },
  { left: "Panci di kompor", right: "Energi panas", category: "bentuk" },
];

export const caseStudies = [
  { scenario: "Pukul 12 siang, kelas terang oleh cahaya Matahari tetapi semua lampu tetap menyala.", question: "Apa tindakan hemat energi yang paling tepat?", options: ["Matikan lampu jika cahaya alami cukup", "Nyalakan lampu tambahan", "Tutup semua jendela", "Biarkan proyektor menyala"], answer: "Matikan lampu jika cahaya alami cukup", topic: "Hemat energi", explanation: "Gunakan cahaya alami jika cukup dan nyaman, lalu matikan lampu yang tidak dibutuhkan." },
  { scenario: "Rani ingin mengisi daya ponsel. Baterai terisi penuh dan pengisi daya masih tertancap.", question: "Apa kebiasaan aman dan hemat yang sebaiknya dilakukan?", options: ["Cabut pengisi daya dengan memegang kepala steker", "Tarik kabelnya kuat-kuat", "Tutup pengisi daya dengan kain", "Biarkan tertancap sepanjang minggu"], answer: "Cabut pengisi daya dengan memegang kepala steker", topic: "Hemat energi", explanation: "Cabut charger setelah digunakan. Pegang kepala steker, bukan menarik kabel." },
  { scenario: "Sebuah bola dilepaskan dari bagian atas lintasan miring.", question: "Perubahan energi yang paling tepat ketika bola meluncur turun adalah apa?", options: ["Energi potensial menjadi energi kinetik", "Energi bunyi menjadi cahaya", "Energi listrik menjadi kimia", "Energi panas menjadi makanan"], answer: "Energi potensial menjadi energi kinetik", topic: "Perubahan energi", explanation: "Ketinggian memberi energi potensial, lalu saat bergerak energi kinetiknya bertambah." },
  { scenario: "Angin bertiup dan baling-baling turbin di bukit mulai berputar.", question: "Urutan perubahan energi yang terjadi adalah apa?", options: ["Gerak angin, putaran turbin, listrik dari generator", "Listrik, makanan, cahaya", "Panas, bunyi, batu bara", "Cahaya, air, energi kimia"], answer: "Gerak angin, putaran turbin, listrik dari generator", topic: "Perubahan energi", explanation: "Angin memutar turbin dan generator mengubah gerak menjadi listrik." },
  { scenario: "Sekolah akan memilih sumber listrik untuk atap gedung yang banyak menerima sinar Matahari.", question: "Pilihan yang sesuai untuk dicoba adalah apa?", options: ["Panel surya", "Kompor minyak", "Batu bara di setiap kelas", "Speaker besar"], answer: "Panel surya", topic: "Sumber energi", explanation: "Atap yang mendapat cahaya dapat dimanfaatkan untuk panel surya setelah mempertimbangkan kondisi dan biaya." },
  { scenario: "Keluarga tinggal dekat sungai dengan aliran yang cukup deras. Mereka berdiskusi tentang pembangkit air.", question: "Apa yang perlu diperiksa selain ketersediaan air?", options: ["Dampak terhadap sungai, habitat, biaya, dan masyarakat", "Warna seragam siswa", "Jumlah bintang di malam hari", "Bentuk televisi"], answer: "Dampak terhadap sungai, habitat, biaya, dan masyarakat", topic: "Energi berkelanjutan", explanation: "Pembangkit air perlu mempertimbangkan lingkungan dan kebutuhan warga sekitar." },
  { scenario: "Bima berlari lalu merasa tubuhnya lebih hangat dan napasnya lebih cepat.", question: "Energi makanan dalam tubuh Bima digunakan untuk apa?", options: ["Gerak dan proses tubuh serta sebagian menjadi panas", "Membuat tubuh menghasilkan cahaya", "Mengubah makanan menjadi batu bara", "Menghentikan semua getaran"], answer: "Gerak dan proses tubuh serta sebagian menjadi panas", topic: "Perubahan energi", explanation: "Tubuh mengubah energi kimia makanan untuk aktivitas dan melepaskan sebagian energi sebagai panas." },
  { scenario: "Rumah Sita memakai lampu pijar lama selama berjam-jam meskipun lampunya sangat panas.", question: "Pilihan yang dapat membantu penggunaan listrik lebih efisien adalah apa?", options: ["Gunakan lampu LED sesuai kebutuhan", "Tambah lampu pijar", "Tutup lampu dengan kertas", "Biarkan lampu menyala saat pergi"], answer: "Gunakan lampu LED sesuai kebutuhan", topic: "Hemat energi", explanation: "Lampu LED umumnya lebih efisien. Lampu juga perlu dimatikan saat tidak dibutuhkan." },
  { scenario: "Di desa, pasokan angin berubah-ubah dan Matahari tidak selalu bersinar terang.", question: "Mengapa perencana energi sebaiknya mempertimbangkan lebih dari satu sumber?", options: ["Agar pasokan lebih sesuai kebutuhan dan kondisi setempat", "Agar tidak perlu merawat alat", "Agar semua sumber menghasilkan sama setiap saat", "Agar listrik digunakan sebanyak mungkin"], answer: "Agar pasokan lebih sesuai kebutuhan dan kondisi setempat", topic: "Energi berkelanjutan", explanation: "Kombinasi sumber, penyimpanan, biaya, dan kondisi lokal membantu menjaga keandalan pasokan." },
  { scenario: "Dina memukul drum kecil. Ia mendengar bunyi dan melihat permukaan drum bergerak cepat.", question: "Apa yang menyebabkan bunyi drum?", options: ["Getaran permukaan drum yang merambat melalui udara", "Permukaan drum menghasilkan cahaya", "Udara berubah menjadi air", "Energi potensial menjadi makanan"], answer: "Getaran permukaan drum yang merambat melalui udara", topic: "Bentuk energi", explanation: "Pukulan membuat permukaan drum bergetar dan getaran itu merambat melalui udara sebagai bunyi." },
];

export const glossary = [
  { term: "Energi", definition: "Kemampuan untuk melakukan kerja atau menyebabkan perubahan." },
  { term: "Energi kinetik", definition: "Energi yang dimiliki benda karena bergerak." },
  { term: "Energi potensial", definition: "Energi tersimpan karena posisi atau keadaan suatu benda." },
  { term: "Energi kimia", definition: "Energi yang tersimpan dalam zat, seperti makanan, baterai, dan bahan bakar." },
  { term: "Energi terbarukan", definition: "Energi dari sumber yang dapat dipulihkan secara alami dalam waktu relatif singkat." },
  { term: "Energi tidak terbarukan", definition: "Energi dari persediaan terbatas yang terbentuk dalam waktu sangat lama." },
  { term: "Turbin", definition: "Mesin berbilah yang berputar saat didorong air, angin, atau uap." },
  { term: "Generator", definition: "Alat yang mengubah energi gerak menjadi energi listrik." },
  { term: "Biomassa", definition: "Bahan organik dari tumbuhan atau hewan yang dapat dimanfaatkan sebagai sumber energi." },
  { term: "Geotermal", definition: "Energi panas yang berasal dari dalam Bumi." },
  { term: "Panel surya", definition: "Perangkat yang mengubah sebagian energi cahaya menjadi energi listrik." },
  { term: "Efisiensi energi", definition: "Menggunakan energi secukupnya untuk memperoleh manfaat yang dibutuhkan." },
];

export const gameCatalog = [
  { id: "quiz", title: "Energy Quiz", icon: "⚡", text: "Jawab cepat sebelum waktu habis.", color: "#ffd267", badge: "15 DETIK" },
  { id: "matching", title: "Energy Matching", icon: "🔗", text: "Pasangkan sumber, bentuk, dan manfaat energi.", color: "#65dffc", badge: "PASANGKAN" },
  { id: "puzzle", title: "Energy Puzzle", icon: "🧩", text: "Susun urutan perubahan energi yang benar.", color: "#af9cff", badge: "URUTKAN" },
  { id: "hunt", title: "Robot Energy Hunt", icon: "💎", text: "Gerakkan EVO untuk mengumpulkan kristal energi.", color: "#70e9c9", badge: "JELAJAHI" },
  { id: "sorting", title: "Energy Sorting", icon: "🌱", text: "Kelompokkan sumber terbarukan dan terbatas.", color: "#9be887", badge: "KELOMPOKKAN" },
  { id: "truefalse", title: "True or False", icon: "✓?", text: "Uji pengetahuanmu dengan pernyataan cepat.", color: "#72d4ff", badge: "BENAR / SALAH" },
  { id: "detective", title: "Energy Detective", icon: "🔎", text: "Temukan kebiasaan boros di rumah futuristik.", color: "#ffb06d", badge: "TEMUKAN" },
  { id: "boss", title: "Boss Battle", icon: "🛡️", text: "Kalahkan penjaga dengan jawaban tepat.", color: "#ff7d91", badge: "BOSS 5 HP" },
] as const;
