import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex text-slate-900">
      {/* 1. Sidebar Component */}
      {/* State 'isOpen' mengontrol visibilitas di mobile */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* 2. Main Content Wrapper */}
      {/* lg:pl-64 memberikan ruang kosong di kiri agar tidak tertutup sidebar yang 'fixed' */}
      <div className="flex-1 flex flex-col min-h-screen lg:pl-64 transition-all duration-300">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Dynamic Content (Pages) */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="container-fluid animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
            <Outlet />
          </div>
        </main>

        {/* Simple Footer */}
        <footer className="py-6 text-center text-xs text-slate-400">
          &copy; {new Date().getFullYear()} BNNP Sumatera Utara & Pemprov Sumut.
          Hak Cipta Dilindungi.
        </footer>
      </div>
    </div>
  );
}
