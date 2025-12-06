import React from "react";
import { cn } from "../../utils/cn";

const LEGEND_ITEMS = [
  { label: "Kawasan Bahaya", color: "bg-red-500", ring: "ring-red-200" },
  { label: "Kawasan Waspada", color: "bg-amber-500", ring: "ring-amber-200" },
  {
    label: "Desa Bersinar (Aman)",
    color: "bg-emerald-500",
    ring: "ring-emerald-200",
  },
  {
    label: "Fasilitas Rehab / IPWL",
    color: "bg-blue-600",
    ring: "ring-blue-200",
  },
];

export default function MapLegend({ className }) {
  return (
    <div
      className={cn(
        "absolute bottom-6 right-6 z-1000 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-200 max-w-[200px] sm:max-w-xs",
        className
      )}
    >
      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
        Keterangan Peta
      </h4>
      <div className="space-y-3">
        {LEGEND_ITEMS.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span
                className={cn(
                  "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                  item.color
                )}
              ></span>
              <span
                className={cn(
                  "relative inline-flex rounded-full h-3 w-3 ring-2",
                  item.color,
                  item.ring
                )}
              ></span>
            </span>
            <span className="text-xs font-medium text-slate-700">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
