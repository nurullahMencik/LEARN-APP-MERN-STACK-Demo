# Eğitim Platformu (Udemy Klonu/Benzeri)
Bu proje, modern web teknolojilerini kullanarak geliştirilmiş kapsamlı bir eğitim platformudur.
Kullanıcılara güvenli bir ortamda kurslara erişim, içerik yönetimi, kişiselleştirilmiş öğrenme yol haritaları ve daha fazlasını sunar.
## Canlı 

Projenin çalışan halini incelemek için aşağıdaki linki ziyaret edebilirsiniz:

* **Canlı Site:** http://konyaereglisatis.com
  

## Özellikler

* **Güvenli Kullanıcı Kimlik Doğrulaması:** JWT (JSON Web Tokens) ile güvenli kayıt ve giriş sistemi.
* **Kurs İnceleme ve Detayları:** Kullanıcıların kursları detaylı bir şekilde inceleyebilmesi, puanlama ve yorum yapabilmesi.
* **Sepete Ekleme ve Satın Alma Akışı:** Kursları sepete ekleme ve basit bir satın alma simülasyonu.
* **Admin Paneli:** Yöneticilerin kursları, kullanıcıları ve diğer platform ayarlarını yönetebileceği ayrı bir arayüz.
* **İçerik Yönetimi:** Eğitmenlerin veya adminlerin yeni kurslar eklemesi, mevcut kursları güncellemesi veya silmesi.
* **Mobil Uyumlu Tasarım:** Responsive (duyarlı) tasarım ile farklı cihazlarda sorunsuz kullanım.
* **Yapay Zeka Destekli Öğrenme Yol Haritası (Simülasyon):** Öğrencilere ilgi alanlarına ve öğrenme geçmişlerine göre kişiselleştirilmiş kurs önerileri ve yol haritaları sunma yeteneği (yapay zeka entegrasyonu simülasyonu veya temel mantıkla).
* **Kullanıcı Profilleri:** Kullanıcıların kendi profillerini görüntülemesi ve düzenlemesi, satın aldığı kursları takip etmesi.
* **Arama ve Filtreleme:** Kursları kolayca bulabilmek için arama ve filtreleme seçenekleri.

## Teknolojiler

Bu proje aşağıdaki ana teknolojileri kullanarak geliştirilmiştir:

### Frontend (Client)

* **React.js:** Dinamik ve etkileşimli kullanıcı arayüzleri oluşturmak için önde gelen JavaScript kütüphanesi.
* **Redux Toolkit:** Verimli ve ölçeklenebilir uygulama durumu yönetimi için.
* **Tailwind CSS:** Hızlı ve duyarlı UI geliştirme için bir yardımcı sınıf CSS çerçevesi.
* **Vite:** Hızlı geliştirme deneyimi sağlayan bir build aracı.
* **Axios:** Backend API ile iletişim kurmak için HTTP istemcisi.
* **React Router Dom:** SPA'lar için deklaratif yönlendirme.

### Backend (Server)

* **Node.js:** Sunucu tarafı JavaScript çalışma ortamı.
* **Express.js:** Node.js için minimalist ve esnek web uygulaması çatısı (RESTful API oluşturmak için).
* **MongoDB:** Ölçeklenebilir ve esnek NoSQL veri tabanı.
* **Mongoose:** MongoDB ile Node.js arasında kolay etkileşim sağlayan Object Data Modeling (ODM) kütüphanesi.
* **JSON Web Tokens (JWT):** Kullanıcı kimlik doğrulama ve yetkilendirme için güvenli token tabanlı sistem.
* **Bcrypt:** Parola hashleme için.
* **Multer:** Dosya yüklemelerini yönetmek için Node.js middleware.
* **CORS:** Çapraz kaynak isteklere izin vermek için.
## Kurulum

### 1. Ortam değişkenleri

Backend ve frontend, gizli bilgileri `.env` dosyalarından okur. Örnek dosyalar depoda mevcuttur:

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

`client/.env` içinde yalnızca backend adresi bulunur:

```
VITE_API_URL=http://localhost:5000
```

