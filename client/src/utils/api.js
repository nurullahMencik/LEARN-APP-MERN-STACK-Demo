import axios from "axios";

/**
 * Backend adresi tek noktadan yönetilir.
 * Daha önce "https://konya-backend.onrender.com" 15 ayrı dosyada sabit
 * yazılıydı; yerel geliştirmeye geçmek için hepsini tek tek değiştirmek
 * gerekiyordu. Artık client/.env içindeki VITE_API_URL yeterli.
 */
export const API_URL = (
  import.meta.env.VITE_API_URL || "https://konya-backend.onrender.com"
).replace(/\/$/, "");

/** Sunucudaki yüklü dosyaların (görsel/video) tam adresini üretir. */
export const assetUrl = (filePath) => {
  if (!filePath) return "";
  if (/^https?:\/\//i.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};

/** localStorage'daki oturumdan token'ı çıkarır. */
export const getStoredToken = () => {
  try {
    const direct = localStorage.getItem("token");
    if (direct) return direct;

    const raw = localStorage.getItem("auth");
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    return parsed?.token || parsed?.[0]?.token || null;
  } catch {
    return null;
  }
};

/** Axios hatasından kullanıcıya gösterilebilir bir mesaj çıkarır. */
export const getApiErrorMessage = (error, fallback = "Bir hata oluştu") => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.error) return error.response.data.error;
  if (error?.code === "ERR_NETWORK") {
    return "Sunucuya ulaşılamıyor. Backend çalışıyor mu kontrol edin.";
  }
  return error?.message || fallback;
};

/**
 * Global interceptor'lar: projedeki tüm `axios.get/post/...` çağrıları
 * bu kurallardan geçer. Token'ı her istekte tek yerden ekliyoruz — daha önce
 * bazı uçlara (kurs oluşturma, kurs silme) hiç gönderilmiyordu.
 */
let interceptorsReady = false;

export const setupAxios = () => {
  if (interceptorsReady) return;
  interceptorsReady = true;

  axios.interceptors.request.use((config) => {
    const url = config.url || "";
    const isOwnApi = url.startsWith("/") || url.startsWith(API_URL);
    if (!isOwnApi) return config;

    const token = getStoredToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
      // Eski profil uçları "token" header'ı bekliyordu; ikisini de gönderiyoruz.
      config.headers.token = token;
    }
    return config;
  });

  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      const code = error?.response?.data?.code;

      // Token süresi dolmuş/geçersizse oturumu temizle ve giriş sayfasına al.
      if (status === 401 && ["TOKEN_EXPIRED", "INVALID_TOKEN", "NO_TOKEN"].includes(code)) {
        localStorage.removeItem("auth");
        localStorage.removeItem("token");
        if (!window.location.pathname.startsWith("/auth")) {
          window.location.href = "/auth";
        }
      }

      return Promise.reject(error);
    }
  );
};

setupAxios();

/** Yeni kodda kullanılabilecek hazır istemci: api.get("/courses/getCourses") */
const api = axios.create({ baseURL: `${API_URL}/api` });

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
