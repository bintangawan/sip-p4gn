import React, { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css"; // Wajib import CSS Leaflet
import { cn } from "../../utils/cn";
import Badge from "../common/Badge";
import MapLegend from "./MapLegend";
import { MapPin } from "lucide-react";

// Koordinat Tengah Sumatera Utara
const CENTER_COORDS = [2.1154, 99.5451];

// Fungsi untuk membuat Icon Marker Custom berbasis CSS/Tailwind
const createCustomIcon = (status) => {
  let colorClass = "bg-blue-500 ring-blue-300"; // Default

  if (status === "Bahaya")
    colorClass = "bg-red-600 ring-red-300 shadow-red-500/50";
  if (status === "Waspada")
    colorClass = "bg-amber-500 ring-amber-300 shadow-amber-500/50";
  if (status === "Bersinar")
    colorClass = "bg-emerald-500 ring-emerald-300 shadow-emerald-500/50";

  // Kita me-render HTML string untuk icon Leaflet
  return L.divIcon({
    className: "custom-marker-icon", // Class kosong agar tidak ada style bawaan Leaflet yang mengganggu
    html: `
      <div class="relative flex items-center justify-center w-6 h-6 transform -translate-x-1/2 -translate-y-1/2">
        <span class="absolute w-full h-full rounded-full opacity-75 animate-ping ${
          colorClass.split(" ")[0]
        }"></span>
        <div class="relative w-4 h-4 rounded-full border-2 border-white shadow-lg ${colorClass}"></div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12], // Titik tengah icon
    popupAnchor: [0, -12], // Posisi popup relative terhadap icon
  });
};

export default function MapView({ locations = [], className }) {
  // Memoize icons agar tidak dibuat ulang setiap render (Performance)
  const icons = useMemo(
    () => ({
      Bahaya: createCustomIcon("Bahaya"),
      Waspada: createCustomIcon("Waspada"),
      Bersinar: createCustomIcon("Bersinar"),
      Default: createCustomIcon("Default"),
    }),
    []
  );

  return (
    <div
      className={cn(
        "relative w-full h-[500px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm isolate",
        className
      )}
    >
      <MapContainer
        center={CENTER_COORDS}
        zoom={8}
        scrollWheelZoom={false} // Disable scroll zoom agar tidak mengganggu scroll halaman
        className="w-full h-full z-0"
      >
        {/* Layer Peta OpenStreetMap (Gratis) */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Render Markers */}
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={icons[loc.status] || icons.Default}
          >
            <Popup className="custom-popup">
              <div className="min-w-[200px] p-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-bold text-slate-800 pr-4">
                    {loc.name}
                  </h3>
                  <MapPin className="w-4 h-4 text-slate-400" />
                </div>

                <Badge
                  variant={
                    loc.status === "Bahaya"
                      ? "danger"
                      : loc.status === "Waspada"
                      ? "warning"
                      : loc.status === "Bersinar"
                      ? "success"
                      : "primary"
                  }
                  className="mb-2"
                >
                  {loc.type || "Kawasan"}
                </Badge>

                <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2 mt-1">
                  {loc.description || "Tidak ada deskripsi tersedia."}
                </p>

                {loc.address && (
                  <p className="text-[10px] text-slate-400 mt-2 font-mono truncate">
                    {loc.address}
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend / Keterangan Peta */}
      <MapLegend />
    </div>
  );
}
