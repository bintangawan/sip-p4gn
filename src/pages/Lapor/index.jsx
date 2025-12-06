import React, { useState } from "react";
import { Send, AlertTriangle } from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import Alert from "../../components/ui/Alert";

export default function Lapor() {
  const { addReport } = useP4GNData();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  // FIX: Tambahkan state untuk menyimpan ID Laporan yang dikembalikan sistem
  const [createdReportId, setCreatedReportId] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    name: "", // Opsional (Bisa Anonim)
    location: "",
    category: "Penyalahgunaan",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulasi kirim data ke server (delay)
    setTimeout(() => {
      // addReport mengembalikan objek { id, date, ... }
      const newReport = addReport({
        ...formData,
        reporter: formData.name || "Anonim",
      });

      // Simpan ID ke state
      setCreatedReportId(newReport.id);

      setLoading(false);
      setSuccess(true);

      // Reset form
      setFormData({
        name: "",
        location: "",
        category: "Penyalahgunaan",
        description: "",
      });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Layanan Pengaduan Masyarakat
        </h1>
        <p className="text-slate-500 mt-2">
          Laporkan aktivitas mencurigakan terkait narkoba di lingkungan Anda.
          Identitas pelapor dijamin <strong>RAHASIA</strong>.
        </p>
      </div>

      <Card className="p-6 md:p-8">
        {success ? (
          <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <Alert variant="success" title="Laporan Diterima">
              Terima kasih atas partisipasi Anda. Laporan telah kami terima dan
              terenkripsi dalam sistem untuk ditindaklanjuti oleh tim BNNP
              Sumut. ID Laporan Anda:{" "}
              {/* FIX: Gunakan state createdReportId, bukan Date.now() langsung */}
              <strong>#{createdReportId}</strong>
            </Alert>
            <Button
              onClick={() => setSuccess(false)}
              variant="secondary"
              className="w-full"
            >
              Buat Laporan Baru
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <Alert variant="warning" title="Penting">
              Gunakan fitur ini dengan bijak. Laporan palsu dapat dikenakan
              sanksi hukum.
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="name"
                label="Nama Pelapor (Opsional/Boleh Anonim)"
                placeholder="Kosongkan jika ingin anonim"
                value={formData.name}
                onChange={handleChange}
              />
              <Select
                id="category"
                label="Kategori Laporan"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Penyalahgunaan">
                  Penyalahgunaan / Pemakaian
                </option>
                <option value="Peredaran">Peredaran Gelap / Transaksi</option>
                <option value="Produksi">Produksi / Pabrik Rumahan</option>
                <option value="Lainnya">Lainnya</option>
              </Select>
            </div>

            <Input
              id="location"
              label="Lokasi Kejadian (Lengkap)"
              placeholder="Contoh: Jl. Sudirman No. 10, Kecamatan Medan..."
              required
              value={formData.location}
              onChange={handleChange}
            />

            <div className="space-y-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700"
              >
                Kronologi / Deskripsi Kejadian
              </label>
              <textarea
                id="description"
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Jelaskan aktivitas yang mencurigakan, ciri-ciri pelaku, atau waktu kejadian..."
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={loading}
                icon={Send}
              >
                Kirim Laporan
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
