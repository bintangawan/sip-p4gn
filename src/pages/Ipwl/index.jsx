import React, { useState, useMemo } from "react";
import { Search, MapPin, Phone, Building2 } from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import MapView from "../../components/maps/MapView";

export default function Ipwl() {
  const { ipwlList } = useP4GNData();
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Filter Data List
  const filteredData = ipwlList.filter(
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
      status: "Default", // Marker Biru
      type: item.type,
      address: item.address,
      description: `Kontak: ${item.phone}`,
    }));
  }, [filteredData]);

  return (
    // MAIN CONTAINER
    // Mobile: h-auto (tinggi mengikuti konten)
    // Desktop: h-[calc(100vh-140px)] (tinggi fix satu layar dikurangi header)
    <div className="flex flex-col space-y-6 w-full h-auto lg:h-[calc(100vh-140px)]">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Direktori IPWL & Rehabilitasi
          </h1>
          <p className="text-slate-500">
            Institusi Penerima Wajib Lapor dan Panti Rehab se-Sumatera Utara.
          </p>
        </div>
        <div className="w-full md:w-72">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Cari nama atau kota..."
              className="pl-10 bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* CONTENT GRID */}
      {/* Mobile: Grid 1 kolom. Desktop: Grid 3 kolom. */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:flex-1 lg:min-h-0">
        {/* KOLOM KIRI: DAFTAR CARD */}
        {/* Mobile: Order 2 (di bawah peta), tinggi auto. Desktop: Order 1, scrollable */}
        <div className="lg:col-span-1 space-y-4 h-auto lg:h-full lg:overflow-y-auto lg:pr-2 custom-scrollbar order-2 lg:order-1">
          <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
            <span>Menampilkan {filteredData.length} Fasilitas</span>
          </div>

          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <Card
                key={item.id}
                className="hover:border-primary/50 transition-all cursor-pointer group hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <Badge variant="success">{item.status}</Badge>
                </div>

                <h3 className="font-bold text-slate-900 mb-1 group-hover:text-primary transition-colors">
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
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs font-mono">{item.phone}</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full mt-4 text-xs"
                >
                  Lihat di Peta
                </Button>
              </Card>
            ))
          ) : (
            <div className="text-center py-10 text-slate-400">
              <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Data tidak ditemukan.</p>
            </div>
          )}
        </div>

        {/* KOLOM KANAN: PETA */}
        {/* Mobile: Order 1 (di atas list), tinggi fix 400px. Desktop: Order 2, full height */}
        <div className="lg:col-span-2 h-[400px] lg:h-full w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 order-1 lg:order-2">
          <MapView locations={mapData} className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
