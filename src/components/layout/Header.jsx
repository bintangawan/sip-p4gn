import React from "react";
import { Menu, Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import Input from "../common/Input";

const PAGE_TITLES = {
  "/": "Dashboard Eksekutif",
  "/peta": "Peta Sebaran Kerawanan",
  "/layanan": "Direktori Layanan Rehabilitasi",
  "/edukasi": "Pustaka Data & Edukasi",
  "/lapor": "Layanan Pengaduan Masyarakat",
};

export default function Header({ onMenuClick }) {
  const location = useLocation();
  const currentTitle =
    PAGE_TITLES[location.pathname] || "Sistem Informasi P4GN";

  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Kiri: Toggle Menu (Mobile) & Judul Halaman */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden sm:block w-px h-6 bg-slate-300 lg:hidden" />{" "}
          {/* Divider */}
          <div>
            <h2 className="text-lg font-bold text-slate-800 leading-tight">
              {currentTitle}
            </h2>
            <p className="hidden sm:block text-xs text-slate-500">
              Update Terakhir:{" "}
              {new Date().toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Kanan: Search & Notifikasi */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Search Bar (Hidden on Mobile) */}
          <div className="hidden md:block w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Cari data..."
                className="w-full pl-9 pr-4 py-2 text-sm rounded-full bg-slate-100 border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>

          {/* Notification Button */}
          <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors group">
            <Bell className="w-5 h-5 group-hover:text-primary transition-colors" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {/* Profile Picture (Mobile Only - karena Desktop sudah ada di Sidebar) */}
          <div className="lg:hidden w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}
