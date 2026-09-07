// Ortam değişkenlerini tek noktadan okur ve doğrular.
// index.js içinde dotenv.config() çağrıldıktan SONRA require edilmelidir.

const required = ["MONGO_URI", "JWT_SECRET"];

const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(
    `\n❌ Eksik ortam değişkeni: ${missing.join(", ")}\n` +
      `   server/.env dosyanızı (veya Render/hosting panelindeki Environment ayarlarını) kontrol edin.\n` +
      `   Örnek için server/.env.example dosyasına bakın.\n`
  );
  process.exit(1);
}

if (process.env.JWT_SECRET.length < 16) {
  console.error("❌ JWT_SECRET en az 16 karakter olmalı. Güçlü bir değer üretin.");
  process.exit(1);
}

const parseOrigins = (value) =>
  (value || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

const defaultOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://konyaereglisatis.com",
  "https://konyaereglisatis.com",
  "https://www.konyaereglisatis.com",
  // Canlı frontend (Vercel). Listede olmadığı için tarayıcı giriş isteklerini
  // CORS hatasıyla engelliyordu.
  "https://portfolio-udemy-frontend.vercel.app",
];

module.exports = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 5000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",
  // Virgülle ayrılmış liste: CORS_ORIGINS=https://a.com,https://b.com
  CORS_ORIGINS: [
    ...new Set([...defaultOrigins, ...parseOrigins(process.env.CORS_ORIGINS)]),
  ],
};
