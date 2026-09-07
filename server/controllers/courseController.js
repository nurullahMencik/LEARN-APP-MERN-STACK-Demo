const Course = require('../models/courseModel');
const User = require("../models/authModel");
const fs = require("fs");
const path = require('path');
const { uploadDir } = require('../config/multerConfig');

// Kursa ait video/görsel dosyalarını diskten siler
const removeCourseFiles = (course) => {
  [course.fileUrl, course.imageUrl]
    .filter(Boolean)
    .map((url) => path.join(uploadDir, path.basename(url)))
    .forEach((filePath) => {
      fs.unlink(filePath, (err) => {
        if (err && err.code !== 'ENOENT') {
          console.error(`❌ Dosya silinemedi: ${filePath}`, err.message);
        }
      });
    });
};

/**
 * Yeni kurs oluşturur.
 * Kurs sahibi istek gövdesinden DEĞİL, doğrulanmış token'dan alınır.
 */
const createCourse = async (req, res) => {
  try {
    const { title, description, category, price } = req.body;

    // Daha önce `user` alanı req.body'den okunuyordu; herkes başkasının
    // adına kurs açabiliyordu. Artık token'daki kullanıcı esas alınıyor.
    const foundUser = await User.findById(req.user.id);
    if (!foundUser) {
      return res.status(404).json({ message: 'Kullanıcı bulunamadı' });
    }

    if (!title || !description || !category || price === undefined || price === '') {
      return res
        .status(400)
        .json({ message: 'Başlık, açıklama, kategori ve fiyat zorunludur' });
    }

    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ message: 'Geçerli bir fiyat girin' });
    }

    const file = req.files?.file;
    const image = req.files?.image;

    if (!file || !image) {
      return res.status(400).json({ message: 'Dosya ve fotoğraf yüklenmeli' });
    }

    const newCourse = new Course({
      title,
      price: numericPrice,
      description,
      category,
      user: foundUser.username,
      fileUrl: `/uploads/${file[0].filename}`,
      imageUrl: `/uploads/${image[0].filename}`,
    });

    await newCourse.save();

    foundUser.createdCourses.push(newCourse._id);
    await foundUser.save();

    res.status(201).json({ message: 'Kurs başarıyla oluşturuldu', course: newCourse });
  } catch (error) {
    console.error('Kurs oluşturulurken hata:', error);
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

/**
 * Tüm kursları getirir (herkese açık).
 */
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json({ courses });
  } catch (error) {
    console.error('Kurslar getirilemedi:', error);
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

/**
 * Kurs silme. Kursun sahibi veya admin silebilir.
 */
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Kurs bulunamadı' });
    }

    if (!req.user.isAdmin && course.user !== req.user.username) {
      return res.status(403).json({ message: 'Bu kursu silme yetkiniz yok' });
    }

    await Course.deleteOne({ _id: course._id });
    removeCourseFiles(course);

    res.json({ message: 'Kurs ve dosyaları başarıyla silindi.', id: req.params.id });
  } catch (err) {
    console.error('Kurs silme hatası:', err);
    res.status(500).json({ message: 'Kurs silinirken bir hata oluştu.', error: err.message });
  }
};

/**
 * Kurs güncelleme. Kursun sahibi veya admin güncelleyebilir.
 */
const updateCourse = async (req, res) => {
  try {
    const { title, description, category, price } = req.body;

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Kurs bulunamadı' });
    }

    if (!req.user.isAdmin && course.user !== req.user.username) {
      return res.status(403).json({ message: 'Bu kursu güncelleme yetkiniz yok' });
    }

    const file = req.files?.file;
    const image = req.files?.image;

    if (file && file[0]) course.fileUrl = `/uploads/${file[0].filename}`;
    if (image && image[0]) course.imageUrl = `/uploads/${image[0].filename}`;

    if (title) course.title = title;
    if (description) course.description = description;
    if (category) course.category = category;
    if (price !== undefined && price !== '') course.price = Number(price);

    await course.save();

    res.status(200).json({ message: 'Kurs başarıyla güncellendi', course });
  } catch (error) {
    console.error('Güncelleme hatası:', error);
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

module.exports = { createCourse, getCourses, deleteCourse, updateCourse };
