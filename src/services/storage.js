/**
 * LocalStorage Wrapper Service
 * Menangani operasi CRUD ke browser storage dengan aman
 */

const APP_PREFIX = "sip_p4gn_sumut_"; // Namespace agar key unik

export const storage = {
  // GET Data
  get: (key, defaultValue = null) => {
    if (typeof window === "undefined") return defaultValue;
    try {
      const item = window.localStorage.getItem(APP_PREFIX + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error getting key "${key}" from storage:`, error);
      return defaultValue;
    }
  },

  // SET Data
  set: (key, value) => {
    if (typeof window === "undefined") return;
    try {
      const valueToStore = JSON.stringify(value);
      window.localStorage.setItem(APP_PREFIX + key, valueToStore);
    } catch (error) {
      console.error(`Error setting key "${key}" to storage:`, error);
    }
  },

  // REMOVE Data
  remove: (key) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(APP_PREFIX + key);
    } catch (error) {
      console.error(`Error removing key "${key}" from storage:`, error);
    }
  },

  // CLEAR ALL Data (Reset Aplikasi)
  clear: () => {
    if (typeof window === "undefined") return;
    try {
      // Hanya hapus yang berawalan prefix aplikasi ini
      Object.keys(window.localStorage).forEach((key) => {
        if (key.startsWith(APP_PREFIX)) {
          window.localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error("Error clearing storage:", error);
    }
  },
};