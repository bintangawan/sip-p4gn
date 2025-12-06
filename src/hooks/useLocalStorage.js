import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
  // 1. Inisialisasi State
  // Kita menggunakan fungsi di dalam useState agar logika ini hanya jalan sekali (lazy initialization)
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      // Ambil data dari local storage berdasarkan key
      const item = window.localStorage.getItem(key);
      // Parse JSON jika ada, jika tidak gunakan initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. Fungsi Setter Wrapper
  // Ini menggantikan setState bawaan agar sekalian simpan ke localStorage
  const setValue = (value) => {
    try {
      // Izinkan value berupa fungsi (agar sama seperti API useState standar)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      // Simpan ke State React
      setStoredValue(valueToStore);
      
      // Simpan ke Local Storage Browser
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Opsional: Listen to storage changes (jika buka di tab lain)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue) {
        setStoredValue(JSON.parse(e.newValue));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}