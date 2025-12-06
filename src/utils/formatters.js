/**
 * Utility functions for formatting data
 * Locale: Indonesia (id-ID)
 */

// 1. Format Angka (Ribuan)
// Contoh: 1200 -> "1.200"
export const formatNumber = (number) => {
  if (number === undefined || number === null) return "-";
  return new Intl.NumberFormat("id-ID").format(number);
};

// 2. Format Tanggal Lengkap
// Contoh: "Sabtu, 6 Desember 2025"
export const formatDate = (dateString) => {
  if (!dateString) return "-";
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(dateString).toLocaleDateString("id-ID", options);
};

// 3. Format Tanggal Singkat
// Contoh: "06/12/2025"
export const formatDateShort = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("id-ID");
};

// 4. Format Waktu
// Contoh: "14:30 WIB"
export const formatTime = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }) + " WIB";
};

// 5. Format Mata Uang (Jika nanti ada fitur anggaran)
// Contoh: "Rp 1.500.000"
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};