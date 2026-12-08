# Analisa Pemakaian Air Signifikan — PT Hwa Seung Indonesia (HWI)

Website rekap dan analisa pemakaian air bersih HWI berdasarkan formulir **FM.IMS.HWI.024-01 Formulir Pencatatan Data Air**.
Dibuat untuk **GitHub Pages** (tampilan) + **Firebase Firestore** (database) + **Firebase Authentication** (login editor).

## Menu
| Menu | Isi |
|---|---|
| Ringkasan | KPI bulanan (groundwater extraction, PAH, actual building usage, selisih), tren, pengambilan per sumur, **pemakaian signifikan** (porsi >10% dari total dan naik >5% dari bulan sebelumnya), pemakaian per gedung & area |
| Analisa Intensitas | m³/jam kerja, L/karyawan/hari, L/unit produksi, L/USD per gedung |
| Water Balance | Clean Water Balance Chart bulanan / rata-rata harian, unduh SVG |
| Data per Meter | Semua bulan per meter (total / rata-rata harian), unduh CSV |
| Input Bulanan | Input total per meter + data operasional per gedung (hanya editor yang login) |

Aturan hitung: Cooling Tower 1, Chiller/Dipping dan QIP sudah termasuk di Building F (tidak dihitung di pemakaian aktual); Hydrant hanya meter Hydrant 3; Kantin Depan = Kantin 1, Kantin Belakang = Kantin 2; rata-rata harian = total bulan ÷ jumlah hari kalender.

## Isi repo
```
index.html          halaman utama
firebase-config.js  konfigurasi Firebase (WAJIB diisi)
firestore.rules     aturan keamanan Firestore (salin ke Firebase Console)
data/seed.json      data awal Sep 2025 – Okt 2026 (diimpor sekali lewat tombol di menu Input Bulanan)
.nojekyll           agar GitHub Pages menyajikan file apa adanya
```

## Cara pasang (±15 menit)

### 1. Firebase
Bisa memakai project yang sudah ada (mis. **HWI-Groundwater Monitoring**) — data website ini disimpan di koleksi terpisah `wu_months` dan `wu_ops`.
1. Firebase Console → **Project settings → General → Your apps → Add app → Web** (atau pakai Web app yang sudah ada). Salin nilai `firebaseConfig`.
2. Buka `firebase-config.js`, ganti semua nilai `ISI_...` dengan nilai tadi.
3. **Authentication → Sign-in method → Email/Password**: aktifkan (jika belum).
4. **Authentication → Users → Add user**: buat akun editor (atau pakai akun editor yang sudah ada).
5. **Firestore Database → Rules**: tambahkan blok `wu_months` dan `wu_ops` dari file `firestore.rules`, lalu **Publish**. Jika project dipakai website lain, gabungkan — jangan hapus aturan lama.
6. **Authentication → Settings → Authorized domains**: pastikan `NAMA-AKUN.github.io` ada di daftar.

### 2. GitHub
1. Buat repository baru, mis. `HWI---Analisa-Pemakaian-Air-Signifikan`.
2. **Add file → Upload files**: unggah semua isi folder ini (termasuk folder `data` dan file `.nojekyll`). Commit.
3. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)` → Save.
4. Tunggu 1–2 menit, website tampil di `https://NAMA-AKUN.github.io/NAMA-REPO/`.

### 3. Impor data awal
1. Buka website → masuk di sidebar kiri dengan email & password editor.
2. Menu **Input Bulanan** → tombol **Impor data awal** (muncul hanya saat database masih kosong).
3. Data Sep 2025 – Okt 2026 akan tersimpan; bulan berikutnya diinput lewat form.

## Catatan
- Siapa pun yang punya link bisa **melihat** data. Untuk membatasi lihat hanya ke pengguna login, ubah `allow read: if true;` menjadi `allow read: if request.auth != null;` (pengguna perlu login untuk melihat apa pun).
- Data operasional (hari kerja, jam kerja, karyawan, produksi, nilai produksi USD) diisi per bulan di menu Input Bulanan → *Data operasional per gedung*.
- Kriteria signifikan ada di `index.html` (cari `const SIG=10` dan `const RISE=5`).
