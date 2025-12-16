import useLocalStorage from "./useLocalStorage";
import {
  dashboardStats,
  caseTrendsData,
  drugTypeDistribution,
  educationModules,
  regulations,
  // rehabilitationCenters,
} from "../data/initialData";
import { mapLocations } from "../data/mockGeoJSON";

// --- IMPORT DATA BARU ---
import { ipwlData } from "../data/ipwlList";
import { puskesmasData } from "../data/puskesmasList";
import { cityBlueprintData } from "../data/cityBlueprints";

export default function useP4GNData() {
  // --- 1. INISIALISASI & SYNC DATA (SEEDING) ---

  // Dashboard Statistik
  const [stats] = useLocalStorage("p4gn_stats", dashboardStats);

  // Grafik Tren & Distribusi
  const [trends] = useLocalStorage("p4gn_trends", caseTrendsData);
  const [distribution] = useLocalStorage(
    "p4gn_distribution",
    drugTypeDistribution
  );

  // Data Peta (GIS) - Menggabungkan Titik Rawan & Lokasi Rehab
  // Kita gabungkan rehabCenters ke mapLocations agar satu sumber data peta
  const initialMapData = [
  ...mapLocations, // Dari mockGeoJSON (Kawasan Rawan)
  
  // Mapping IPWL agar formatnya sesuai dengan marker peta
  ...ipwlData.map(item => ({
      id: item.id,
      name: item.name,
      lat: item.lat,
      lng: item.lng,
      status: "Default", // Marker Biru
      type: "Fasilitas Rehab",
      address: item.address,
      description: `Telp: ${item.phone}`
  })),

  // Mapping Puskesmas
  ...puskesmasData.map(item => ({
      id: item.id,
      name: item.name,
      lat: item.lat,
      lng: item.lng,
      status: "Bersinar", // Marker Hijau (Contoh, atau buat status baru 'Medis')
      type: "Puskesmas",
      address: item.address,
      description: item.services.join(", ")
  }))
];
  // setLocations TETAP ADA karena digunakan di fungsi updateLocationStatus
  const [locations, setLocations] = useLocalStorage(
    "p4gn_locations",
    initialMapData
  );

  // Edukasi & Regulasi
  const [modules] = useLocalStorage("p4gn_modules", educationModules);
  const [laws] = useLocalStorage("p4gn_regulations", regulations);

  // Laporan Masyarakat (Mulai dari kosong)
  const [reports, setReports] = useLocalStorage("p4gn_reports", []);

  // --- STATE DATA BARU (IPWL, PUSKESMAS, BLUEPRINT) ---
  // Kita hanya ambil valuenya saja (destructuring index 0) karena saat ini hanya read-only
  const [ipwlList] = useLocalStorage("p4gn_ipwl", ipwlData);
  const [puskesmasList] = useLocalStorage("p4gn_puskesmas", puskesmasData);
  const [blueprints] = useLocalStorage("p4gn_blueprints", cityBlueprintData);

  // --- 2. ACTIONS / HELPER FUNCTIONS ---

  // Fungsi untuk menambah laporan pengaduan baru
  const addReport = (newReport) => {
    const reportEntry = {
      id: `RPT-${Date.now()}`, // ID Unik berdasarkan timestamp
      date: new Date().toISOString(),
      status: "Diterima", // Default status
      ...newReport,
    };

    // Tambahkan ke array laporan (Spread operator agar immutability terjaga)
    setReports((prevReports) => [reportEntry, ...prevReports]);

    return reportEntry; // Return data untuk feedback UI
  };

  // Fungsi untuk update status kawasan (misal dari Admin Panel)
  const updateLocationStatus = (id, newStatus) => {
    setLocations((prev) =>
      prev.map((loc) => (loc.id === id ? { ...loc, status: newStatus } : loc))
    );
  };

  // --- 3. EXPOSE DATA & ACTIONS ---
  return {
    // Data Existing
    stats,
    trends,
    distribution,
    locations,
    modules,
    laws,
    reports,

    // Data Baru Exposed
    ipwlList,
    puskesmasList,
    blueprints,

    // Actions
    addReport,
    updateLocationStatus,

    // Helper: Hitung total laporan
    totalReports: reports.length,

    // Helper: Filter lokasi berdasarkan tipe
    dangerZones: locations.filter(
      (l) => l.status === "Bahaya" || l.status === "Waspada"
    ),
    rehabFacilities: locations.filter(
      (l) => l.type === "Fasilitas Rehab" || l.type === "IPWL"
    ),
  };
}