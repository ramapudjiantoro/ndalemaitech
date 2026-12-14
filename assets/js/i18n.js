/* ==========================================================================
   Ndalem AI Tech — pengalih bahasa (Indonesia / English)
   - Bahasa Indonesia adalah teks asli di HTML; tidak ada yang diubah.
   - Saat English dipilih, teks dicocokkan ke kamus di bawah lalu diganti.
     Teks aslinya disimpan, jadi kembali ke Indonesia memulihkannya persis.
   - Teks yang dibuat skrip (Pendopo, tombol WhatsApp di Kontak) ikut
     diterjemahkan lewat pengamat perubahan halaman.
   - Pilihan disimpan di localStorage ('lang'); bawaan: Indonesia.
   ========================================================================== */
(function () {
  'use strict';

  var KAMUS = {
    /* ---------- umum: header, menu, footer ---------- */
    'Beranda': 'Home',
    'Kontak': 'Contact',
    'Ngobrol dulu, monggo': "Let's chat first, monggo",
    'Lewati ke konten utama': 'Skip to main content',
    'Ganti mode terang atau gelap': 'Switch between light and dark mode',
    'Ganti mode terang/gelap': 'Switch light/dark mode',
    'Buka menu': 'Open menu',
    'Navigasi utama': 'Main navigation',
    'Navigasi mobile': 'Mobile navigation',
    'Navigasi': 'Navigation',
    'Hubungi': 'Get in Touch',
    'Logo Ndalem AI Tech': 'Ndalem AI Tech logo',
    'Ndalem AI Tech — beranda': 'Ndalem AI Tech — home',
    'Ndalem AI Tech. Seluruh hak cipta dilindungi.': 'Ndalem AI Tech. All rights reserved.',
    'Sistem operasional digital untuk UMKM berkaryawan: absensi, izin, lembur, dan persetujuan. Juga website dan sistem booking untuk penginapan.':
      'Digital operations systems for small businesses with employees: attendance, leave, overtime, and approvals. Also websites and booking systems for guesthouses.',

    /* ---------- beranda ---------- */
    'Ndalem AI Tech — Sistem Absensi & Izin Digital untuk UMKM Berkaryawan': 'Ndalem AI Tech — Digital Attendance & Leave System for Small Businesses with Employees',
    'Ndalem AI Tech — Sistem Absensi & Izin Digital untuk UMKM': 'Ndalem AI Tech — Digital Attendance & Leave System for Small Businesses',
    'Absen, izin, cuti, dan lembur karyawan lewat HP, terekap otomatis. Sekali bayar, tanpa biaya per karyawan, dan datanya tetap di akun Google milik usahamu sendiri.':
      "Employee attendance, leave requests, annual leave, and overtime from their phones, recapped automatically. One-time payment, no per-employee fees, and the data stays in your business's own Google account.",
    'Absen, izin, cuti, dan lembur karyawan lewat HP, terekap otomatis. Sudah dipakai usaha dengan 27 karyawan.':
      'Employee attendance, leave requests, annual leave, and overtime from their phones, recapped automatically. Already in use at a business with 27 employees.',
    'Sistem Operasional Digital untuk UMKM': 'Digital Operations System for Small Businesses',
    'Absen, Izin, dan Lembur Karyawan Rapi Tanpa Rekap Manual': 'Employee Attendance, Leave, and Overtime in Order, Without Manual Recaps',
    'Saya membuatkan sistem absensi dan izin digital untuk usaha yang punya karyawan. Karyawan absen dan mengajukan izin lewat HP, rekapnya jadi sendiri.':
      'I build digital attendance and leave systems for businesses with employees. Staff clock in and request leave from their phones, and the recap builds itself.',
    'Lihat Hasil Kerja Saya': 'See My Work',
    'Lihat Tim AI Saya Bekerja': 'Watch My AI Team at Work',
    'Sudah dipakai Omah Kebon Temanggung, usaha dengan 27 karyawan': 'Already in use at Omah Kebon Temanggung, a business with 27 employees',
    'absensi karyawan · ilustrasi': 'employee attendance · illustration',
    'Hari ini': 'Today',
    'Rekap otomatis': 'Automatic recap',
    'Hadir': 'Present',
    'Izin': 'On leave',
    'Sakit': 'Sick',
    'Absen datang · 07.58': 'Clock-in · 07.58',
    'Pengajuan izin · ada bukti': 'Leave request · proof attached',
    'Tercatat': 'Recorded',
    'Menunggu persetujuan': 'Awaiting approval',
    'Pengajuan lembur · 2 jam': 'Overtime request · 2 hours',
    'Disetujui': 'Approved',
    'Ilustrasi tampilan. Angka di atas bukan data klien.': 'Illustration of the interface. The numbers above are not client data.',
    'Apakah ini masalahmu?': 'Is this your problem?',
    'Akhir bulan selalu repot merekap absen?': 'Is the end of the month always a scramble to recap attendance?',
    'Rekap absen satu per satu': 'Recapping attendance one by one',
    'Data dari mesin fingerprint atau buku absen masih harus diolah manual tiap akhir bulan.':
      'Data from the fingerprint machine or the attendance book still has to be processed by hand at the end of every month.',
    'Izin dan cuti masih di kertas': 'Leave and time off still on paper',
    'Formulir bisa hilang atau rusak, dan sulit dicek siapa sudah izin berapa kali.':
      "Forms get lost or damaged, and it's hard to check who has taken leave and how many times.",
    'Lembur diajukan lewat chat': 'Overtime requested over chat',
    'Pengajuannya tercecer di percakapan dan sulit dilacak saat dibutuhkan.':
      'Requests get scattered across conversations and are hard to track down when you need them.',
    'Admin kewalahan sendirian': 'One admin, overwhelmed',
    'Satu orang mengurus semuanya, dan pekerjaannya menumpuk di akhir bulan.':
      'One person handles everything, and the work piles up at the end of the month.',
    'Yang saya tawarkan': 'What I offer',
    'Dibuat mengikuti cara kerja usahamu, bukan sebaliknya.': 'Built around the way your business works, not the other way around.',
    'Sistem Absensi & Izin Digital': 'Digital Attendance & Leave System',
    'Absen datang dan pulang, pengajuan izin, sakit, cuti, dan lembur lewat HP karyawan. Ada halaman admin untuk menyetujui, dan rekapnya jadi otomatis.':
      "Clock-in and clock-out, leave requests, sick leave, annual leave, and overtime from employees' phones. There's an admin page for approvals, and the recap is automatic.",
    'Website & Booking Penginapan': 'Guesthouse Website & Booking',
    'Layanan kedua saya: website dan sistem booking langsung untuk guesthouse dan homestay, seperti yang sudah berjalan di Ndalem Pleret.':
      'My second service: websites and direct booking systems for guesthouses and homestays, like the one already running at Ndalem Pleret.',
    'Sekali bayar, datanya tetap milikmu': 'Pay once, and the data stays yours',
    'Tidak ada biaya per karyawan dan tidak ada tagihan bulanan wajib. Data disimpan di akun Google milik usahamu sendiri, jadi bisa kamu buka kapan saja.':
      "No per-employee fees and no mandatory monthly bills. The data is stored in your business's own Google account, so you can open it anytime.",
    'Sebelum': 'Before',
    'Sesudah': 'After',
    'Absen memakai mesin fingerprint yang datanya masih harus diolah manual.': 'Attendance used a fingerprint machine whose data still had to be processed by hand.',
    'Izin dan cuti memakai kertas.': 'Leave and time off were on paper.',
    'Akhir bulan dihabiskan untuk merekap satu per satu.': 'The end of the month went into recapping everything one by one.',
    'Absen datang dan pulang lewat HP.': 'Clock-in and clock-out from a phone.',
    'Izin, sakit, dan cuti diajukan lewat HP, lengkap dengan buktinya.': 'Leave, sick leave, and annual leave are requested from a phone, complete with proof.',
    'Rekap absensi jadi otomatis.': 'The attendance recap is automatic.',
    'Lihat hasilnya': 'See the results',
    'Sudah Dipakai Usaha dengan 27 Karyawan': 'Already Used by a Business with 27 Employees',
    'Omah Kebon Temanggung menjalankan kafe, guest house, dan venue acara dengan 27 karyawan. Sistem absensi dan izinnya saya buat mengikuti cara kerja mereka sehari-hari.':
      'Omah Kebon Temanggung runs a café, a guest house, and an event venue with 27 employees. I built their attendance and leave system around how they work day to day.',
    'Absen datang dan pulang': 'Clock-in and clock-out',
    'Pengajuan izin, sakit, cuti, dan lembur': 'Leave, sick leave, annual leave, and overtime requests',
    'Halaman admin dan rekap otomatis': 'Admin page and automatic recap',
    'Lihat Proyek Lain: Ndalem Pleret': 'See Another Project: Ndalem Pleret',
    'Mau tahu cocok atau tidak untuk usahamu?': "Want to know if it's a fit for your business?",
    'Mulai dengan ngobrol gratis. Kalau ternyata tidak cocok, saya akan bilang terus terang.':
      "Start with a free chat. If it turns out not to be a fit, I'll tell you straight.",
    'Hubungi Saya Sekarang': 'Contact Me Now',
    'Profil Saya': 'My Profile',

    /* ---------- portfolio ---------- */
    'Case study Ndalem Pleret Guest House & Residences: website responsif + sistem booking online dengan dashboard admin dan notifikasi WhatsApp. Bukti nyata solusi Ndalem AI Tech.':
      "Ndalem Pleret Guest House & Residences case study: a responsive website + online booking system with an admin dashboard and WhatsApp notifications. Real proof of Ndalem AI Tech's solution.",
    'Dari booking serba manual ke sistem booking digital serba otomatis.': 'From fully manual bookings to a fully automated digital booking system.',
    'Digital transformation untuk guesthouse — booking langsung, data tamu rapi, lepas dari ketergantungan OTA.':
      'Digital transformation for a guesthouse — direct bookings, tidy guest data, free from OTA dependence.',
    'Kunjungi ndalempleret.com': 'Visit ndalempleret.com',
    'Jenis Bisnis': 'Business Type',
    'Lokasi': 'Location',
    'Layanan': 'Service',
    '01 — Latar Belakang': '01 — Background',
    'Guesthouse milik saya sendiri': 'A guesthouse I own myself',
    'Ndalem Pleret adalah guesthouse yang dikelola langsung oleh founder Ndalem AI Tech. Karena dijalankan sendiri, setiap solusi berbasis pengalaman. Bukan asumsi.':
      'Ndalem Pleret is a guesthouse run directly by the founder of Ndalem AI Tech. Because I run it myself, every solution is based on experience. Not assumptions.',
    '02 — Masalah yang Dihadapi': '02 — The Problems',
    'Booking manual & ketergantungan OTA': 'Manual bookings & OTA dependence',
    'Booking manual — ribet, rentan salah catat, susah rekap.': 'Manual bookings — messy, prone to recording errors, hard to recap.',
    'Ketergantungan pada OTA — KOMISI BESAR.': 'Dependence on OTAs — BIG COMMISSIONS.',
    'Sulit dicari di Google.': 'Hard to find on Google.',
    '03 — Solusi yang Saya Bangun': '03 — The Solution I Built',
    'Dari calon tamu menjadi bukti transfer - OTOMATIS.': 'From prospective guest to proof of payment - AUTOMATICALLY.',
    'Website responsif': 'Responsive website',
    'Halaman utama, form booking, fasilitas, google maps, CTA WhatsApp, FAQ, dll.': 'Home page, booking form, facilities, Google Maps, WhatsApp CTA, FAQ, etc.',
    'Booking online + dashboard admin': 'Online booking + admin dashboard',
    'Tamu booking sendiri; pemilik konfirmasi SEKALI.': 'Guests book on their own; the owner confirms ONCE.',
    'Notifikasi WhatsApp': 'WhatsApp notifications',
    'Dashboard tersambung dengan WhatsApp — serba terkoneksi.': 'The dashboard is linked to WhatsApp — everything connected.',
    'Database tamu': 'Guest database',
    'Data tamu tersimpan rapi — dasar untuk follow-up & repeat booking.': 'Guest data is stored neatly — the basis for follow-ups & repeat bookings.',
    '04 — Tampilan Visual': '04 — Visuals',
    'Lihat sistemnya': 'See the system',
    'Homepage website Ndalem Pleret': 'Ndalem Pleret website homepage',
    'Tampilan homepage website Ndalem Pleret Guest House': 'Homepage of the Ndalem Pleret Guest House website',
    'Form Booking': 'Booking Form',
    'Halaman Kamar': 'Room Page',
    'Dashboard Admin': 'Admin Dashboard',
    '05 — Hasil Nyata': '05 — Real Results',
    'Dampak ke operasional': 'Impact on operations',
    'Proses booking jadi terstruktur — tidak ada lagi catatan tercecer di chat.': 'The booking process is now structured — no more notes scattered across chats.',
    'Punya kanal direct booking sendiri di luar OTA.': 'Its own direct booking channel outside the OTAs.',
    'Data tamu tersimpan sebagai aset untuk repeat marketing.': 'Guest data is kept as an asset for repeat marketing.',
    'Catatan:': 'Note:',
    'Metrik kuantitatif (jumlah booking, perubahan occupancy) akan ditambahkan setelah sistem berjalan beberapa bulan dan datanya terkumpul.':
      'Quantitative metrics (number of bookings, change in occupancy) will be added once the system has run for a few months and the data has been collected.',
    '06 — Kutipan': '06 — Testimonial',
    '“Sekarang tamu bisa booking sendiri dan datanya rapi. Saya bisa fokus melayani, bukan sibuk balas chat.”':
      '“Now guests can book on their own and the data is tidy. I can focus on serving them, not on answering chats.”',
    '— Pengelola Ndalem Pleret Guest House & Residences': '— Manager of Ndalem Pleret Guest House & Residences',
    'Mau hasil serupa untuk penginapanmu?': 'Want similar results for your guesthouse?',
    'Sistem yang sama bisa dibangun sesuai kebutuhan bisnismu.': "The same system can be built to fit your business's needs.",
    'Konsultasi via WhatsApp': 'Consult via WhatsApp',
    'Isi Form Inquiry': 'Fill In the Inquiry Form',

    /* ---------- kontak ---------- */
    'Hubungi Saya — Ngobrol dulu, monggo | Ndalem AI Tech': "Contact Me — Let's chat first, monggo | Ndalem AI Tech",
    'Chat langsung via WhatsApp atau isi form inquiry singkat. Saya biasanya merespons dalam 24 jam pada hari kerja. Konsultasi gratis, tanpa kewajiban.':
      'Chat directly on WhatsApp or fill in a short inquiry form. I usually reply within 24 hours on working days. Free consultation, no obligation.',
    'Hubungi Ndalem AI Tech — Ngobrol dulu, monggo': "Contact Ndalem AI Tech — Let's chat first, monggo",
    'Mulai dengan ngobrol gratis soal sistem absensi dan izin karyawan, atau website dan booking penginapan.':
      'Start with a free chat about an employee attendance and leave system, or a guesthouse website and booking.',
    'Hubungi Saya': 'Contact Me',
    'Monggo pinarak…': 'Monggo pinarak… come on in',
    'Founder Ndalem AI Tech & Owner Ndalem Pleret Guesthouse & Residence': 'Founder of Ndalem AI Tech & Owner of Ndalem Pleret Guesthouse & Residence',
    'Chat langsung via WhatsApp': 'Chat directly on WhatsApp',
    'Cara paling cepat dan familiar. Pesan template sudah disiapkan — tinggal kirim.': 'The fastest and most familiar way. A message template is ready — just hit send.',
    'Hubungi via WhatsApp': 'Contact via WhatsApp',
    'Waktu respon': 'Response time',
    '24/7 (bakul dilarang libur, kecuali mati)': "24/7 (a trader never takes a day off, unless he's dead)",
    'Saya Eksis Di': 'Find Me On',
    'Tertarik layanan apa?': 'Which service are you interested in?',
    'Mau kenal saya lebih jauh?': 'Want to know more about me?',
    'Lihat profil, pengalaman, dan project lain yang pernah saya kerjakan.': "See my profile, experience, and other projects I've worked on.",
    'Buka Portfolio Pribadi Saya': 'Open My Personal Portfolio',
    'Pilih layanan yang anda minati, lalu langsung ngobrol via WhatsApp — gratis, no pressure.':
      "Pick the service you're interested in, then chat right away on WhatsApp — free, no pressure.",
    'Layanan yang Diminati': 'Service of Interest',
    'Pilih layanan…': 'Choose a service…',
    'Sistem Absensi & Izin Karyawan': 'Employee Attendance & Leave System',
    'Belum yakin — mau diskusi dulu': "Not sure yet — I'd like to discuss first",

    /* ---------- 404 ---------- */
    'Halaman Tidak Ditemukan (404) — Ndalem AI Tech': 'Page Not Found (404) — Ndalem AI Tech',
    'Halaman yang anda cari tidak ditemukan. Kembali ke beranda atau hubungi saya.': "The page you're looking for wasn't found. Go back to the home page or contact me.",
    'Sepertinya kamar ini tidak ada': "Looks like this room doesn't exist",
    'Halaman yang anda cari tidak ditemukan atau sudah dipindahkan. Yuk, kembali ke beranda — atau langsung ngobrol dengan saya.':
      "The page you're looking for wasn't found or has been moved. Let's head back to the home page — or just chat with me.",
    'Kembali ke Beranda': 'Back to Home',
    'Atau lihat': 'Or see',
    'case study Ndalem Pleret': 'the Ndalem Pleret case study',

    /* ---------- pendopo: teks halaman ---------- */
    'Pendopo Ndalem — Lihat tim AI saya bekerja | Ndalem AI Tech': 'Pendopo Ndalem — Watch my AI team at work | Ndalem AI Tech',
    'Pendopo Ndalem menampilkan aktivitas nyata tim asisten AI Ndalem AI Tech: siapa mengerjakan apa di tiap shift. Data anonim, diperbarui tiap shift.':
      "Pendopo Ndalem shows the real activity of Ndalem AI Tech's AI assistant team: who is doing what in each shift. Anonymous data, updated every shift.",
    'Pendopo Ndalem — Lihat tim AI saya bekerja': 'Pendopo Ndalem — Watch my AI team at work',
    'Aktivitas nyata tim asisten AI Ndalem AI Tech, digambar sebagai pendopo joglo.': "The real activity of Ndalem AI Tech's AI assistant team, drawn as a Javanese joglo pendopo.",
    'Lihat tim AI saya bekerja': 'Watch my AI team at work',
    'Ndalem AI Tech dijalankan satu orang, dibantu tujuh asisten AI. Mereka mencari calon klien, menulis draf, dan memeriksa hasilnya. Pesan tetap saya sendiri yang mengirim. Pendopo ini menunjukkan siapa sedang mengerjakan apa.':
      'Ndalem AI Tech is run by one person, helped by seven AI assistants. They look for prospective clients, write drafts, and check the results. I still send every message myself. This pendopo shows who is doing what.',
    'Gambar pixel pendopo joglo dengan tujuh asisten AI. Rincian siapa mengerjakan apa ada di daftar di samping.':
      'Pixel drawing of a joglo pendopo with seven AI assistants. Details of who is doing what are in the list alongside.',
    'Pendopo joglo 3D dengan tujuh asisten AI. Rincian siapa mengerjakan apa ada di daftar di bawah.':
      '3D joglo pendopo with seven AI assistants. Details of who is doing what are in the list below.',
    'DEMO · data contoh': 'DEMO · sample data',
    'LANGSUNG': 'LIVE',
    'Layar penuh': 'Full screen',
    'Keluar layar penuh': 'Exit full screen',
    'Geser untuk memutar · cubit atau gulir untuk mendekat': 'Drag to rotate · pinch or scroll to zoom',
    'Putar ulang shift terakhir': 'Replay last shift',
    'Hentikan putar ulang': 'Stop replay',
    'Memuat data…': 'Loading data…',
    'Diperbarui tiap shift': 'Updated every shift',
    'Angka shift terakhir': "Last shift's numbers",
    'Siapa mengerjakan apa': 'Who is doing what',
    'Yang perlu kamu tahu': 'What you should know',
    'Tanda': 'The',
    'hanya muncul saat ada shift yang sedang berjalan: itu keadaan saat ini juga. Di luar itu, yang tampil adalah keadaan terakhir, dan shift terakhir bisa diputar ulang.':
      'badge only appears while a shift is running: that is the state right now. Otherwise, what you see is the last known state, and the last shift can be replayed.',
    'Yang langsung adalah siapa sedang mengerjakan apa. Gerakan tangan dan langkah kaki hanyalah animasi.':
      "What's live is who is doing what. Hand movements and footsteps are just animation.",
    'Tidak ada nama usaha, nomor, atau isi pesan di halaman ini. Yang tampil hanya jenis pekerjaan dan jumlahnya.':
      'There are no business names, numbers, or message contents on this page. Only the type of work and the counts are shown.',
    'Asisten AI tidak pernah mengirim pesan ke siapa pun. Mereka hanya menyiapkan; yang mengirim tetap manusia.':
      'The AI assistants never send messages to anyone. They only prepare them; a human still does the sending.',
    'Kalau tidak ada shift yang berjalan, pendopo memang sepi dan para asisten duduk di angkringan.':
      'When no shift is running, the pendopo is quiet and the assistants sit at the angkringan (a street-side tea stall).',

    /* ---------- pendopo: teks dari skrip ---------- */
    'Pengatur kerja & laporan': 'Work coordinator & reports',
    'Pencari calon klien': 'Prospect finder',
    'Penulis draf pesan': 'Message draft writer',
    'Pembuat draf konten': 'Content draft maker',
    'Pencatat': 'Record keeper',
    'Pemeriksa mutu': 'Quality checker',
    'Perawat website': 'Website caretaker',
    'Calon klien dicari': 'Prospects found',
    'Draf ditulis': 'Drafts written',
    'Lolos pemeriksaan': 'Passed checks',
    'Menunggu dikirim': 'Waiting to be sent',
    'Sudah dikirim': 'Sent',
    'Dibalas': 'Replies',
    'Draf konten': 'Content drafts',
    'Data belum tersedia.': 'Data not available yet.',
    'Pendopo sedang sepi: tidak ada shift yang berjalan. Para asisten istirahat di angkringan.':
      'The pendopo is quiet: no shift is running. The assistants are resting at the angkringan.',
    'Belum ada angka untuk shift terakhir.': 'No numbers for the last shift yet.',
    'mengantar hasil untuk diperiksa': 'handing over work for checking',
    'hasilnya sedang diperiksa': 'work is being checked',
    'istirahat di angkringan': 'resting at the angkringan',
    'terhambat': 'stuck',
    'selesai': 'finished'
  };

  /* Nama tugas: dipakai dalam beberapa susunan kalimat */
  var TUGAS = {
    'briefing': 'briefing',
    'merapikan catatan': 'tidying up the records',
    'mencari calon klien': 'looking for prospects',
    'menulis draf': 'writing drafts',
    'memeriksa draf': 'checking drafts',
    'menyiapkan konten': 'preparing content',
    'menghitung angka': 'crunching the numbers',
    'menulis laporan': 'writing the report',
    'merawat website': 'maintaining the website',
    'mencoba perbaikan': 'trying out an improvement',
    'rapat mingguan': 'weekly meeting',
    'ronda': 'night watch'
  };
  var TUGAS_SEDANG = { 'briefing': 'in the briefing', 'rapat mingguan': 'in the weekly meeting', 'ronda': 'on night watch' };
  var TUGAS_SELESAI = { 'briefing': 'the briefing', 'rapat mingguan': 'the weekly meeting', 'ronda': 'night watch' };
  var SHIFT = {
    'Shift Pagi': 'Morning Shift', 'Shift Siang': 'Midday Shift', 'Shift Malam': 'Evening Shift',
    'Shift Undagi': 'Undagi Shift', 'Rapat Mingguan': 'Weekly Meeting', 'Shift': 'The shift'
  };
  var NAMA = ['Ki Lurah', 'Mas Telik', 'Mbak Serat', 'Mas Wara', 'Mbak Niti', 'Pak Pamong', 'Mas Undagi', 'Juragan'];
  var BULAN = { Jan: 'Jan', Feb: 'Feb', Mar: 'Mar', Apr: 'Apr', Mei: 'May', Jun: 'Jun', Jul: 'Jul', Agu: 'Aug', Sep: 'Sep', Okt: 'Oct', Nov: 'Nov', Des: 'Dec' };

  /* Pesan WhatsApp siap-kirim */
  var PESAN_WA = {
    'Halo Ndalem AI Tech, saya ingin ngobrol soal sistem absensi dan izin karyawan untuk usaha saya.':
      "Hi Ndalem AI Tech, I'd like to talk about an employee attendance and leave system for my business.",
    'Halo Ndalem AI Tech, saya ingin diskusi dulu soal kebutuhan usaha saya. Bisa mulai dari mana?':
      "Hi Ndalem AI Tech, I'd like to discuss my business's needs first. Where should we start?",
    'Halo Ndalem AI Tech, saya lihat case study Ndalem Pleret dan tertarik konsultasi.':
      "Hi Ndalem AI Tech, I saw the Ndalem Pleret case study and I'm interested in a consultation.",
    'Halo Ndalem AI Tech, saya mau bertanya.': 'Hi Ndalem AI Tech, I have a question.',
    'Halo Ndalem AI Tech, saya tertarik dengan Sistem Absensi & Izin Karyawan. Boleh ngobrol?':
      "Hi Ndalem AI Tech, I'm interested in the Employee Attendance & Leave System. Could we chat?",
    'Halo Ndalem AI Tech, saya tertarik dengan Website & Booking Penginapan. Boleh ngobrol?':
      "Hi Ndalem AI Tech, I'm interested in the Guesthouse Website & Booking. Could we chat?",
    'Halo Ndalem AI Tech, saya tertarik dengan layanan Anda.': "Hi Ndalem AI Tech, I'm interested in your services.",
    'Halo Ndalem AI Tech, saya tertarik dengan layanan Anda. Boleh konsultasi?':
      "Hi Ndalem AI Tech, I'm interested in your services. Could I get a consultation?"
  };

  function rapikan(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function adaKunci(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function tugas(k) { return adaKunci(TUGAS, k) ? TUGAS[k] : null; }

  /* Kalimat yang disusun skrip dari beberapa potong */
  var POLA = [
    [/^(\d+) pesan menunggu dikirim$/, function (m) { return m[1] + (m[1] === '1' ? ' message' : ' messages') + ' waiting to be sent'; }],
    [/^terhambat: (.+)$/, function (m) { var t = tugas(m[1]); return t ? 'stuck: ' + t : null; }],
    [/^terhambat saat (.+)$/, function (m) { var t = tugas(m[1]); return t ? 'stuck while ' + t : null; }],
    [/^sedang (.+)$/, function (m) { var t = adaKunci(TUGAS_SEDANG, m[1]) ? TUGAS_SEDANG[m[1]] : tugas(m[1]); return t ? 'currently ' + t : null; }],
    [/^selesai (.+)$/, function (m) { var t = adaKunci(TUGAS_SELESAI, m[1]) ? TUGAS_SELESAI[m[1]] : tugas(m[1]); return t ? 'finished ' + t : null; }],
    [/^Putar ulang · (\d\d:\d\d) · ([^·]+?) · (.+?)( \(selesai\))?$/, function (m) {
      var t = tugas(m[3]); return t ? 'Replay · ' + m[1] + ' · ' + m[2] + ' · ' + t + (m[4] ? ' (done)' : '') : null;
    }],
    [/^(Langsung · )?(.+?) (sedang berjalan|sudah selesai|baru saja selesai)\.$/, function (m) {
      if (!adaKunci(SHIFT, m[2])) return null;
      var akhir = { 'sedang berjalan': ' is running.', 'sudah selesai': ' has finished.', 'baru saja selesai': ' just finished.' }[m[3]];
      return (m[1] ? 'Live · ' : '') + SHIFT[m[2]] + akhir;
    }],
    [/^(Tersambung langsung|Diperbarui tiap shift) · (?:kabar terakhir|terakhir) (\d{1,2})\.(\d\d) WIB, (\d{1,2}) (\S+) (\d{4})$/, function (m) {
      var awal = m[1] === 'Tersambung langsung' ? 'Live connection' : 'Updated every shift';
      return awal + ' · last update ' + m[2] + ':' + m[3] + ' WIB, ' + m[4] + ' ' + (BULAN[m[5]] || m[5]) + ' ' + m[6];
    }],
    [/^(Tersambung langsung|Diperbarui tiap shift) · belum ada data$/, function (m) {
      return (m[1] === 'Tersambung langsung' ? 'Live connection' : 'Updated every shift') + ' · no data yet';
    }],
    [/^([^·]+?) · (.+)$/, function (m) {
      if (NAMA.indexOf(m[1]) === -1) return null;
      var sisa = terjemah(m[2]) || tugas(m[2]);
      return sisa ? m[1] + ' · ' + sisa : null;
    }]
  ];

  function terjemah(s) {
    var k = rapikan(s);
    if (!k) return null;
    if (adaKunci(KAMUS, k)) return KAMUS[k];
    for (var i = 0; i < POLA.length; i++) {
      var m = k.match(POLA[i][0]);
      if (m) { var h = POLA[i][1](m); if (h) return h; }
    }
    return null;
  }

  function terjemahWa(href) {
    var i = href.indexOf('?text=');
    if (i === -1 || !/wa\.me\//.test(href)) return null;
    var teks;
    try { teks = decodeURIComponent(href.slice(i + 6).replace(/\+/g, ' ')); } catch (e) { return null; }
    var en = adaKunci(PESAN_WA, teks) ? PESAN_WA[teks] : null;
    return en ? href.slice(0, i) + '?text=' + encodeURIComponent(en) : null;
  }

  /* ---------- menerapkan ke halaman ---------- */
  var ATRIBUT = ['aria-label', 'title', 'alt', 'placeholder'];
  var bahasa = 'id';
  var sedangMenulis = false;

  function dilewati(el) {
    return !el || (el.closest && el.closest('script, style, noscript, [data-no-i18n]'));
  }

  function terapkanTeks(node) {
    if (dilewati(node.parentElement)) return;
    var nilai = node.nodeValue;
    if (node.__natEn !== undefined && nilai === node.__natEn) return;   // sudah kita terjemahkan
    if (node.__natEn !== undefined) { node.__natEn = undefined; }        // skrip mengganti isinya
    var en = terjemah(nilai);
    if (en === null) return;
    var depan = nilai.match(/^\s*/)[0], belakang = nilai.match(/\s*$/)[0];
    node.__natId = nilai;
    node.__natEn = depan + en + belakang;
    node.nodeValue = node.__natEn;
  }

  function terapkanAtribut(el, nama) {
    var nilai = el.getAttribute(nama);
    if (nilai === null) return;
    el.__natAttr = el.__natAttr || {};
    var simpan = el.__natAttr[nama];
    if (simpan && nilai === simpan.en) return;
    var en = nama === 'href' ? terjemahWa(nilai) : terjemah(nilai);
    if (en === null) { if (simpan) delete el.__natAttr[nama]; return; }
    el.__natAttr[nama] = { id: nilai, en: en };
    el.setAttribute(nama, en);
  }

  function terapkanElemen(el) {
    if (dilewati(el)) return;
    ATRIBUT.forEach(function (a) { if (el.hasAttribute(a)) terapkanAtribut(el, a); });
    if (el.tagName === 'A' && el.hasAttribute('href')) terapkanAtribut(el, 'href');
    if (el.tagName === 'META' && /^(description|og:title|og:description)$/.test(el.getAttribute('name') || el.getAttribute('property') || '')) {
      terapkanAtribut(el, 'content');
    }
  }

  function jelajah(akar, fn, fnEl) {
    if (akar.nodeType === 3) { fn(akar); return; }
    if (akar.nodeType !== 1 && akar.nodeType !== 9) return;
    if (akar.nodeType === 1) fnEl(akar);
    var jalan = document.createTreeWalker(akar, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    var n;
    while ((n = jalan.nextNode())) { if (n.nodeType === 3) fn(n); else fnEl(n); }
  }

  function keEnglish() {
    sedangMenulis = true;
    jelajah(document.documentElement, terapkanTeks, terapkanElemen);
    sedangMenulis = false;
  }

  function keIndonesia() {
    sedangMenulis = true;
    jelajah(document.documentElement, function (node) {
      if (node.__natEn !== undefined && node.nodeValue === node.__natEn) node.nodeValue = node.__natId;
      node.__natEn = undefined; node.__natId = undefined;
    }, function (el) {
      if (!el.__natAttr) return;
      Object.keys(el.__natAttr).forEach(function (a) {
        var s = el.__natAttr[a];
        if (el.getAttribute(a) === s.en) el.setAttribute(a, s.id);
      });
      el.__natAttr = undefined;
    });
    sedangMenulis = false;
  }

  var pengamat = new MutationObserver(function (daftar) {
    if (bahasa !== 'en' || sedangMenulis) return;
    sedangMenulis = true;
    daftar.forEach(function (m) {
      if (m.type === 'childList') {
        m.addedNodes.forEach(function (n) { jelajah(n, terapkanTeks, terapkanElemen); });
      } else if (m.type === 'characterData') {
        terapkanTeks(m.target);
      } else if (m.type === 'attributes') {
        if (!dilewati(m.target)) terapkanAtribut(m.target, m.attributeName);
      }
    });
    sedangMenulis = false;
  });

  /* ---------- tombol ---------- */
  var tombol = [];
  function gambarTombol() {
    tombol.forEach(function (b) {
      b.querySelector('[data-l="id"]').classList.toggle('aktif', bahasa === 'id');
      b.querySelector('[data-l="en"]').classList.toggle('aktif', bahasa === 'en');
      var label = bahasa === 'en' ? 'Ganti bahasa ke Bahasa Indonesia' : 'Switch language to English';
      b.setAttribute('aria-label', label);
      b.setAttribute('title', label);
    });
  }

  function pasangTombol() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (tema) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lang-toggle';
      b.setAttribute('data-lang-toggle', '');
      b.setAttribute('data-no-i18n', '');
      b.innerHTML = '<span data-l="id">ID</span><span class="lang-pemisah" aria-hidden="true">/</span><span data-l="en">EN</span>';
      b.addEventListener('click', function () { setBahasa(bahasa === 'en' ? 'id' : 'en'); });
      tema.parentNode.insertBefore(b, tema.nextSibling);
      tombol.push(b);
    });
  }

  function setBahasa(baru) {
    if (baru !== 'en') baru = 'id';
    if (baru === bahasa) return;
    bahasa = baru;
    try { localStorage.setItem('lang', bahasa); } catch (e) {}
    document.documentElement.setAttribute('lang', bahasa);
    if (bahasa === 'en') keEnglish(); else keIndonesia();
    gambarTombol();
  }

  function mulai() {
    pasangTombol();
    var simpanan = 'id';
    try { simpanan = localStorage.getItem('lang') === 'en' ? 'en' : 'id'; } catch (e) {}
    pengamat.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATRIBUT.concat(['href'])
    });
    setBahasa(simpanan);
    gambarTombol();
  }

  window.NATi18n = { terjemah: terjemah, setBahasa: setBahasa, bahasa: function () { return bahasa; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai);
  else mulai();
})();
