# Catatan CPNS Kemenhut 2026: PEH dan Penyuluh Kehutanan

Situs statis bertema biru laut untuk menghimpun informasi pengumuman **CPNS Kementerian Kehutanan TA 2026**
(No. PG.2/MENHUT-SETJEN/ROSDM/PEG.02/11/2026) dengan fokus pada **Pengendali Ekosistem Hutan (PEH)** dan
**Penyuluh Kehutanan** jenjang Ahli Pertama untuk lulusan S-1 Kehutanan, serta menyimpan tautan latihan soal dan tryout.

## Isi halaman
- Ringkasan pengumuman dan hitung mundur penutupan pendaftaran
- Formasi, uraian tugas, dan rentang penghasilan PEH dan Penyuluh
- Persyaratan umum dan khusus
- Tata cara pendaftaran SSCASN
- Tahapan seleksi (administrasi, SKD, SKB) dan bobot nilai
- Jadwal lengkap dengan penanda tahap yang sedang berlangsung
- Pusat tautan latihan soal dan tryout dengan pencarian dan filter kategori
- Daftar periksa berkas (progres tersimpan di browser)

## Struktur
```
.
├── index.html
├── assets/
│   ├── style.css
│   └── app.js
├── data/
│   └── links.js      <- tempat menambah tautan latihan dan tryout
├── .nojekyll
└── README.md
```

## Menambah tautan latihan
1. Buka `data/links.js`.
2. Tambahkan satu baris di dalam `window.LINKS`:
   ```js
   { title: "Tryout SKD CAT #1", url: "https://...", category: "Tryout", note: "Skor 412", date: "2026-12-15" },
   ```
   Atau pakai "Buat entri tautan baru" di halaman, lalu salin hasilnya.
3. Commit dan push. Halaman akan memperbarui dirinya sendiri.

Kategori yang tersedia: `Portal Resmi`, `TWK`, `TIU`, `TKP`, `SKB Kehutanan`, `Tryout`, `Materi & Regulasi`.

## Menayangkan lewat GitHub Pages
1. Buat repositori baru di GitHub, lalu unggah semua file di atas.
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Situs aktif di `https://<username>.github.io/<nama-repo>/` setelah beberapa menit.

## Catatan
Isi dirangkum dari PDF pengumuman resmi. Jadwal bersifat tentatif; selalu cocokkan dengan
https://sscasn.bkn.go.id dan http://casn.kehutanan.go.id.
