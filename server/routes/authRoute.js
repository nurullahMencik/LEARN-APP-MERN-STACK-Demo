const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const User = require("../models/authModel");
const verifyToken = require("../middleware/verifyToken");
const requireAdmin = require("../middleware/requireAdmin");

// --------------------------------------------------- Kayıt / Giriş (public)
router.post("/register", authController.register);
router.post("/login", authController.login);

// Token geçerli mi? İstemci açılışta oturumu doğrulamak için kullanır.
router.get("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("username email isAdmin");
    if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı." });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Sunucu hatası!" });
  }
});

// --------------------------------------------------- Kullanıcının kursları
router.get("/my-courses", verifyToken, authController.getMyCourses);
router.get("/created-courses", verifyToken, authController.getCreatedCourses);

router.delete("/courses/:id", verifyToken, authController.deleteCourse);
router.put("/courses/:id", verifyToken, authController.updateCourse);
router.get("/courses/:id", verifyToken, authController.getCourseById);

// Eğitmen profili herkese açık
router.get("/user/:username", authController.getCoursesByUsername);

// ------------------------------------------------------------ Admin işlemleri
// DİKKAT: bu uçlar daha önce tamamen korumasızdı; herkes istediği kullanıcıyı
// silebiliyor ve kendini admin yapabiliyordu.
router.get("/", verifyToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.find().select("username email isAdmin _id");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Sunucu hatası!" });
  }
});

router.delete("/user/:id", verifyToken, requireAdmin, async (req, res) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: "Kendi hesabınızı buradan silemezsiniz." });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı." });
    res.status(200).json({ message: "Kullanıcı silindi." });
  } catch (err) {
    res.status(500).json({ message: "Sunucu hatası!" });
  }
});

router.put("/:id/admin", verifyToken, requireAdmin, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isAdmin: Boolean(req.body.isAdmin) },
      { new: true }
    ).select("username email isAdmin _id");

    if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı." });

    res.status(200).json({ message: "Admin durumu güncellendi.", user });
  } catch (error) {
    console.error("Admin yapma hatası:", error);
    res.status(500).json({ message: "Sunucu hatası." });
  }
});

module.exports = router;
