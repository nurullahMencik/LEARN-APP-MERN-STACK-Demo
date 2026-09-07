const mongoose = require("mongoose");
const { MONGO_URI } = require("./env");

// Bağlantı kurulmadan sorgu çalıştırılırsa mongoose varsayılan olarak 10sn
// "buffer" eder ve ardından "buffering timed out" hatası fırlatır. Bu da
// istemciye anlamsız bir 500 döner. Buffer'ı kapatıp hatayı net görüyoruz.
mongoose.set("bufferCommands", false);
mongoose.set("strictQuery", true);

let isConnected = false;

mongoose.connection.on("connected", () => {
  isConnected = true;
  console.log("✅ MongoDB bağlantısı başarılı");
});

mongoose.connection.on("disconnected", () => {
  isConnected = false;
  console.warn("⚠️  MongoDB bağlantısı koptu, yeniden denenecek...");
});

mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB bağlantı hatası:", err.message);
});

const databaseConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      // Sunucu seçimi 10sn yerine 8sn'de bitsin ki hata hızlı görünsün
      serverSelectionTimeoutMS: 8000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
    });
    return true;
  } catch (error) {
    console.error("\n❌ MongoDB'ye bağlanılamadı:", error.message);
    console.error(
      "   Kontrol listesi:\n" +
        "   1) MONGO_URI doğru mu? (kullanıcı adı / parola / veritabanı adı)\n" +
        "   2) MongoDB Atlas kümesi duraklatılmış (paused) olabilir → Resume edin.\n" +
        "   3) Atlas > Network Access içinde sunucunuzun IP'si izinli mi?\n" +
        "      Render/Vercel gibi dinamik IP'ler için 0.0.0.0/0 ekleyin.\n" +
        "   4) Parolada @ : / gibi karakterler varsa URL-encode edilmeli.\n"
    );
    return false;
  }
};

const isDbConnected = () => isConnected && mongoose.connection.readyState === 1;

module.exports = databaseConnect;
module.exports.isDbConnected = isDbConnected;
