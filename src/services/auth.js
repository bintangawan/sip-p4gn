/**
 * Mock Authentication Service
 * Simulasi login tanpa backend database
 */
import { storage } from "./storage";

const AUTH_KEY = "auth_session";

// User Dummy (Hardcoded untuk Demo)
const MOCK_ADMIN = {
  email: "admin@sumut.bnn.go.id",
  password: "admin", // Password sangat rahasia :)
  name: "Admin BNNP Sumut",
  role: "admin",
  avatar: "AD",
};

export const authService = {
  // 1. Fungsi Login
  login: async (email, password) => {
    // Simulasi delay network 500ms agar terasa nyata (loading state muncul)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === MOCK_ADMIN.email && password === MOCK_ADMIN.password) {
          // Sukses: Simpan data user ke storage
          const session = {
            user: MOCK_ADMIN,
            token: "mock-jwt-token-xyz-123", // Token palsu
            expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 1 hari
          };
          storage.set(AUTH_KEY, session);
          resolve({ success: true, user: MOCK_ADMIN });
        } else {
          // Gagal
          reject({ success: false, message: "Email atau password salah." });
        }
      }, 800);
    });
  },

  // 2. Fungsi Logout
  logout: () => {
    storage.remove(AUTH_KEY);
    // Opsional: Redirect window.location.href = '/login';
  },

  // 3. Cek Status Login (User saat ini)
  getCurrentUser: () => {
    const session = storage.get(AUTH_KEY);
    if (!session) return null;

    // Cek apakah sesi sudah kadaluarsa
    if (Date.now() > session.expiresAt) {
      storage.remove(AUTH_KEY);
      return null;
    }

    return session.user;
  },

  // 4. Boolean helper
  isAuthenticated: () => {
    const session = storage.get(AUTH_KEY);
    return !!session && Date.now() < session.expiresAt;
  },
};