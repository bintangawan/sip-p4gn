import useLocalStorage from "./useLocalStorage";
import {
  dashboardStats,
  caseTrendsData,
  drugTypeDistribution,
  educationModules,
  regulations,
  rehabilitationCenters,
} from "../data/initialData";
import { mapLocations } from "../data/mockGeoJSON";

export default function useP4GNData() {
  // --- 1. INISIALISASI & SYNC DATA (SEEDING) ---
  
  // Dashboard Statistik
  // FIX: Menghapus 'setStats' yang tidak digunakan
  const [stats] = useLocalStorage("p4gn_stats", dashboardStats);
  
  // Grafik Tren & Distribusi
  // FIX: Menghapus 'setTrends' dan 'setDistribution' yang tidak digunakan
  const [trends] = useLocalStorage("p4gn_trends", caseTrendsData);
  const [distribution] = useLocalStorage("p4gn_distribution", drugTypeDistribution);

  // Data Peta (GIS) - Menggabungkan Titik Rawan & Lokasi Rehab
  // Kita gabungkan rehabCenters ke mapLocations agar satu sumber data peta
  const initialMapData = [
    ...mapLocations,
    ...rehabilitationCenters.map(center => ({
        id: `rehab-${center.id}`,
        name: center.name,
        lat: center.id === 1 ? 3.518 : center.id === 2 ? 3.558 : 3.250, // Mock coords for rehab if missing
        lng: center.id === 1 ? 98.625 : center.id === 2 ? 98.865 : 98.550,
        status: "Default", // Biru
        type: "Fasilitas Rehab",
        address: center.address,
        description: `Kapasitas: ${center.capacity} | Telp: ${center.phone}`
    }))
  ];
  // setLocations TETAP ADA karena digunakan di fungsi updateLocationStatus
  const [locations, setLocations] = useLocalStorage("p4gn_locations", initialMapData);

  // Edukasi & Regulasi
  // FIX: Menghapus 'setModules' dan 'setLaws' yang tidak digunakan
  const [modules] = useLocalStorage("p4gn_modules", educationModules);
  const [laws] = useLocalStorage("p4gn_regulations", regulations);

  // Laporan Masyarakat (Mulai dari kosong)
  // setReports TETAP ADA karena digunakan di fungsi addReport
  const [reports, setReports] = useLocalStorage("p4gn_reports", []);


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
      prev.map(loc => loc.id === id ? { ...loc, status: newStatus } : loc)
    );
  };

  // --- 3. EXPOSE DATA & ACTIONS ---
  return {
    // Data Getters
    stats,
    trends,
    distribution,
    locations,
    modules,
    laws,
    reports,
    
    // Actions
    addReport,
    updateLocationStatus,
    
    // Helper: Hitung total laporan
    totalReports: reports.length,
    
    // Helper: Filter lokasi berdasarkan tipe
    dangerZones: locations.filter(l => l.status === "Bahaya" || l.status === "Waspada"),
    rehabFacilities: locations.filter(l => l.type === "Fasilitas Rehab" || l.type === "IPWL"),
  };
}