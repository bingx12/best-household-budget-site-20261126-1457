# Dompet Keluarga — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/bingx12/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/bingx12/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Anggaran rumah tangga Keluarga Santoso (Jakarta Selatan) — ringkasan bulanan, transaksi, anggaran per kategori, grafik, target tabungan, dan perencana 50/30/20 — dalam satu situs statis yang berjalan offline di desktop dan di HP, tanpa satu pun permintaan jaringan.

## What it is

Enam bagian, masing-masing lewat tautan di navigasi atas:

- **Ringkasan** — kartu KPI pemasukan Rp 12,5 jt, pengeluaran, sisa, dan tingkat tabungan bulan berjalan, pemilih bulan Juni–November 2026 yang mengubah semua angka, grafik pemasukan vs pengeluaran enam bulan, tiga kategori terbesar, dan lima transaksi terakhir.
- **Transaksi** — daftar lengkap dengan saldo berjalan, filter kategori / jenis / pencarian teks, dan formulir tambah, ubah (dialog), dan hapus yang semuanya benar-benar bekerja dan langsung memperbarui saldo, ringkasan, dan grafik.
- **Anggaran** — rencana vs realisasi per kategori (Belanja harian, Transport, Listrik & air, Pendidikan, Kesehatan, Hiburan, Makan di luar, Tabungan) dengan bar dan persentase, plus peringatan saat kategori melebihi anggaran.
- **Grafik** — grafik batang pemasukan vs pengeluaran dan grafik garis tingkat tabungan (toggle), plus donut pembagian pengeluaran — semuanya SVG yang digambar tangan dari data, tanpa library.
- **Target Tabungan** — empat tujuan (dana darurat Rp 30 jt, liburan Yogyakarta, renovasi dapur, dana pendidikan anak) dengan progress bar dan formulir setoran yang menambah progres.
- **Perencana** — aturan 50/30/20 untuk pemasukan Rp 12,5 jt dengan tiga slider yang langsung menghitung rupiahnya, plus enam tips hemat keluarga.

Semua angka realistis dalam rupiah dan saling konsisten: transaksi di `app/data.js` dijumlahkan menjadi KPI, grafik, dan anggaran — tidak ada angka pajangan. Tidak ada placeholder, tidak ada bagian kosong.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Hand in (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/dossier.json via vendor/makefun-frontend.ts
```

## Files

- `main.ts` — program hand-in: menyalin `app/` dan `screenshots/` ke output dan menulis `dossier.json`.
- `vendor/makefun-frontend.ts` — salinan kit, tidak diubah.
- `app/` — situs statis: `index.html`, `style.css`, `data.js` (semua angka keluarga), `main.js` (state + routing + semua kontrol), `views.js` (halaman), `charts.js` (SVG digambar tangan).
- `screenshots/` — 4 render asli situs ini: ringkasan, transaksi, grafik (desktop), dan target tabungan di HP.
- `shots.json` — tampilan dan viewport tiap screenshot.

## License

MIT — see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?ref=k6eq9xtw&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
