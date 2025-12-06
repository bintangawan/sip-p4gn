import React from "react";
import MapView from "../../components/maps/MapView";
import useP4GNData from "../../hooks/useP4GNData";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Skeleton from "../../components/ui/Skeleton";

export default function PetaSebaran() {
  const { locations, dangerZones, rehabFacilities } = useP4GNData();

  if (!locations) return <Skeleton className="h-[500px] w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Peta Sebaran Kerawanan
          </h1>
          <p className="text-slate-500">
            Visualisasi geospasial titik rawan narkoba dan fasilitas layanan.
          </p>
        </div>

        {/* Summary Chips */}
        <div className="flex gap-2">
          <Badge variant="danger" className="px-3 py-1 text-sm">
            {dangerZones.length} Titik Rawan
          </Badge>
          <Badge variant="primary" className="px-3 py-1 text-sm">
            {rehabFacilities.length} Layanan Rehab
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Info Panel (Sidebar Peta) */}
        <Card className="lg:col-span-1 h-fit space-y-4">
          <h3 className="font-semibold text-slate-900 border-b border-slate-100 pb-2">
            Filter Wilayah
          </h3>
          <p className="text-sm text-slate-500">
            Menampilkan data 1.114 kawasan rawan di 33 Kabupaten/Kota (Data
            Mockup Representatif).
          </p>

          <div className="space-y-2 mt-4">
            <div className="p-3 bg-red-50 rounded-lg border border-red-100">
              <span className="block text-xs font-bold text-red-600 uppercase">
                Zona Bahaya
              </span>
              <span className="text-xs text-red-800">
                Kawasan dengan tingkat peredaran & penggunaan tinggi.
              </span>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
              <span className="block text-xs font-bold text-amber-600 uppercase">
                Zona Waspada
              </span>
              <span className="text-xs text-amber-800">
                Kawasan transit atau penggunaan insidentil.
              </span>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
              <span className="block text-xs font-bold text-emerald-600 uppercase">
                Desa Bersinar
              </span>
              <span className="text-xs text-emerald-800">
                Desa yang memiliki program ketahanan aktif.
              </span>
            </div>
          </div>
        </Card>

        {/* Map Container */}
        <div className="lg:col-span-3">
          <MapView locations={locations} className="h-[600px] shadow-md" />
        </div>
      </div>
    </div>
  );
}
