# Sistem Pengumpulan & Semakan Berita TVET (TVET News Scraper & Review System)

Sistem semi-automatik untuk mengumpul berita TVET daripada sumber awam Malaysia, menapis duplikasi, menyaring tarikh (hanya 2025 ke atas), dan membolehkan semakan manual sebelum diterbitkan ke laman web awam TVET Explorer.

---

## 1. Struktur Folder

```text
TVET-website/
│
├── tvet-explorer/                # Aplikasi Web React (Frontend Awam)
│   └── src/
│       ├── data/
│       │   ├── newsData.js       # Koleksi berita yang telah diterbitkan (disinkron)
│       │   └── publishedNews.json
│       └── pages/
│           ├── BeritaPage.jsx    # Halaman Berita TVET awam
│           └── HomePage.jsx      # Halaman Utama (memaparkan berita terkini)
│
└── news-scraper/                 # Sistem Pengikis & Semakan Tempatan (Python)
    ├── scraper.py                # Skrip utama pengikis
    ├── sources.py                # Konfigurasi sumber RSS & suapan awam
    ├── processor.py              # Pembersih teks, penganalisis kategori & imej
    ├── duplicate_checker.py      # Pemeriksa duplikasi URL/tajuk & penapis tarikh >= 2025
    ├── requirements.txt          # Keperluan pakej Python (requests, beautifulsoup4, lxml)
    ├── test_workflow.py          # Skrip ujian integrasi automatik
    │
    ├── data/
    │   ├── pendingNews.json      # Berita menunggu semakan manual
    │   ├── publishedNews.json    # Berita yang telah diluluskan & diterbitkan
    │   └── rejectedNews.json     # Rekod arkib berita yang ditolak
    │
    └── review/
        ├── review.py             # Server panel semakan setempat (http://localhost:5000)
        └── templates/
            └── index.html        # Antara muka web panel semakan
```

---

## 2. Cara Menjalankan Sistem

### A. Menjalankan Pengikis Berita (Manual Scraper)

Buka terminal di folder `news-scraper`:

```bash
cd c:\Users\HP\TVET-website\news-scraper
python scraper.py
```

Pilihan arahan:
- `python scraper.py` : Mengumpul berita daripada sumber RSS awam terkini.
- `python scraper.py --sample` : Menjalankan pengikis dengan sokongan artikel sampel realistik (berguna untuk ujian).
- `python scraper.py --stats` : Melihat ringkasan bilangan artikel (Pending, Published, Rejected).

**Peringatan Penting:**
- Artikel yang baru dikikis **TIDAK AKAN** diterbitkan terus ke laman web awam.
- Semua artikel baharu disimpan ke dalam `data/pendingNews.json` untuk disemak terlebih dahulu.
- Artikel sebelum tahun 2025 disaring dan tidak dimasukkan.
- Artikel yang sudah pernah wujud (URL atau tajuk serupa >= 85%) akan diabaikan secara automatik.

---

### B. Menjalankan Panel Semakan Berita (Review Dashboard)

Jalankan server panel kawalan setempat:

```bash
cd c:\Users\HP\TVET-website\news-scraper
python review/review.py
```

Buka pelayar anda di:
👉 **`http://localhost:5000`**

Di panel kawalan ini, anda boleh:
1. **Melihat Senarai Menunggu (Pending Review):**
   - Melihat tajuk, ringkasan, gambar, penerbit, tarikh, dan pautan artikel asal.
2. **Menapis & Mencari:**
   - Carian teks pantas, tapis mengikut kategori (`TVET`, `Kemahiran`, `Pendidikan`, `Kerjaya`), dan tapis mengikut nama penerbit.
3. **Mengedit Artikel:**
   - Butang **"Edit"** membolehkan anda membetulkan tajuk, ringkasan, kategori, atau tarikh sebelum diluluskan.
4. **Meluluskan Artikel (Approve):**
   - Butang **"✓ Lulus & Terbit"** memindahkan artikel daripada `pendingNews.json` ke `publishedNews.json`.
   - Sistem akan menyinkronkan data secara automatik ke `tvet-explorer/src/data/newsData.js`. Halaman Berita TVET dan Laman Utama akan terus memaparkan artikel baharu tersebut!
5. **Menolak Artikel (Reject):**
   - Butang **"✕ Tolak"** memindahkan artikel ke `rejectedNews.json` dengan catatan sebab penolakan supaya ia tidak dikikis semula pada masa hadapan.
6. **Menetapkan Berita Pilihan Utama (Featured Article):**
   - Di tab *Telah Diterbitkan*, klik butang **"☆ Jadikan Pilihan"** untuk menetapkan artikel tersebut sebagai tajuk utama di Laman Utama dan Berita TVET.
7. **Jalankan Scraper dari Dashboard:**
   - Klik butang **"⚡ Jalankan Scraper Sekarang"** di bahagian atas dashboard untuk mengikis berita pada bila-bila masa tanpa perlu membuka terminal.

---

### C. Menjalankan Ujian Aliran Kerja (Integration Test)

Untuk mengesahkan bahawa pengikisan, penapisan duplikasi, semakan tarikh, dan penyegerakan berfungsi dengan sempurna:

```bash
cd c:\Users\HP\TVET-website\news-scraper
python test_workflow.py
```

---

## 3. Cara Menjadualkan Pengikis Menggunakan Windows Task Scheduler

Anda boleh menjadualkan `scraper.py` untuk berjalan secara automatik setiap hari (contohnya pada jam 8:00 pagi):

### Langkah-langkah:
1. Buka **Task Scheduler** di Windows (tekan butang `Windows`, taip `Task Scheduler` dan tekan `Enter`).
2. Di panel sebelah kanan (*Actions*), klik **Create Basic Task...**
3. Masukkan nama tugas:
   - *Name:* `TVET News Scraper Daily`
   - *Description:* `Mengikis dan menyimpan berita TVET baharu ke dalam senarai semakan pending.`
4. Klik **Next**, pilih **Daily** (Harian), dan klik **Next**.
5. Tetapkan masa mula (contohnya: `08:00:00 AM`), klik **Next**.
6. Pilih tindakan: **Start a program**, klik **Next**.
7. Tetapkan konfigurasi program:
   - *Program/script:* `python` (atau path penuh `C:\Python313\python.exe`)
   - *Add arguments (optional):* `scraper.py`
   - *Start in (optional):* `C:\Users\HP\TVET-website\news-scraper`
8. Klik **Next** dan klik **Finish**.

Setiap pagi, Windows akan menjalankan pengikisan dan menyimpan artikel baharu ke dalam `pendingNews.json`. Anda hanya perlu membuka `http://localhost:5000` bila-bila masa untuk menyemak dan meluluskan berita yang ingin dipaparkan.

