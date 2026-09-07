const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/authModel");
const Course = require("../models/courseModel");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/env");

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

const signToken = (user) =>
  jwt.sign(
    { id: user._id, username: user.username, isAdmin: user.isAdmin },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

const publicUser = (user) => ({
  _id: user._id,
  username: user.username,
  email: user.email,
  isAdmin: user.isAdmin,
});

// Bir eğitmenin (username) yayınladığı kurslar
const getCoursesByUsername = async (req, res) => {
  try {
    const courses = await Course.find({ user: req.params.username });

    // Kursu olmayan kullanıcı bir hata değil; istemci "kurs bulunamadı"
    // ekranını gösterebilsin diye 404 yerine boş liste dönüyoruz.
    res.status(200).json({ courses });
  } catch (error) {
    res.status(500).json({ message: "Sunucu hatası", error: error.message });
  }
};

// Kullanıcının satın aldığı kurslar
const getMyCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("myCourses");

    if (!user) {
      return res.status(404).json({ message: "Kullanıcı bulunamadı" });
    }

    res.status(200).json(user.myCourses);
  } catch (error) {
    res.status(500).json({ message: "Sunucu hatası", error: error.message });
  }
};

// Kullanıcının oluşturduğu kurslar
const getCreatedCourses = async (req, res) => {
  try {
    const courses = await Course.find({ user: req.user.username });
    res.status(200).json({ courses });
  } catch (error) {
    res.status(500).json({ message: "Kurslar alınamadı", error: error.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Kurs bulunamadı." });
    res.json({ course });
  } catch (err) {
    res.status(500).json({ message: "Sunucu hatası." });
  }
};

// Kayıt olma
const register = async (req, res) => {
  try {
    const username = String(req.body.username || "").trim();
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    // Doğrulamalar EN BAŞTA: eksik alan gelirse password.length patlıyor
    // ve kullanıcıya sebepsiz bir 500 dönüyordu.
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Kullanıcı adı, email ve parola zorunludur" });
    }

    if (username.length < 3) {
      return res.status(400).json({ message: "Kullanıcı adı en az 3 karakter olmalı" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Geçersiz email adresi" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Parola en az 6 haneli olmalı" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Bu email zaten kullanılıyor" });
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: "Bu kullanıcı adı zaten alınmış" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const newUser = await User.create({ username, email, password: passwordHash });

    res.status(201).json({
      status: "OK",
      user: publicUser(newUser),
      token: signToken(newUser),
    });
  } catch (error) {
    // unique index ihlali → kullanıcıya 500 değil 400 dönmeli
    if (error.code === 11000) {
      return res.status(400).json({ message: "Bu email zaten kullanılıyor" });
    }
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Sunucu hatası" });
  }
};

// Giriş yapma
const login = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: "Email ve parola zorunludur" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Böyle bir kullanıcı bulunamadı" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Parola hatalı" });
    }

    res.status(200).json({
      status: "OK",
      user: publicUser(user),
      token: signToken(user),
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Sunucu hatası" });
  }
};

// Kullanıcının kendi kursunu silmesi
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findOne({
      _id: req.params.id,
      user: req.user.username,
    });

    if (!course) {
      return res.status(404).json({ message: "Kurs bulunamadı veya yetkisiz işlem" });
    }

    await Course.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: "Kurs başarıyla silindi" });
  } catch (error) {
    res.status(500).json({ message: "Silme işlemi başarısız", error: error.message });
  }
};

// Kullanıcının kendi kursunu güncellemesi
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findOne({
      _id: req.params.id,
      user: req.user.username,
    });

    if (!course) {
      return res.status(404).json({ message: "Kurs bulunamadı veya yetkisiz işlem" });
    }

    // İstemciden gelen gövde ile _id / user gibi alanların ezilmesini engelle
    const allowed = ["title", "description", "category", "price"];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) course[field] = req.body[field];
    });

    await course.save();

    res.status(200).json({ message: "Kurs başarıyla güncellendi", course });
  } catch (error) {
    res.status(500).json({ message: "Güncelleme işlemi başarısız", error: error.message });
  }
};

module.exports = {
  register,
  login,
  getMyCourses,
  getCreatedCourses,
  deleteCourse,
  updateCourse,
  getCourseById,
  getCoursesByUsername,
};
