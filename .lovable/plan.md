# Rencana: Clone Generator Laporan Kegiatan Harian

Tujuan: replikasi tool di `phl-m-khair.lovable.app` ke project ini, dengan tambahan field **Kepolisian Daerah** yang dinamis, default ke Gorontalo, dan UI yang lebih hidup dengan inspirasi Odoo.

## Yang akan dibangun

### 1. Halaman utama (`/`) — Generator Laporan
- Header: logo (placeholder dulu, diganti setelah kamu kirim) + judul **Generator Laporan Kegiatan Harian** + subjudul **KEPOLISIAN DAERAH GORONTALO** (menggantikan "KEPOLISIAN NEGARA REPUBLIK INDONESIA").
- Card **Pengaturan Data → Kop Surat** dengan field dinamis (dropdown + input "Tambah…" + chip yang bisa dihapus):
  - **Polda** (BARU, default: `GORONTALO`)
  - **Resor** (default: `GORONTALO UTARA`)
  - **Sektor** (default: `TOLINGGULA`)
  - **Unit Kerja** (default: `POLSEK TOLINGGULA`)
- Card **Pejabat Tanda Tangan** (dinamis sama persis): Jabatan, Pangkat, Nama, NRP — preset dari tool asli (`KANIT BINMAS / BRIPKA / MOHAMAD KHAIR / 12345678`).
- Card **Database Kegiatan** dengan form tambah (Nama Kegiatan, Sasaran, Hasil, Personel) + tabel 18 kegiatan preset (sama dengan tool asli) + tombol hapus per baris.
- Card **Generate Data**: pilih Bulan + Tahun, tombol generate. Menghasilkan **DOCX** laporan kegiatan harian (menggunakan `docx` npm package) yang otomatis menyebar kegiatan ke tiap hari kerja di bulan terpilih, memakai kop dari pilihan Polda/Resor/Sektor/Unit Kerja dan blok tanda tangan.

### 2. Penyimpanan
- **State lokal saja** + `localStorage` agar data tidak hilang saat refresh (sesuai pilihanmu). Tidak pakai database.

### 3. UI / Visual (inspirasi Odoo + modern)
- Layout 12-col dengan card berbayang halus, radius lembut, ikon Lucide.
- Aksen warna: biru tua Polri + sentuhan gradien lembut pada hero & tombol primer.
- Section hero atas (compact): logo, judul, badge "KEPOLISIAN DAERAH GORONTALO", quick stats (jumlah kegiatan, unit aktif).
- Card "Pengaturan Data" jadi tabbed/akordeon ringan (Kop Surat | Pejabat) supaya tidak penuh.
- Tabel kegiatan: zebra row, hover highlight, sticky header, tombol hapus icon-only merah lembut, bulk actions ringan.
- Dark mode siap (token semantik).
- Tipografi: Inter untuk body, display font tegas untuk judul.
- Micro-interactions: transisi chip add/remove, toast konfirmasi (sonner).

### 4. Tidak akan diubah / dirusak
- Routing TanStack Start default tetap; hanya `src/routes/index.tsx` diisi ulang.
- Tidak mengaktifkan backend / Cloud — semua di frontend.

## Detail teknis
- File baru:
  - `src/routes/index.tsx` (page)
  - `src/components/report/HeroHeader.tsx`
  - `src/components/report/DynamicField.tsx` (reusable: dropdown + add + chips, dipakai 8x)
  - `src/components/report/ActivitiesTable.tsx`
  - `src/components/report/GenerateSection.tsx`
  - `src/lib/report-store.ts` (state + localStorage)
  - `src/lib/generate-docx.ts` (build DOCX dengan `docx`)
  - `src/data/presets.ts` (18 kegiatan + default values)
- Token warna baru di `src/styles.css` (biru korps + aksen).
- Dependency baru: `docx`, `file-saver`.

## Catatan
- Logo: ditunggu — sementara pakai placeholder shield. Setelah kamu kirim, tinggal swap satu file di `src/assets/`.
- Format DOCX yang dihasilkan akan aku buat rapi (kop tengah, tabel kegiatan per tanggal, blok tanda tangan kanan bawah). Jika kamu punya contoh format dari tool asli (template DOCX), kirim juga supaya 1:1.
