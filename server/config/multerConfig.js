const multer = require('multer');
const path = require('path');
const fs = require('fs');

// process.cwd() süreç hangi klasörden başlatıldıysa oraya yazar. index.js ise
// dosyaları her zaman server/public/uploads üzerinden servis ediyor. Süreç
// farklı bir dizinden başlatıldığında yüklenen görsel/videolar 404 veriyordu.
// Bu yüzden yolu __dirname'e sabitliyoruz.
const uploadDir = path.join(__dirname, '..', 'public', 'uploads');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        'application/pdf',
        'video/mp4',
        'image/jpeg',
        'image/png',
        'image/webp',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/zip'
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`Desteklenmeyen dosya türü: ${file.mimetype}`), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 100 * 1024 * 1024 // Maksimum dosya boyutu 100MB
    }
});

module.exports = upload;
module.exports.uploadDir = uploadDir;
