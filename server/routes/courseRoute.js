const express = require('express');
const router = express.Router();
const upload = require('../config/multerConfig');
const verifyToken = require('../middleware/verifyToken');
const {
  createCourse,
  getCourses,
  deleteCourse,
  updateCourse,
} = require('../controllers/courseController');

const uploadFields = upload.fields([
  { name: 'file', maxCount: 1 },
  { name: 'image', maxCount: 1 },
]);

// Tüm kursları listeleme — anasayfada da kullanıldığı için herkese açık
router.get('/getCourses', getCourses);

// Aşağıdaki uçlar daha önce tamamen korumasızdı: giriş yapmamış biri kurs
// oluşturabiliyor, başkasının kursunu silip güncelleyebiliyordu.
router.post('/createCourse', verifyToken, uploadFields, createCourse);
router.delete('/deleteCourse/:id', verifyToken, deleteCourse);
router.put('/updateCourse/:id', verifyToken, uploadFields, updateCourse);

module.exports = router;