> Bu değerlerden biri eksikse sunucu başlarken açık bir hata mesajı verip durur.

### 2. Bağımlılıklar ve çalıştırma

```bash
# Backend
cd server && npm install && npm run dev

# Frontend (ayrı bir terminalde)
cd client && npm install && npm run dev
```

### 3. Sağlık kontrolü

Bir şeyler çalışmıyorsa önce şu ucu kontrol edin:

```bash
curl http://localhost:5000/api/health
```

* `{"status":"ok","database":"connected"}` → sunucu ve veritabanı sağlıklı.
* `{"status":"degraded","database":"disconnected"}` → **veritabanına bağlanılamıyor.**
  Giriş yapma ve kursların yüklenmesi dahil veriye dokunan tüm işlemler bu durumda
  `503 DB_UNAVAILABLE` döner. Sunucu logundaki kontrol listesine bakın:
  `MONGO_URI` doğru mu, Atlas kümesi duraklatılmış mı, Network Access'te IP izinli mi
  (Render gibi dinamik IP'ler için `0.0.0.0/0`).

## Kullanım

Her iki sunucu (backend ve frontend) da çalışmaya başladıktan sonra:

1.  Tarayıcınızda frontend uygulamasının adresine gidin (genellikle `http://localhost:5173`).
2.  Kayıt olun veya mevcut bir hesapla giriş yapın.
3.  Ana sayfada kurslara göz atın, detaylarını inceleyin ve sepete ekleyin.
4.  Admin panelini ziyaret ederek (eğer yetkiniz varsa) içerik yönetimi fonksiyonlarını deneyin.

## Proje Yapısı

Projenin ana dizin yapısı aşağıdaki gibidir:
``
├── client/                     # Frontend Uygulaması (React.js, Redux, Tailwind CSS)
│   ├── dist/                   # Üretim için derlenmiş dosyalar (build sonrası)
│   ├── node_modules/           # Frontend bağımlılıkları
│   ├── public/                 # Statik frontend dosyaları (favicon, index.html için ikonlar vb.)
│   ├── src/                    # Frontend kaynak kodları
│   │   ├── components/         # Tekrar kullanılabilir UI bileşenleri
│   │   │   ├── CourseCard.jsx  # Kurs kartı
│   │   │   ├── Navbar.jsx      # Gezinme çubuğu
│   │   │   ├── One2One.jsx     # Birebir görüşme bileşeni (varsa)
│   │   │   └── useToken.js     # Token yönetimi için custom hook (veya benzeri)
│   │   ├── hooks/              # Özel React Hook'ları
│   │   ├── pages/              # Uygulama sayfaları
│   │   │   ├── AdminCourseList.jsx # Admin kurs listesi
│   │   │   ├── AdminUserList.jsx   # Admin kullanıcı listesi
│   │   │   ├── AuthPage.jsx        # Kimlik doğrulama sayfası (giriş/kayıt)
│   │   │   ├── CartPage.jsx        # Sepet sayfası
│   │   │   ├── CourseDetailPage.jsx # Kurs detay sayfası
│   │   │   ├── CourseEditPage.jsx  # Kurs düzenleme sayfası (Admin)
│   │   │   ├── CoursePage.jsx      # Tüm kursları listeleme sayfası
│   │   │   ├── CourseUploadPage.jsx # Kurs yükleme sayfası (Admin)
│   │   │   ├── ErrorPage.jsx       # Hata sayfası
│   │   │   ├── FakePaymentPage.jsx # Sahte ödeme sayfası
│   │   │   ├── HomePage.jsx        # Ana sayfa
│   │   │   ├── Love.jsx            # Beğenilenler sayfası (varsa)
│   │   │   ├── MyCourseDetailPage.jsx # Benim kurslarım detay sayfası
│   │   │   ├── MyCreatedCourses.jsx # Oluşturduğum kurslar sayfası (Eğitmen)
│   │   │   ├── Portfolio.jsx       # Portfolio sayfası (varsa)
│   │   │   ├── ProfileSettings.jsx # Profil ayarları sayfası
│   │   │   ├── ProjectDetailPage.jsx # Proje detay sayfası (varsa)
│   │   │   └── RoadMapPage.jsx     # Öğrenme yol haritası sayfası
│   │   ├── reducers/           # Redux slice'ları (Redux Toolkit ile)
│   │   │   ├── authSlice.js    # Kimlik doğrulama state'i
│   │   │   ├── cartSlice.js    # Sepet state'i
│   │   │   ├── courseSlice.js  # Kurs state'i
│   │   │   ├── modalSlice.js   # Modal state'i
│   │   │   ├── myCourseSlice.js # Benim kurslarım state'i
│   │   │   ├── profileSlice.js # Profil state'i
│   │   │   └── userSlice.js    # Kullanıcı state'i
│   │   └── store.js            # Redux store yapılandırması
│   │   ├── App.jsx             # Ana React uygulama bileşeni
│   │   ├── index.css           # Genel CSS (Tailwind config çıktısı veya ek stiller)
│   │   └── main.jsx            # React uygulamasının giriş noktası
│   ├── .eslintrc.js            # ESLint yapılandırması
│   ├── .gitignore              # Git tarafından yoksayılacak dosyalar
│   ├── index.html              # Frontend ana HTML dosyası
│   ├── package-lock.json       # Bağımlılık kilit dosyası
│   ├── package.json            # Frontend bağımlılıkları ve scriptleri
│   ├── postcss.config.js       # PostCSS yapılandırması (Tailwind için)
│   ├── README.md               # Frontend'e özel README (isteğe bağlı)
│   ├── tailwind.config.js      # Tailwind CSS yapılandırması
│   └── vite.config.js          # Vite yapılandırması
├── server/                     # Backend Uygulaması (Node.js, Express, MongoDB)
│   ├── config/                 # Yapılandırma dosyaları
│   │   └── database.js         # Veritabanı bağlantı ayarları
│   ├── controllers/            # API isteklerini işleyen kontrolcüler
│   │   ├── authController.js   # Kimlik doğrulama işlemleri
│   │   ├── courseController.js # Kurs işlemleri
│   │   ├── profileController.js # Profil işlemleri
│   │   ├── purchaseController.js # Satın alma işlemleri
│   │   └── userController.js   # Kullanıcı işlemleri
│   ├── middleware/             # Express middleware'ları
│   │   └── verifyToken.js      # JWT doğrulama middleware'i
│   ├── models/                 # MongoDB şemaları (Mongoose modelleri)
│   │   ├── authModel.js        # Kimlik doğrulama modeli (Kullanıcı modeli)
│   │   └── courseModel.js      # Kurs modeli
│   ├── public/                 # Statik backend dosyaları (örn: yüklenen resimler)
│   │   └── uploads/            # Dosya yüklemelerinin kaydedildiği dizin
│   ├── routes/                 # API rotaları
│   │   ├── authRoute.js        # Kimlik doğrulama rotaları
│   │   ├── courseRoute.js      # Kurs rotaları
│   │   ├── profileRoute.js     # Profil rotaları
│   │   └── purchaseRoute.js    # Satın alma rotaları
│   ├── .env.example            # Ortam değişkenleri örnek dosyası
│   ├── .gitignore              # Git tarafından yoksayılacak dosyalar
│   ├── index.js                # Backend uygulamasının ana giriş noktası
│   ├── package-lock.json       # Bağımlılık kilit dosyası
│   └── package.json            # Backend bağımlılıkları ve scriptleri
├── .gitignore                  # Proje kök dizini için Git yoksayma dosyası
├── README.md                   # Bu dosya (projenin ana README'si)``


## Geliştirici
Bu projenin geliştirilmesi ve bakımı [Adınız Soyadınız / Ekibinizin Adı] tarafından yapılmaktadır.

Nurullah Mencik 
e-mail:nurullahmencik42@gmail.com
Linkedin : https://www.linkedin.com/in/nurullah-mencik-6b692a216
Portfolio : http://konyaereglisatis.com/portfolio

