# 🎓 Eğitim Platformu (Udemy Klonu)

Bu proje, modern web teknolojilerini kullanarak geliştirilmiş kapsamlı bir eğitim platformudur. Kullanıcılara güvenli bir ortamda kurslara erişim, içerik yönetimi ve kişiselleştirilmiş öğrenme yol haritaları sunar.

---

## 🔗 Bağlantılar

* **Canlı Site:** (https://portfolio-udemy-frontend.vercel.app/)
* **LinkedIn:** (https://www.linkedin.com/in/nurullah-mencik-6b692a216)
* **Portfolio:** (https://www.nurullahmencik.com.tr/)
* **E-posta:** nurullahmencik42@gmail.com

---

## ✨ Özellikler

* **Güvenli Kullanıcı Kimlik Doğrulaması:** JWT (JSON Web Tokens) ile güvenli kayıt ve giriş sistemi.
* **Kurs İnceleme ve Detayları:** Detaylı inceleme, puanlama ve yorum yapabilme.
* **Sepete Ekleme ve Satın Alma:** Kursları sepete ekleme ve satın alma simülasyonu.
* **Admin Paneli:** Kurs, kullanıcı ve platform ayarları yönetimi.
* **İçerik Yönetimi:** Yeni kurs ekleme, güncelleme ve silme (CRUD).
* **Mobil Uyumlu Tasarım:** Responsive (duyarlı) tasarım.
* **Yapay Zeka Destekli Yol Haritası:** Kişiselleştirilmiş kurs önerileri simülasyonu.

---

## 🚀 Teknolojiler

### Frontend (Client)
React.js, Redux Toolkit, Tailwind CSS, Vite, Axios, React Router Dom

### Backend (Server)
Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt, Multer, CORS

---

## ⚙️ Kurulum

### 1. Ortam değişkenleri

Backend ve frontend gizli bilgileri `.env` dosyalarından okur. Örnek dosyalar depoda mevcuttur:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

`server/.env` içindeki **zorunlu** alanlar:

| Değişken | Açıklama |
| --- | --- |
| `MONGO_URI` | MongoDB bağlantı adresi. Atlas kullanıyorsanız parolayı URL-encode edin. |
| `JWT_SECRET` | Token imzalama anahtarı, en az 16 karakter. |

Güçlü bir `JWT_SECRET` üretmek için:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Opsiyonel: `PORT`, `JWT_EXPIRES_IN`, `GEMINI_API_KEY`, `CORS_ORIGINS`.

`client/.env` yalnızca backend adresini içerir:

```
VITE_API_URL=http://localhost:5000
```

> Zorunlu değerlerden biri eksikse sunucu başlarken açık bir hata mesajı verip durur.

### 2. Bağımlılıklar ve çalıştırma

```bash
# Backend
cd server && npm install && npm run dev

# Frontend (ayrı bir terminalde)
cd client && npm install && npm run dev
```

Frontend `http://localhost:5173`, backend `http://localhost:5000` adresinde çalışır.

---

## 🩺 Sorun giderme

Bir şey çalışmıyorsa önce sağlık ucunu kontrol edin:

```bash
curl http://localhost:5000/api/health
# canlı: curl https://konya-backend.onrender.com/api/health
```

| Yanıt | Anlamı |
| --- | --- |
| `{"status":"ok","database":"connected"}` | Sunucu ve veritabanı sağlıklı. |
| `{"status":"degraded","database":"disconnected"}` | **Veritabanına bağlanılamıyor.** Giriş yapma ve kurs listesi dahil veriye dokunan tüm istekler `503 DB_UNAVAILABLE` döner. |

`disconnected` görüyorsanız sunucu logundaki kontrol listesine bakın:

1. `MONGO_URI` doğru mu? (kullanıcı adı / parola / veritabanı adı)
2. MongoDB Atlas kümesi duraklatılmış (paused) olabilir → **Resume** edin.
3. Atlas → **Network Access** içinde sunucunun IP'si izinli mi? Render/Vercel gibi
   dinamik IP'ler için `0.0.0.0/0` ekleyin.
4. Parolada `@ : / ? #` gibi karakterler varsa URL-encode edilmeli.

Tarayıcı konsolunda **CORS** hatası görüyorsanız frontend adresinizi sunucudaki
`CORS_ORIGINS` ortam değişkenine ekleyin (`localhost`, `konyaereglisatis.com`
ve `*.vercel.app` / `*.netlify.app` zaten izinlidir).

---

## 📂 Proje Yapısı

```text
├── client/                     # Frontend (React, Redux Toolkit, Tailwind, Vite)
│   ├── public/                 # Statik dosyalar
│   ├── src/
│   │   ├── components/         # CourseCard, Navbar, Oner2
│   │   ├── hooks/              # useToken
│   │   ├── pages/              # Uygulama sayfaları
│   │   ├── portfolio/          # Portfolyo bölümü bileşenleri
│   │   ├── redux/
│   │   │   ├── reducers/       # auth, cart, course, modal, myCourses, profile, user
│   │   │   └── store.js
│   │   ├── utils/
│   │   │   └── api.js          # API adresi + axios interceptor'ları (tek nokta)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                     # Backend (Node.js, Express, MongoDB)
│   ├── config/
│   │   ├── database.js         # Mongoose bağlantısı ve teşhis logları
│   │   ├── env.js              # Ortam değişkeni doğrulaması
│   │   └── multerConfig.js     # Dosya yükleme ayarları
│   ├── controllers/            # auth, course, profile, purchase
│   ├── middleware/
│   │   ├── requireAdmin.js
│   │   └── verifyToken.js
│   ├── models/                 # authModel, courseModel
│   ├── public/uploads/         # Yüklenen dosyalar (git'e dahil değil)
│   ├── routes/                 # auth, course, profile, purchase, roadmap, simpleAi
│   ├── .env.example
│   ├── index.js                # Sunucu giriş noktası
│   └── package.json
├── .gitignore
└── README.md
```
