// Dompet Keluarga — the household's own figures, kept in this file so the site
// needs no network at all. One family of four in Jakarta: Ayah (gaji Rp 9.000.000),
// Ibu (gaji Rp 3.500.000), two children. Amounts are Indonesian rupiah.
// Months run Jun–Nov 2026; November 2026 is the month the site opens on.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  members: 'Ayah, Ibu, Putri (12 th), Budi (8 th)',
  city: 'Jakarta Selatan',
  currency: 'IDR',
};

export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja harian', color: '#2f7d4f', planned: 3200000 },
  { id: 'transport', label: 'Transport', color: '#2563eb', planned: 1200000 },
  { id: 'listrik', label: 'Listrik & air', color: '#d97706', planned: 850000 },
  { id: 'pendidikan', label: 'Pendidikan', color: '#7c3aed', planned: 1800000 },
  { id: 'kesehatan', label: 'Kesehatan', color: '#db2777', planned: 600000 },
  { id: 'hiburan', label: 'Hiburan', color: '#0891b2', planned: 700000 },
  { id: 'makan', label: 'Makan di luar', color: '#ea580c', planned: 900000 },
  { id: 'tabungan', label: 'Tabungan', color: '#0f766e', planned: 2500000 },
];

// Income lines per month. November is the working month; earlier months feed the
// trend chart and the month picker.
export const INCOME = {
  '2026-06': [
    { date: '2026-06-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 9000000 },
    { date: '2026-06-01', desc: 'Gaji Ibu — SDN 04', amount: 3500000 },
  ],
  '2026-07': [
    { date: '2026-07-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 9000000 },
    { date: '2026-07-01', desc: 'Gaji Ibu — SDN 04', amount: 3500000 },
  ],
  '2026-08': [
    { date: '2026-08-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 9000000 },
    { date: '2026-08-01', desc: 'Gaji Ibu — SDN 04', amount: 3500000 },
  ],
  '2026-09': [
    { date: '2026-09-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 9000000 },
    { date: '2026-09-01', desc: 'Gaji Ibu — SDN 04', amount: 3500000 },
    { date: '2026-09-14', desc: 'Freelance desain — logo warung kopi', amount: 750000 },
  ],
  '2026-10': [
    { date: '2026-10-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 9000000 },
    { date: '2026-10-01', desc: 'Gaji Ibu — SDN 04', amount: 3500000 },
  ],
  '2026-11': [
    { date: '2026-11-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 9000000 },
    { date: '2026-11-01', desc: 'Gaji Ibu — SDN 04', amount: 3500000 },
  ],
};

// Every expense: [date, description, category, amount]. Realistic day-to-day
// spending for the family; the totals below are computed from these rows.
export const EXPENSES = [
  // ---- Juni 2026 ----
  ['2026-06-02', 'Belanja mingguan — Pasar Minggu', 'belanja', 486000],
  ['2026-06-03', 'Bensin motor (Pertalite)', 'transport', 52000],
  ['2026-06-05', 'Token listrik 200k', 'listrik', 200000],
  ['2026-06-07', 'SPP Putri — Juni', 'pendidikan', 850000],
  ['2026-06-09', 'Belanja mingguan — supermarket', 'belanja', 512000],
  ['2026-06-11', 'Servis motor + oli', 'transport', 185000],
  ['2026-06-14', 'Les matematika Putri', 'pendidikan', 300000],
  ['2026-06-16', 'Belanja mingguan — Pasar Minggu', 'belanja', 498000],
  ['2026-06-18', 'Obat flu Budi + vitamin', 'kesehatan', 142000],
  ['2026-06-20', 'Tagihan air PDAM', 'listrik', 168000],
  ['2026-06-21', 'Makan malam keluarga — warteg langganan', 'makan', 96000],
  ['2026-06-23', 'Belanja mingguan — supermarket', 'belanja', 527000],
  ['2026-06-25', 'Bioskop — film animasi', 'hiburan', 180000],
  ['2026-06-27', 'Isi ulang galon + gas LPG', 'belanja', 118000],
  ['2026-06-29', 'Parkir & tol — mudik singkat', 'transport', 145000],
  ['2026-06-30', 'Setoran tabungan bulanan', 'tabungan', 2500000],
  // ---- Juli 2026 ----
  ['2026-07-02', 'Belanja mingguan — Pasar Minggu', 'belanja', 501000],
  ['2026-07-04', 'Bensin motor (Pertalite)', 'transport', 55000],
  ['2026-07-06', 'Token listrik 200k', 'listrik', 200000],
  ['2026-07-07', 'SPP Putri — Juli', 'pendidikan', 850000],
  ['2026-07-08', 'Buku & alat tulis Budi', 'pendidikan', 286000],
  ['2026-07-10', 'Belanja mingguan — supermarket', 'belanja', 534000],
  ['2026-07-13', 'Periksa gigi Ibu', 'kesehatan', 220000],
  ['2026-07-15', 'Belanja mingguan — Pasar Minggu', 'belanja', 472000],
  ['2026-07-17', 'Langganan streaming keluarga', 'hiburan', 149000],
  ['2026-07-19', 'Tagihan air PDAM', 'listrik', 172000],
  ['2026-07-22', 'Belanja mingguan — supermarket', 'belanja', 519000],
  ['2026-07-24', 'Makan siang — ayam geprek', 'makan', 78000],
  ['2026-07-26', 'Bensin mobil — antar jemput', 'transport', 210000],
  ['2026-07-29', 'Isi ulang galon + gas LPG', 'belanja', 121000],
  ['2026-07-31', 'Setoran tabungan bulanan', 'tabungan', 2500000],
  // ---- Agustus 2026 ----
  ['2026-08-01', 'Belanja mingguan — Pasar Minggu', 'belanja', 493000],
  ['2026-08-03', 'Bensin motor (Pertalite)', 'transport', 50000],
  ['2026-08-05', 'Token listrik 200k', 'listrik', 200000],
  ['2026-08-06', 'SPP Putri — Agustus', 'pendidikan', 850000],
  ['2026-08-08', 'Seragam baru Budi', 'pendidikan', 340000],
  ['2026-08-10', 'Belanja mingguan — supermarket', 'belanja', 508000],
  ['2026-08-12', 'Les renang Budi', 'hiburan', 250000],
  ['2026-08-15', 'Belanja mingguan — Pasar Minggu', 'belanja', 521000],
  ['2026-08-17', 'Lomba 17-an — iuran RT', 'hiburan', 100000],
  ['2026-08-19', 'Tagihan air PDAM', 'listrik', 165000],
  ['2026-08-21', 'Makan malam — soto langganan', 'makan', 112000],
  ['2026-08-23', 'Belanja mingguan — supermarket', 'belanja', 496000],
  ['2026-08-25', 'Bensin motor + parkir', 'transport', 88000],
  ['2026-08-27', 'Obat batuk Ayah', 'kesehatan', 96000],
  ['2026-08-28', 'Isi ulang galon + gas LPG', 'belanja', 119000],
  ['2026-08-31', 'Setoran tabungan bulanan', 'tabungan', 2500000],
  // ---- September 2026 ----
  ['2026-09-02', 'Belanja mingguan — Pasar Minggu', 'belanja', 505000],
  ['2026-09-04', 'Bensin motor (Pertalite)', 'transport', 54000],
  ['2026-09-05', 'Token listrik 200k', 'listrik', 200000],
  ['2026-09-07', 'SPP Putri — September', 'pendidikan', 850000],
  ['2026-09-09', 'Les matematika Putri', 'pendidikan', 300000],
  ['2026-09-11', 'Belanja mingguan — supermarket', 'belanja', 531000],
  ['2026-09-13', 'Vaksin flu keluarga', 'kesehatan', 310000],
  ['2026-09-15', 'Belanja mingguan — Pasar Minggu', 'belanja', 489000],
  ['2026-09-18', 'Tagihan air PDAM', 'listrik', 171000],
  ['2026-09-20', 'Makan malam keluarga — bakso', 'makan', 104000],
  ['2026-09-22', 'Belanja mingguan — supermarket', 'belanja', 517000],
  ['2026-09-24', 'Langganan streaming keluarga', 'hiburan', 149000],
  ['2026-09-26', 'Bensin mobil — antar jemput', 'transport', 198000],
  ['2026-09-28', 'Isi ulang galon + gas LPG', 'belanja', 122000],
  ['2026-09-30', 'Setoran tabungan bulanan', 'tabungan', 2500000],
  // ---- Oktober 2026 ----
  ['2026-10-02', 'Belanja mingguan — Pasar Minggu', 'belanja', 512000],
  ['2026-10-03', 'Bensin motor (Pertalite)', 'transport', 56000],
  ['2026-10-05', 'Token listrik 200k', 'listrik', 200000],
  ['2026-10-06', 'SPP Putri — Oktober', 'pendidikan', 850000],
  ['2026-10-08', 'Buku pelajaran Putri', 'pendidikan', 264000],
  ['2026-10-10', 'Belanja mingguan — supermarket', 'belanja', 540000],
  ['2026-10-12', 'Periksa mata Budi', 'kesehatan', 185000],
  ['2026-10-14', 'Belanja mingguan — Pasar Minggu', 'belanja', 503000],
  ['2026-10-16', 'Bioskop — film keluarga', 'hiburan', 195000],
  ['2026-10-18', 'Tagihan air PDAM', 'listrik', 169000],
  ['2026-10-20', 'Makan siang — nasi padang', 'makan', 92000],
  ['2026-10-22', 'Belanja mingguan — supermarket', 'belanja', 526000],
  ['2026-10-24', 'Servis motor + ganti ban', 'transport', 320000],
  ['2026-10-26', 'Isi ulang galon + gas LPG', 'belanja', 120000],
  ['2026-10-28', 'Mainan edukasi Budi', 'hiburan', 145000],
  ['2026-10-31', 'Setoran tabungan bulanan', 'tabungan', 2500000],
  // ---- November 2026 (bulan berjalan) ----
  ['2026-11-02', 'Belanja mingguan — Pasar Minggu', 'belanja', 518000],
  ['2026-11-03', 'Bensin motor (Pertalite)', 'transport', 58000],
  ['2026-11-04', 'Token listrik 200k', 'listrik', 200000],
  ['2026-11-05', 'SPP Putri — November', 'pendidikan', 850000],
  ['2026-11-06', 'Les matematika Putri', 'pendidikan', 300000],
  ['2026-11-07', 'Belanja mingguan — supermarket', 'belanja', 546000],
  ['2026-11-09', 'Obat maag Ayah + vitamin', 'kesehatan', 128000],
  ['2026-11-10', 'Belanja mingguan — Pasar Minggu', 'belanja', 502000],
  ['2026-11-11', 'Langganan streaming keluarga', 'hiburan', 149000],
  ['2026-11-12', 'Tagihan air PDAM', 'listrik', 174000],
  ['2026-11-13', 'Makan malam — sate ayam', 'makan', 118000],
  ['2026-11-14', 'Belanja mingguan — supermarket', 'belanja', 529000],
  ['2026-11-16', 'Bensin mobil — antar jemput', 'transport', 205000],
  ['2026-11-17', 'Buku cerita Budi', 'pendidikan', 86000],
  ['2026-11-18', 'Belanja mingguan — Pasar Minggu', 'belanja', 511000],
  ['2026-11-19', 'Isi ulang galon + gas LPG', 'belanja', 124000],
  ['2026-11-20', 'Makan siang — mie ayam', 'makan', 64000],
  ['2026-11-21', 'Belanja mingguan — supermarket', 'belanja', 533000],
  ['2026-11-23', 'Bensin motor (Pertalite)', 'transport', 55000],
  ['2026-11-24', 'Periksa gigi Budi', 'kesehatan', 175000],
  ['2026-11-25', 'Belanja mingguan — Pasar Minggu', 'belanja', 497000],
  ['2026-11-26', 'Bioskop — film animasi baru', 'hiburan', 210000],
  ['2026-11-27', 'Makan malam — pecel lele', 'makan', 87000],
  ['2026-11-28', 'Setoran tabungan bulanan', 'tabungan', 2500000],
];

export const MONTHS = [
  { id: '2026-06', label: 'Juni 2026' },
  { id: '2026-07', label: 'Juli 2026' },
  { id: '2026-08', label: 'Agustus 2026' },
  { id: '2026-09', label: 'September 2026' },
  { id: '2026-10', label: 'Oktober 2026' },
  { id: '2026-11', label: 'November 2026' },
];

// Savings goals: what the family is saving towards, in rupiah.
export const GOALS = [
  { id: 'darurat', name: 'Dana darurat', note: '6× pengeluaran bulanan, di rekening terpisah', target: 30000000, saved: 18750000 },
  { id: 'liburan', name: 'Liburan keluarga — Yogyakarta', note: 'Kereta + hotel 3 malam, berangkat Juni 2027', target: 8000000, saved: 5200000 },
  { id: 'dapur', name: 'Renovasi dapur', note: 'Ganti kompor, meja, dan rak piring', target: 15000000, saved: 6400000 },
  { id: 'sekolah', name: 'Dana pendidikan anak', note: 'Biaya masuk SMP Putri tahun depan', target: 12000000, saved: 9800000 },
];

// The 50/30/20 rule, applied to this household's November income.
export const PLANNER = {
  income: 12500000,
  needs: { pct: 50, label: 'Kebutuhan', items: 'Belanja, transport, listrik & air, pendidikan, kesehatan' },
  wants: { pct: 30, label: 'Keinginan', items: 'Hiburan, makan di luar, langganan, jalan-jalan' },
  savings: { pct: 20, label: 'Tabungan & dana darurat', items: 'Tabungan rutin, dana darurat, dana pendidikan' },
};

export const TIPS = [
  { title: 'Belanja mingguan, bukan harian', body: 'Satu kali belanja besar tiap minggu di pasar menghemat Rp 150–250 ribu per bulan dibanding belanja harian di minimarket — ongkos dan jajanan impulsif ikut turun.' },
  { title: 'Pisahkan rekening tabungan', body: 'Setoran Rp 2,5 juta langsung pindah ke rekening lain tiap tanggal 1, sebelum sempat terpakai. Yang tidak terlihat, tidak tergoda untuk dipakai.' },
  { title: 'Catat sebelum lupa', body: 'Pengeluaran kecil — parkir Rp 5 ribu, jajan Rp 10 ribu — kalau tidak dicatat bisa mencapai Rp 400 ribu sebulan tanpa terasa.' },
  { title: 'Bandingkan tagihan listrik', body: 'Token Rp 200 ribu + air Rp 170 ribu adalah angka normal keluarga ini. Kalau token naik mendadak, cek dulu AC dan pemanas air sebelum menyalahkan tarif.' },
  { title: 'Aturan 24 jam untuk hiburan', body: 'Keinginan beli di atas Rp 200 ribu ditunda sehari. Kalau besok masih terasa perlu, baru dibeli — sebagian besar ternyata tidak jadi dibeli.' },
  { title: 'SPP dan les dibayar di awal bulan', body: 'Pendidikan Rp 1,8 juta dibayar tanggal 5–7, saat gaji baru masuk. Menunda sampai akhir bulan sering membuat dananya terpakai hal lain.' },
];
