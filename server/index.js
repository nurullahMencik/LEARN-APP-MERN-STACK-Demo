// dotenv EN ÜSTTE çağrılmalı: aşağıdaki modüller import edilir edilmez
// process.env'i okuyor. Önce require edilirse JWT_SECRET gibi değerler
// undefined kalır ve token'lar yanlış anahtarla imzalanır.
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");

const env = require("./config/env");
const databaseConnect = require("./config/database.js");
const { isDbConnected } = require("./config/database.js");

const authRouter = require("./routes/authRoute.js");
const courseRouter = require("./routes/courseRoute.js");
const purchaseRoutes = require("./routes/purchaseRoutes.js");
const profileRoutes = require("./routes/profileRoute.js");
const simpleAiRoutes = require("./routes/simpleAi.js");
const roadmapRoutes = require("./routes/roadmapRoutes.js");

const app = express();

app.set("trust proxy", 1);

// ---------------------------------------------------------------- CORS
const corsOptions = {
  origin: (origin, callback) => {
    // origin yoksa istek Postman/curl/sunucu tarafından geliyordur → izin ver
    if (!origin) return callback(null, true);

    const normalized = origin.replace(/\/$/, "");
    if (env.CORS_ORIGINS.includes(normalized)) return callback(null, true);

    // Vercel/Netlify önizleme adresleri
    if (/^https:\/\/[a-z0-9-]+\.(vercel\.app|netlify\.app)$/i.test(normalized)) {
      return callback(null, true);
    }

    console.warn(`⛔ CORS reddedildi: ${origin}`);
    return callback(new Error(`CORS politikası bu adrese izin vermiyor: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  // profileRoute eski istemcilerde parolayı "token" header'ı ile gönderiyor.
  // Listede olmazsa tarayıcı preflight'ı bloklar ve istek hiç ulaşmaz.
  allowedHeaders: ["Content-Type", "Authorization", "token"],
};

app.use(cors(corsOptions));

// ------------------------------------------------------------ Middleware
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// ---------------------------------------------------------- Health check
// Veritabanı gerçekten bağlı mı, tek istekle görülebilsin.
app.get("/api/health", (req, res) => {
  const dbOk = isDbConnected();
  res.status(dbOk ? 200 : 503).json({
    status: dbOk ? "ok" : "degraded",
    database: dbOk ? "connected" : "disconnected",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Veritabanı bağlı değilken /api/* isteklerini 10sn bekletip belirsiz bir
// "Sunucu hatası" döndürmek yerine hemen ve açık şekilde 503 dönüyoruz.
app.use("/api", (req, res, next) => {
  if (req.path === "/health") return next();
  if (!isDbConnected()) {
    return res.status(503).json({
      message:
        "Veritabanına şu anda ulaşılamıyor. Lütfen birazdan tekrar deneyin.",
      code: "DB_UNAVAILABLE",
    });
  }
  next();
});

// ---------------------------------------------------------------- Routes
app.use("/api/auth", authRouter);
app.use("/api/courses", courseRouter);
app.use("/api/purchase", purchaseRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api", simpleAiRoutes);
app.use("/api/roadmap", roadmapRoutes);

// ------------------------------------------------------------------- 404
app.use((req, res) => {
  res.status(404).json({ message: `Bulunamadı: ${req.method} ${req.originalUrl}` });
});

// -------------------------------------------------------- Hata yakalayıcı
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Dosya çok büyük (en fazla 100MB)."
        : `Dosya yükleme hatası: ${err.message}`;
    return res.status(400).json({ message });
  }

  if (err && /CORS/.test(err.message)) {
    return res.status(403).json({ message: err.message });
  }

  console.error("💥 Beklenmeyen hata:", err);
  res.status(err.status || 500).json({
    message: err.message || "Sunucu hatası",
    ...(env.NODE_ENV !== "production" && { stack: err.stack }),
  });
});

// ------------------------------------------------------------ Server açılışı
const start = async () => {
  const connected = await databaseConnect();

  // Bağlantı kurulamasa bile sunucuyu ayağa kaldırıyoruz; böylece /api/health
  // ile sorunun DB kaynaklı olduğu anlaşılabiliyor ve mongoose arka planda
  // yeniden bağlanmayı deniyor.
  if (!connected) {
    console.warn("⚠️  Sunucu veritabanı olmadan başlatılıyor (/api/health kontrol edin).");
  }

  const server = app.listen(env.PORT, () => {
    console.log(`🚀 Sunucu ${env.PORT} portunda çalışıyor (${env.NODE_ENV})`);
    console.log(`   İzinli origin'ler: ${env.CORS_ORIGINS.join(", ")}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `\n❌ ${env.PORT} portu zaten kullanımda.\n` +
          `   Çalışan süreci kapatın ya da .env içinde PORT değerini değiştirin.\n`
      );
      process.exit(1);
    }
    throw err;
  });
};

start();
