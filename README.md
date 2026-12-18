# WMS AI Tycoon: Simulasi Penyortiran, Upgrade & Rhythm OCR

Aplikasi simulasi gudang (Warehouse Management System) berbasis web. Pemain mengatur alur paket dari konveyor, memindai resi (OCR), menaruh paket di rak, lalu mengirimnya ke 4 rute di Jabodetabek. Pemain juga memutuskan kapan membeli upgrade AI, dan hasil akhirnya dinilai dengan perhitungan ROI.

Proyek ini dibuat untuk tugas besar (pengganti UAS) mata kuliah **Logika Pemrograman**, Program Studi Teknik Industri, UPN "Veteran" Jakarta.

## Anggota Tim

| No | Nama | NIM |
|----|------|-----|
| 1 | Hanif Dwibawa Mahendra | 2610312037 |
| 2 | Rizky Bagas Setiyawan | 2610312046 |
| 3 | Muhamad Arkha Erdien | 2610312056 |

Dosen pengampu: Dr. Yulizar Widiatama, M.Eng

## Fitur Utama

- **Konveyor & Rhythm OCR**: paket bergerak ke titik pindai. Tekan tombol tepat di zona hijau untuk mendapat status PERFECT atau GREAT.
- **3 Smart Dock dan rak 12 slot**: setiap paket di rak punya batas waktu (TTL).
- **4 rute pengiriman**: Jakarta, Depok, Bekasi, Tangerang. Setiap 10 paket searah, truk berangkat otomatis dan memberi bonus.
- **3 upgrade Warehouse AI**: Mesin (Kamera OCR), Metode (Smart Dock & Slotting), dan Diskon E-Commerce. Masing-masing punya durasi aktif dan cooldown.
- **10 level** dengan target paket, kecepatan, dan batas waktu yang makin sulit.
- **Panel KPI langsung** dan **modal hasil akhir** yang menampilkan skor SLA dan ROI.
- **Efek suara** dibuat langsung oleh browser (Web Audio API), jadi tidak perlu file audio.

## Penerapan Materi Kuliah

| Bagian | Penjelasan |
|--------|------------|
| OOP & inheritance | Kelas induk `Paket` dan 4 kelas turunan: `PaketReguler`, `PaketSLA`, `PaketFragile`, `PaketJumbo`. Setiap turunan meng-override `hitungSkor()`, `hitungPendapatan()`, dan `hitungPenalti()`. |
| ROI | `ROI (%) = (totalRevenue - totalInvest) / totalInvest x 100` |
| Simple Moving Average | `SMA = jumlah arrivalHistory / 5`, diperbarui setiap 1 detik |
| Parameter level | `targetParcels = 8 + (lv-1) x 4`, `spawnInterval = max(0,45; 1,85 - (lv-1) x 0,145)`, `timeLimit = 25 + (lv-1) x 4` |
| Thresholding OCR | Progress paket 0,44 sampai 0,56 = PERFECT, 0,36 sampai 0,64 = GREAT, di luar itu = gagal |

## Cara Menjalankan

Aplikasi ini tidak perlu instalasi apa pun. Anda hanya butuh browser modern (Chrome, Edge, atau Firefox).

**Cara 1: langsung buka file**

1. Unduh atau salin folder proyek ini ke komputer Anda.
2. Cari file `Code_WMS_simulation.html`.
3. Klik dua kali file tersebut. Game langsung terbuka di browser.

**Cara 2: lewat server lokal (opsional)**

1. Buka terminal di folder proyek.
2. Jalankan salah satu perintah ini:

   ```bash
   # jika Python terpasang
   python -m http.server 8000

   # atau, jika Node.js terpasang
   npx serve .
   ```

3. Buka `http://localhost:8000/Code_WMS_simulation.html` di browser.

> **Catatan:** kode JavaScript sudah ada di dalam file HTML. File `JS__WMS_Simulation.js` adalah salinan kode yang sama (dengan komentar lengkap), dipakai sebagai bahan dokumentasi. Anda tidak perlu menjalankannya terpisah.

## Cara Bermain

| Tombol | Fungsi |
|--------|--------|
| `Spasi` atau klik paket | Pindai OCR (tekan saat paket ada di zona hijau) |
| `F` | Kirim paket ke Jakarta |
| `G` | Kirim paket ke Depok |
| `H` | Kirim paket ke Bekasi |
| `J` | Kirim paket ke Tangerang |
| `1` / `2` / `3` | Beli upgrade AI (Mesin / Metode / Diskon E-Commerce) |
| `P` | Jeda atau lanjutkan |

Langkah bermain:

1. Tunggu paket bergerak ke tengah konveyor, lalu tekan `Spasi` tepat di zona hijau.
2. Paket yang sudah dipindai masuk ke rak. Pilih paket di rak, lalu tekan `F`, `G`, `H`, atau `J` sesuai rute tujuannya.
3. Selesaikan target paket sebelum waktu habis, dan jaga kepuasan pelanggan agar tidak sampai 0%.
4. Beli upgrade AI jika modal cukup, lalu lihat apakah investasinya menguntungkan di layar hasil akhir.

Permainan berakhir jika kamu menamatkan 10 level, waktu habis, atau kepuasan mencapai 0%.

## Struktur Folder

```
.
├── Code_WMS_simulation.html     # aplikasi utama (HTML + CSS + JS)
├── JS__WMS_Simulation.js        # salinan kode JavaScript berkomentar
├── Template_Laporan_Tugas_Akhir.docx   # laporan proyek
└── README.md
```

## Teknologi

HTML5, CSS3, JavaScript (ES6+), HTML5 Canvas 2D, dan Web Audio API.

## Tautan

- Repositori GitHub: _(isi dengan link repositori Anda)_
- Video presentasi: _(isi dengan link video Anda)_

## Tangkapan Layar

_(Tambahkan gambar tampilan aplikasi di sini, misalnya `![Tampilan utama](docs/tampilan-utama.png)`)_
