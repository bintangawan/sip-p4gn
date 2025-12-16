import React from "react";
import {
  FileText,
  CheckCircle2,
  XCircle,
  Calendar,
  MapPin,
  Download,
  FileClock,
} from "lucide-react";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import Card from "../../components/common/Card";

export default function Detail({ isOpen, onClose, data }) {
  // Jika data belum ada (null), jangan render apa-apa
  if (!data) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Detail Status Wilayah"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        {/* HEADER: Nama Wilayah & Status Utama */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-50 rounded-full text-blue-600">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {data.regency}
              </h2>
              <p className="text-sm text-slate-500">Provinsi Sumatera Utara</p>
            </div>
          </div>

          <Badge
            variant={
              data.status === "Lengkap"
                ? "success"
                : data.status === "Proses"
                ? "warning"
                : "danger"
            }
            className="text-sm px-4 py-1.5 h-fit"
          >
            Status: {data.status}
          </Badge>
        </div>

        {/* SECTION 1: Status Peraturan Daerah (PERDA) */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-400" />
            Dokumen Regulasi (Perda)
          </h3>

          <Card
            className={`p-4 border-l-4 ${
              data.hasPerda
                ? "border-l-emerald-500 bg-emerald-50/30"
                : "border-l-red-500 bg-red-50/30"
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-3">
                {data.hasPerda ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-1 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 mt-1 shrink-0" />
                )}
                <div>
                  <p className="font-semibold text-slate-900">
                    {data.hasPerda ? "Perda Tersedia" : "Perda Belum Disahkan"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {data.hasPerda
                      ? data.perdaNumber
                      : "Pemerintah Daerah belum menerbitkan Perda P4GN."}
                  </p>
                </div>
              </div>

              {/* Tombol Download Dummy */}
              {data.hasPerda && (
                <Button size="sm" variant="secondary" icon={Download}>
                  Unduh Dokumen
                </Button>
              )}
            </div>
          </Card>
        </div>

        {/* SECTION 2: Dokumen Rencana Aksi (BLUEPRINT) */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <FileClock className="w-4 h-4 text-slate-400" />
            Rencana Aksi Daerah (Blueprint)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card Status Blueprint */}
            <Card className="p-4 bg-slate-50">
              <p className="text-xs text-slate-500 mb-1">Status Penyusunan</p>
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    data.blueprintStatus === "Tersedia"
                      ? "bg-emerald-500"
                      : data.blueprintStatus === "Drafting"
                      ? "bg-blue-500"
                      : data.blueprintStatus === "Proses Revisi"
                      ? "bg-amber-500"
                      : "bg-red-500"
                  }`}
                ></span>
                <p className="font-bold text-slate-900">
                  {data.blueprintStatus}
                </p>
              </div>
            </Card>

            {/* Card Periode */}
            <Card className="p-4 bg-slate-50">
              <p className="text-xs text-slate-500 mb-1">Periode Berlaku</p>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <p className="font-bold text-slate-900">
                  {data.blueprintYear !== "-"
                    ? data.blueprintYear
                    : "Belum Ditentukan"}
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* FOOTER ACTIONS */}
        <div className="flex justify-end pt-4 border-t border-slate-100 gap-3">
          <Button variant="secondary" onClick={onClose}>
            Tutup
          </Button>
          <Button>Update Data (Admin)</Button>
        </div>
      </div>
    </Modal>
  );
}
