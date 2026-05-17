export const DEFAULT_POLDA = ["GORONTALO"];
export const DEFAULT_RESOR = ["GORONTALO UTARA"];
export const DEFAULT_SEKTOR = ["TOLINGGULA"];
export const DEFAULT_UNIT = ["POLSEK TOLINGGULA"];

export const DEFAULT_JABATAN = ["KANIT BINMAS"];
export const DEFAULT_PANGKAT = ["BRIPKA"];
export const DEFAULT_NAMA = ["MOHAMAD KHAIR"];
export const DEFAULT_NRP = ["12345678"];

export type Activity = {
  id: string;
  nama: string;
  sasaran: string;
  hasil: string;
  personel: string;
};

export const DEFAULT_ACTIVITIES: Activity[] = [
  ["Sambang Tokoh Masyarakat", "Tokoh Masyarakat Desa", "Terjalinnya sinergitas antara Polri dan tokoh masyarakat", "1 Orang"],
  ["Pembinaan Pengamanan Swakarsa", "Petugas Satpam/Linmas", "Meningkatnya kemampuan teknis pengamanan swakarsa", "1 Orang"],
  ["Sosialisasi Bahaya Narkoba", "Remaja/Karang Taruna", "Tumbuhnya kesadaran masyarakat akan bahaya narkoba", "1 Orang"],
  ["Monitoring Program Ketahanan Pangan", "Kelompok Tani", "Terdatanya perkembangan program ketahanan pangan", "1 Orang"],
  ["Pengecekan Kelengkapan Pos Kamling", "Sarana Prasarana Pos Kamling", "Pos Kamling aktif dan berfungsi dengan baik", "1 Orang"],
  ["Problem Solving / Mediasi Warga", "Warga yang berselisih", "Tercapainya kesepakatan damai antar warga", "1 Orang"],
  ["Sambang Kantor Desa/Kecamatan", "Kepala Desa & Staf", "Sinkronisasi data dan informasi kamtibmas", "1 Orang"],
  ["Program Jumat Curhat", "Jamaah Masjid", "Terserapnya keluhan dan aspirasi warga", "1 Orang"],
  ["Patroli Dialogis", "Warga Pemukiman", "Terpantaunya situasi keamanan lingkungan", "2 Orang"],
  ["Pengamanan Kegiatan Masyarakat", "Peserta Kegiatan", "Terjaminnya keamanan dan ketertiban kegiatan", "2 Orang"],
  ["Penyuluhan Hukum", "Warga Desa", "Meningkatnya kesadaran hukum masyarakat", "1 Orang"],
  ["Pembinaan FKPM", "Anggota FKPM", "Aktifnya forum kemitraan polisi dan masyarakat", "1 Orang"],
  ["Door to Door System (DDS)", "Warga RT/RW", "Terjalinnya komunikasi yang baik dengan warga", "1 Orang"],
  ["Monitoring Tempat Hiburan Malam", "Pemilik/Pengelola THM", "Terciptanya ketertiban di tempat hiburan", "2 Orang"],
  ["Edukasi Lalu Lintas", "Pengguna Jalan", "Meningkatnya kesadaran tertib berlalu lintas", "1 Orang"],
  ["Sambang Sekolah", "Siswa dan Guru", "Terciptanya lingkungan sekolah yang aman", "1 Orang"],
  ["Monitoring Rumah Ibadah", "Pengurus Rumah Ibadah", "Terjaminnya keamanan tempat ibadah", "1 Orang"],
  ["Koordinasi dengan Babinsa", "Babinsa Wilayah", "Sinkronisasi program kamtibmas dan hankam", "1 Orang"],
].map(([nama, sasaran, hasil, personel], i) => ({
  id: `seed-${i}`,
  nama,
  sasaran,
  hasil,
  personel,
}));

export const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
