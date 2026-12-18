# Simulasi Warehouse System (WMS AI Tycoon)

Aplikasi web simulasi sistem gudang (*Warehouse Management System*) berbasis Node.js yang dibuat untuk memenuhi Tugas Akhir mata kuliah **Logika Pemrograman**, Program Studi Teknik Industri, Universitas Pembangunan Nasional "Veteran" Jakarta (UPNVJ).

---

## Anggota Kelompok
- **Rizky Bagas Setyawan** (2610312046)
- **Hanif Dwibawa Mahendra** (2610312047)
- **Muhamad Arkha Erdien** (2610312056)

---

## Fitur Utama
- **OOP (Object-Oriented Programming):** Menerapkan *inheritance* dan *polymorphism* pada kelas paket (`Parcel` sebagai induk, serta `SLAParcel`, `FragileParcel`, dan `JumboParcel`).
- **Pemrosesan Asinkron:** Menggunakan `Promise` dan `Async/Await` dalam alur simulasi.
- **Database Relasional (SQLite & Sequelize ORM):** Menyimpan riwayat simulasi dan data kategori paket dengan relasi *One-to-Many*.
- **Analisis Matematis:** Perhitungan metrik performa gudang di dalam modul utilitas (`utils/Analisis.js`).
- **Antarmuka Interaktif:** Dibangun menggunakan EJS template engine dan `express-ejs-layouts`.

---

## Struktur Folder
```text
Simulasi Warehouse System/
├── config/
│   └── database.js        # Konfigurasi koneksi SQLite & Sequelize
├── data/
│   ├── riwayat_backup.json
│   └── warehouse.sqlite   # Database lokal
├── models/
│   ├── CatPaket.js        # Model kategori paket
│   ├── Index.js           # Relasi antar model
│   └── Simulatsi.js       # Model data simulasi
├── oop/
│   ├── JenisPaket.js      # Subclass (SLAParcel, FragileParcel, JumboParcel)
│   └── Paket.js           # Parent class (Parcel)
├── utils/
│   └── Analisis.js        # Fungsi analisis & perhitungan
├── views/
│   ├── Home.ejs
│   ├── Layout.ejs
│   ├── Result.ejs
│   └── Simulasi.ejs
├── .gitignore
├── app.js                 # File utama server Express
├── package.json
└── package-lock.json
```

---

## Prasyarat
- [Node.js](https://nodejs.org/) (disarankan versi LTS)
- npm (terinstal otomatis bersama Node.js)

---

## Cara Menjalankan Proyek

1. **Masuk ke direktori proyek**
   ```bash
   cd "Simulasi Warehouse System"
   ```

2. **Instal dependensi**
   ```bash
   npm install
   ```

3. **Jalankan aplikasi**
   ```bash
   node app.js
   ```

4. **Akses di browser**
   Buka `http://localhost:3000` (sesuaikan dengan port yang diatur di `app.js`).

---

## Teknologi yang Digunakan
- **Backend:** Node.js, Express.js
- **View Engine:** EJS, `express-ejs-layouts`
- **Database & ORM:** SQLite, Sequelize
