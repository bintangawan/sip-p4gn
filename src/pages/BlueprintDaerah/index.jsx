import React, { useState } from "react";
import {
  FileText,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Download,
} from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Detail from "./Detail"; // Import Komponen Detail Modal

export default function BlueprintDaerah() {
  const { blueprints } = useP4GNData();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, Lengkap, Proses, Belum Ada

  // --- STATE UNTUK MODAL DETAIL ---
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);

  // Fungsi membuka modal
  const handleOpenDetail = (cityData) => {
    setSelectedCity(cityData);
    setIsDetailOpen(true);
  };

  // --- 1. LOGIKA FILTER DATA ---
  const filteredData = blueprints.filter((item) => {
    const matchesSearch = item.regency
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ? true : item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // --- 2. LOGIKA STATISTIK RINGKAS ---
  const stats = {
    total: blueprints.length,
    lengkap: blueprints.filter((b) => b.status === "Lengkap").length,
    proses: blueprints.filter((b) => b.status === "Proses").length,
    belum: blueprints.filter((b) => b.status === "Belum Ada").length,
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Monitoring Regulasi Daerah
          </h1>
          <p className="text-slate-500">
            Pantauan ketersediaan Perda & Blueprint P4GN di 33 Kabupaten/Kota.
          </p>
        </div>
        <Button variant="secondary" icon={Download} size="sm">
          Export Laporan (.XLS)
        </Button>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4 p-4 border-l-4 border-l-emerald-500">
          <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Sudah Lengkap</p>
            <h3 className="text-2xl font-bold text-slate-900">
              {stats.lengkap}{" "}
              <span className="text-sm font-normal text-slate-400">
                Wilayah
              </span>
            </h3>
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-4 border-l-4 border-l-amber-500">
          <div className="p-3 bg-amber-50 rounded-full text-amber-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Dalam Proses</p>
            <h3 className="text-2xl font-bold text-slate-900">
              {stats.proses}{" "}
              <span className="text-sm font-normal text-slate-400">
                Wilayah
              </span>
            </h3>
          </div>
        </Card>

        <Card className="flex items-center gap-4 p-4 border-l-4 border-l-red-500">
          <div className="p-3 bg-red-50 rounded-full text-red-600">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Belum Ada</p>
            <h3 className="text-2xl font-bold text-slate-900">
              {stats.belum}{" "}
              <span className="text-sm font-normal text-slate-400">
                Wilayah
              </span>
            </h3>
          </div>
        </Card>
      </div>

      {/* MAIN CONTENT (FILTER & TABLE) */}
      <Card className="p-0 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Cari Kabupaten / Kota..."
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full md:w-64">
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-white"
            >
              <option value="all">Semua Status</option>
              <option value="Lengkap">Lengkap (Hijau)</option>
              <option value="Proses">Proses Revisi (Kuning)</option>
              <option value="Belum Ada">Belum Ada (Merah)</option>
            </Select>
          </div>
        </div>

        {/* Table Responsive Wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Kabupaten / Kota</th>
                <th className="px-6 py-4">Status Perda P4GN</th>
                <th className="px-6 py-4">Dokumen Blueprint</th>
                <th className="px-6 py-4 text-center">Status Akhir</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {item.regency}
                    </td>

                    {/* Status Perda */}
                    <td className="px-6 py-4">
                      {item.hasPerda ? (
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Ada
                          </span>
                          <span className="text-xs text-slate-500 mt-0.5">
                            {item.perdaNumber}
                          </span>
                        </div>
                      ) : (
                        <span className="flex items-center gap-1.5 text-red-500 font-medium">
                          <XCircle className="w-3.5 h-3.5" /> Belum Ada
                        </span>
                      )}
                    </td>

                    {/* Status Blueprint */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span
                          className={`font-medium ${
                            item.blueprintStatus === "Tersedia"
                              ? "text-slate-700"
                              : "text-slate-400 italic"
                          }`}
                        >
                          {item.blueprintStatus}
                        </span>
                        {item.blueprintYear !== "-" && (
                          <span className="text-xs text-slate-500 mt-0.5">
                            Periode: {item.blueprintYear}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4 text-center">
                      <Badge
                        variant={
                          item.status === "Lengkap"
                            ? "success"
                            : item.status === "Proses"
                            ? "warning"
                            : "danger"
                        }
                      >
                        {item.status}
                      </Badge>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        // Integrasi Fungsi Buka Modal
                        onClick={() => handleOpenDetail(item)}
                      >
                        Detail
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-12 text-center text-slate-500"
                  >
                    <FileText className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                    <p>
                      Tidak ditemukan data wilayah dengan kata kunci "
                      {searchTerm}".
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Table */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-xs text-slate-500 flex justify-between items-center">
          <span>
            Menampilkan {filteredData.length} dari {blueprints.length} Wilayah
          </span>
          <div className="flex gap-2">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>{" "}
              Lengkap
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span> Proses
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-red-500"></span> Belum
            </span>
          </div>
        </div>
      </Card>

      {/* RENDER MODAL DETAIL */}
      <Detail
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        data={selectedCity}
      />
    </div>
  );
}
