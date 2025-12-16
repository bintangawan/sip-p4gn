import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layouts
import AppLayout from "./components/layout/AppLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import PetaSebaran from "./pages/PetaSebaran";
import BlueprintDaerah from "./pages/BlueprintDaerah";
import Puskesmas from "./pages/Puskesmas";
import Ipwl from "./pages/Ipwl";
import Layanan from "./pages/Layanan";
import Edukasi from "./pages/Edukasi";
import Lapor from "./pages/Lapor";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route untuk Login (Tanpa Sidebar/Header) */}
        <Route path="/login" element={<Login />} />

        {/* Route Utama Aplikasi (Dengan Layout) */}
        <Route path="/" element={<AppLayout />}>
          {/* Dashboard sebagai halaman awal */}
          <Route index element={<Dashboard />} />

          <Route path="peta" element={<PetaSebaran />} />
          <Route path="layanan" element={<Layanan />} />
          <Route path="edukasi" element={<Edukasi />} />
          <Route path="lapor" element={<Lapor />} />
          <Route path="blueprint" element={<BlueprintDaerah />} />
          <Route path="puskesmas" element={<Puskesmas />} />
          <Route path="ipwl" element={<Ipwl />} />

          {/* Fallback jika route tidak ditemukan -> Balik ke Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
