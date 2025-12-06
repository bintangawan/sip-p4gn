/**
 * MOCK GEOGRAPHIC DATA
 * Merepresentasikan sebaran Kawasan Rawan Narkoba di Sumatera Utara
 * Berdasarkan narasi Bab II Permasalahan Narkoba Sumut [cite: 196, 197]
 */

export const mapLocations = [
  // --- KOTA MEDAN (Episentrum) ---
  {
    id: 101,
    name: "Kec. Medan Maimun",
    lat: 3.578,
    lng: 98.685,
    status: "Bahaya", // Merah
    type: "Kawasan Rawan",
    address: "Kampung Aur, Medan Maimun",
    description: "Zona merah padat penduduk di bantaran sungai, akses sulit.",
  },
  {
    id: 102,
    name: "Kec. Medan Polonia",
    lat: 3.555,
    lng: 98.655,
    status: "Bahaya",
    type: "Kawasan Rawan",
    address: "Starban, Polonia",
    description: "Tingginya aktivitas transaksi narkoba di gang sempit.",
  },
  {
    id: 103,
    name: "Kec. Medan Tembung",
    lat: 3.605,
    lng: 98.715,
    status: "Waspada", // Kuning
    type: "Kawasan Rawan",
    address: "Letda Sujono",
    description: "Sering menjadi jalur transit kurir antar wilayah.",
  },

  // --- BINJAI & DELI SERDANG (Penyangga) ---
  {
    id: 201,
    name: "Binjai Selatan",
    lat: 3.585,
    lng: 98.475,
    status: "Bahaya",
    type: "Kawasan Rawan",
    address: "Tanah Seribu",
    description: "Basis jaringan pengedar antar kabupaten.",
  },
  {
    id: 202,
    name: "Percut Sei Tuan",
    lat: 3.655,
    lng: 98.745,
    status: "Waspada",
    type: "Kawasan Rawan",
    description: "Kawasan padat industri dan pemukiman buruh.",
  },
  {
    id: 203,
    name: "Desa Pematang Johar",
    lat: 3.685,
    lng: 98.725,
    status: "Bersinar", // Hijau (Success Story)
    type: "Desa Bersinar",
    address: "Labuhan Deli",
    description:
      "Desa percontohan yang berhasil menekan angka prevalensi melalui program IBM.",
  },

  // --- PEMATANG SIANTAR ---
  {
    id: 301,
    name: "Siantar Barat",
    lat: 2.955,
    lng: 99.055,
    status: "Waspada",
    type: "Kawasan Rawan",
    description: "Titik rawan di pusat keramaian kota.",
  },

  // --- PESISIR TIMUR / JALUR LAUT (Entry Point) [cite: 180] ---
  {
    id: 401,
    name: "Pelabuhan Tanjung Balai",
    lat: 2.965,
    lng: 99.795,
    status: "Bahaya",
    type: "Jalur Masuk",
    description: "Pintu masuk utama penyelundupan dari jalur laut Selat Malaka.",
  },
  {
    id: 402,
    name: "Pesisir Batubara",
    lat: 3.255,
    lng: 99.555,
    status: "Waspada",
    type: "Jalur Tikus",
    description: "Garis pantai panjang rawan pendaratan ilegal.",
  },

  // --- LAYANAN REHABILITASI (Marker Biru) ---
  {
    id: 901,
    name: "RSJ Prof. Dr. M. Ildrem",
    lat: 3.518,
    lng: 98.625,
    status: "Default", // Biru
    type: "Fasilitas Rehab",
    address: "Medan Tuntungan",
    description: "Rumah Sakit Rujukan Utama Provinsi.",
  },
  {
    id: 902,
    name: "Loka Rehab BNN Deli Serdang",
    lat: 3.558,
    lng: 98.865,
    status: "Default",
    type: "Fasilitas Rehab",
    address: "Lubuk Pakam",
    description: "Fasilitas rehabilitasi rawat inap milik BNN.",
  },
];