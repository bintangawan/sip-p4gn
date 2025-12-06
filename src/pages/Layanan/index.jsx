import React, { useState } from "react";
import { Search, MapPin, Phone, Activity } from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";

export default function Layanan() {
  const { rehabFacilities } = useP4GNData();
  const [searchTerm, setSearchTerm] = useState("");

  // Simple Filter Logic
  const filteredFacilities = rehabFacilities.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Direktori Layanan
          </h1>
          <p className="text-slate-500">
            Daftar Institusi Penerima Wajib Lapor (IPWL) dan Panti Rehabilitasi.
          </p>
        </div>
        <div className="w-full md:w-72">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Cari nama RS atau daerah..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Grid Card List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFacilities.length > 0 ? (
          filteredFacilities.map((fac) => (
            <Card
              key={fac.id}
              className="flex flex-col h-full hover:border-primary/50 transition-colors cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Activity className="w-6 h-6" />
                </div>
                <Badge variant={fac.status === "Full" ? "danger" : "success"}>
                  {fac.status === "Full" ? "Penuh" : "Tersedia"}
                </Badge>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                {fac.name}
              </h3>

              <div className="space-y-2 mb-6 flex-1">
                <div className="flex items-start gap-2 text-sm text-slate-500">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{fac.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{fac.description.split("|")[1] || "-"}</span>
                </div>
              </div>

              <Button variant="secondary" className="w-full mt-auto">
                Lihat Detail
              </Button>
            </Card>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500">
            <p>Tidak ditemukan layanan dengan kata kunci "{searchTerm}".</p>
          </div>
        )}
      </div>
    </div>
  );
}
