import React from "react";
import {
  Users,
  FileText,
  AlertTriangle,
  Package,
  TrendingUp,
} from "lucide-react";
import useP4GNData from "../../hooks/useP4GNData";
import StatCard from "../../components/dashboard/StatCard";
import TrendsChart from "../../components/dashboard/TrendsChart";
import Card from "../../components/common/Card";
import Skeleton from "../../components/ui/Skeleton";

export default function Dashboard() {
  const { stats, trends, distribution } = useP4GNData();

  if (!stats)
    return (
      <div className="p-6">
        <Skeleton className="h-96 w-full" />
      </div>
    );

  return (
    <div className="space-y-6">
      {/* 1. Judul & Sambutan */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Eksekutif
        </h1>
        <p className="text-slate-500">
          Gambaran umum situasi P4GN di Provinsi Sumatera Utara.
        </p>
      </div>

      {/* 2. Statistik Utama (Grid 4 Kolom) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={stats.totalUsers.label}
          value={stats.totalUsers.value}
          trend={stats.totalUsers.trend}
          trendValue={stats.totalUsers.trendValue}
          description={stats.totalUsers.description}
          icon={Users}
          variant="primary"
        />
        <StatCard
          title={stats.totalCases.label}
          value={stats.totalCases.value}
          trend={stats.totalCases.trend}
          trendValue={stats.totalCases.trendValue}
          description={stats.totalCases.description}
          icon={FileText}
          variant="warning"
        />
        <StatCard
          title={stats.dangerZones.label}
          value={stats.dangerZones.value}
          trend={stats.dangerZones.trend}
          trendValue={stats.dangerZones.trendValue}
          description={stats.dangerZones.description}
          icon={AlertTriangle}
          variant="danger"
        />
        <StatCard
          title={stats.evidence.label}
          value={stats.evidence.value}
          trend={stats.evidence.trend}
          trendValue={stats.evidence.trendValue}
          description={stats.evidence.description}
          icon={Package}
          variant="success"
        />
      </div>

      {/* 3. Grafik & Distribusi (Grid 3 Kolom: 2 Chart + 1 Distribusi) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart: Tren Kasus */}
        <div className="lg:col-span-2">
          <TrendsChart
            title="Tren Kasus Narkotika"
            subtitle="Data tahunan jumlah kasus yang terungkap (2021 - 2025)"
            data={trends}
            dataKey="kasus"
            xAxisKey="year"
            height={350}
          />
        </div>

        {/* List: Distribusi Jenis Zat */}
        <Card className="flex flex-col h-full">
          <div className="mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-slate-900">Dominasi Zat</h3>
          </div>

          <div className="flex-1 space-y-6">
            {distribution.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700">
                    {item.name}
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.value}%
                  </span>
                </div>
                {/* Custom Progress Bar */}
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-2.5 rounded-full transition-all duration-1000"
                    style={{
                      width: `${item.value}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400">
            *Data berdasarkan barang bukti yang disita BNNP & Polda Sumut.
          </div>
        </Card>
      </div>
    </div>
  );
}
