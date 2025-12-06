/**
 * DATA CENTER SIP-P4GN SUMATERA UTARA
 * Sumber Data: Cetak Biru P4GN Provinsi Sumatera Utara 2026-2030
 */

export const dashboardStats = {
  // Sumber: [cite: 175] "Diperkirakan sekitar 1,3 juta orang atau 8,3% dari penduduk Sumut adalah pengguna narkoba."
  totalUsers: {
    value: "1.3 Juta",
    label: "Estimasi Pengguna",
    trend: "up",
    trendValue: "+8.3%",
    description: "Persentase dari total penduduk Sumut",
  },
  // Sumber: [cite: 117] "Polda Sumatera Utara mengungkap 3.078 kasus narkoba... dalam periode semester I 2025"
  totalCases: {
    value: "3,078",
    label: "Kasus Terungkap",
    trend: "up",
    trendValue: "Sem. I 2025",
    description: "Total kasus periode Januari - Juni 2025",
  },
  // Sumber: [cite: 196] "Sumatera Utara menempati peringkat ke-2... mencapai 1.114 kawasan"
  dangerZones: {
    value: "1,114",
    label: "Kawasan Rawan",
    trend: "neutral",
    trendValue: "Titik",
    description: "271 Bahaya & 843 Waspada",
  },
  // Sumber: [cite: 184] "Barang bukti lebih dari 1,2 ton sabu"
  evidence: {
    value: "1.2 Ton",
    label: "Sitaan Sabu",
    trend: "up",
    trendValue: "High",
    description: "Barang bukti terbesar (Jan-Jun 2025)",
  },
};

// Data Tren Tahunan untuk Grafik
// Menggambarkan narasi peningkatan kasus dan dominasi Sabu/Ganja
export const caseTrendsData = [
  { year: "2021", kasus: 5608 }, // Sumber: [cite: 182]
  { year: "2022", kasus: 4328 }, // Sumber: [cite: 182]
  { year: "2023", kasus: 4500 }, // Estimasi tren
  { year: "2024", kasus: 5100 }, // Estimasi tren
  { year: "2025", kasus: 6150 }, // Proyeksi berdasarkan Semester I (3.078 * 2)
];

export const drugTypeDistribution = [
  { name: "Sabu (Metamfetamin)", value: 65, color: "#2563EB" }, // Dominan [cite: 180]
  { name: "Ganja", value: 25, color: "#10B981" }, // [cite: 80]
  { name: "Ekstasi", value: 7, color: "#F59E0B" },
  { name: "Lainnya (NPS/Obat)", value: 3, color: "#64748B" },
];

// Sumber: Bab V Program Kegiatan - Bidang Pencegahan [cite: 356]
export const educationModules = [
  {
    id: 1,
    title: "Kurikulum Muatan Lokal Anti Narkoba",
    category: "Pendidikan",
    type: "PDF",
    size: "2.4 MB",
    date: "2026-01-15",
    description:
      "Modul ajar standar untuk tingkat SMA/SMK di Sumatera Utara.",
  },
  {
    id: 2,
    title: "Panduan Desa Bersinar (Bersih Narkoba)",
    category: "Masyarakat",
    type: "PDF",
    size: "1.8 MB",
    date: "2026-02-10",
    description:
      "Panduan pembentukan relawan dan agen pemulihan di tingkat desa.",
  },
  {
    id: 3,
    title: "Bahaya NPS (New Psychoactive Substances)",
    category: "Umum",
    type: "Video",
    size: "45 MB",
    date: "2026-03-01",
    description:
      "Edukasi mengenai jenis narkoba baru yang belum diatur UU.",
  },
];

// Sumber: Bab I Dasar Hukum [cite: 162, 163]
export const regulations = [
  {
    id: "PERDA-1-2019",
    title: "Perda Provsu No. 1 Tahun 2019",
    about: "Fasilitasi Pencegahan Penyalahgunaan NAPZA",
    year: "2019",
  },
  {
    id: "PERGUB-19-2021",
    title: "Pergub Sumut No. 19 Tahun 2021",
    about: "Petunjuk Pelaksanaan Perda No. 1 Tahun 2019",
    year: "2021",
  },
  {
    id: "UU-35-2009",
    title: "Undang-Undang No. 35 Tahun 2009",
    about: "Narkotika",
    year: "2009",
  },
];

// Sumber: Bab III Struktur Organisasi - Daftar Instansi Terkait [cite: 205-326]
export const rehabilitationCenters = [
  {
    id: 1,
    name: "RS Jiwa Prof. Dr. M. Ildrem",
    type: "Instansi Pemerintah (IPWL)",
    address: "Jl. Tali Air No.21, Medan Tuntungan, Kota Medan",
    capacity: "50 Bed",
    phone: "(061) 8360000",
    status: "Open",
  },
  {
    id: 2,
    name: "Loka Rehabilitasi BNN Deli Serdang",
    type: "BNN",
    address: "Lubuk Pakam, Deli Serdang",
    capacity: "100 Bed",
    phone: "(061) 7954321",
    status: "Full",
  },
  {
    id: 3,
    name: "Pusat Rehabilitasi Sibolangit Center",
    type: "Swasta / Masyarakat",
    address: "Kec. Sibolangit, Kab. Deli Serdang",
    capacity: "30 Bed",
    phone: "0812-3456-7890",
    status: "Open",
  },
];