import React, { useState, useMemo } from "react";
import { Search, MapPin, Stethoscope, Activity } from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Badge from "../../components/common/Badge";
import MapView from "../../components/maps/MapView";

export default function Puskesmas() {
  const { puskesmasList } = useP4GNData();
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Filter Data
  const filteredData = puskesmasList.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.regency.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 2. Transform Data untuk MapView
  const mapData = useMemo(() => {
    return filteredData.map((item) => ({
      id: item.id,
      name: item.name,
      lat: item.lat,
      lng: item.lng,
      status: "Bersinar", // Marker Hijau (Simbol Kesehatan/Aman)
      type: "Puskesmas",
      address: item.address,
      description: `Layanan: ${item.services.join(", ")}`,
    }));
  }, [filteredData]);

  return (
    // MAIN CONTAINER
    // Mobile: Tinggi otomatis (h-auto) agar bisa di-scroll browser bawaan.
    // Desktop (lg): Tinggi fix dikurangi header agar list bisa di-scroll internal.
    <div className="flex flex-col space-y-6 w-full h-auto lg:h-[calc(100vh-140px)]">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Fasilitas Kesehatan (Puskesmas)
          </h1>
          <p className="text-slate-500">
            Layanan kesehatan primer dan konseling dasar P4GN.
          </p>
        </div>
        <div className="w-full md:w-72">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Cari Puskesmas..."
              className="pl-10 bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* CONTENT GRID */}
      {/* Mobile: Grid 1 kolom. Desktop: Grid 3 kolom dengan Layout Flex agar scrollable */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:flex-1 lg:min-h-0">
        {/* KOLOM KIRI: DAFTAR PUSKESMAS */}
        {/* Mobile: Tinggi auto. Desktop: Overflow scroll */}
        <div className="lg:col-span-1 space-y-4 h-auto lg:h-full lg:overflow-y-auto lg:pr-2 custom-scrollbar order-2 lg:order-1">
          <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
            <span>Menampilkan {filteredData.length} Puskesmas</span>
          </div>

          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <Card
                key={item.id}
                className="hover:border-emerald-500/50 transition-all cursor-pointer group hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  {/* Badge Layanan Utama */}
                  <Badge variant="primary" className="text-[10px]">
                    {item.services[0]}
                  </Badge>
                </div>

                <h3 className="font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider">
                  {item.regency}
                </p>

                <div className="space-y-2 text-sm text-slate-600 border-t border-slate-100 pt-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
                    <span className="text-xs leading-relaxed">
                      {item.address}
                    </span>
                  </div>

                  {/* Tags Layanan Lainnya */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.services.slice(1).map((srv, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-10 text-slate-400">
              <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Data tidak ditemukan.</p>
            </div>
          )}
        </div>

        {/* KOLOM KANAN: PETA */}
        {/* Mobile: Tinggi fix 400px. Desktop: Full Height Container */}
        <div className="lg:col-span-2 h-[400px] lg:h-full w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 order-1 lg:order-2">
          <MapView locations={mapData} className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
