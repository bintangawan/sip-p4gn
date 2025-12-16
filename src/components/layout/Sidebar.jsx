import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Hospital,
  BookOpen,
  Megaphone,
  X,
  LogOut,
} from "lucide-react";
import { cn } from "../../utils/cn";
import Button from "../common/Button";

const MENU_ITEMS = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Peta Sebaran", path: "/peta", icon: Map },
  { label: "Layanan Rehab", path: "/layanan", icon: Hospital },
  { label: "Puskesmas", path: "/puskesmas", icon: Hospital },
  { label: "IPWL", path: "/ipwl", icon: Hospital },
  { label: "Blue Print", path: "/blueprint", icon: Hospital },
  { label: "Edukasi & Data", path: "/edukasi", icon: BookOpen },
  { label: "Lapor & WBS", path: "/lapor", icon: Megaphone },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay (Background Gelap saat sidebar buka di HP) */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 shadow-xl lg:shadow-none transform transition-transform duration-300 ease-in-out lg:transform-none",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          {/* 1. Header Sidebar (Logo) */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-none">
                  SIP-P4GN
                </h1>
                <p className="text-[10px] text-slate-500 font-medium tracking-wider">
                  SUMATERA UTARA
                </p>
              </div>
            </div>

            {/* Tombol Close (Hanya di Mobile) */}
            <button
              onClick={onClose}
              className="lg:hidden p-1 text-slate-400 hover:text-red-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2. Menu Navigation */}
          <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Menu Utama
            </p>
            {MENU_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose} // Tutup sidebar saat menu diklik (di mobile)
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                    isActive
                      ? "bg-primary text-white shadow-md shadow-primary/25"
                      : "text-slate-600 hover:bg-slate-50 hover:text-primary"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={cn(
                        "w-5 h-5 transition-colors",
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-primary"
                      )}
                    />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* 3. Footer Sidebar (User Info / Logout) */}
          <div className="p-4 border-t border-slate-100">
            <div className="bg-slate-50 rounded-xl p-3 mb-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                AD
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  Admin BNNP
                </p>
                <p className="text-xs text-slate-500 truncate">
                  admin@sumut.bnn.go.id
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
              icon={LogOut}
            >
              Keluar Aplikasi
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
