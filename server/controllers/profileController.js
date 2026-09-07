const User = require("../models/authModel");
const bcrypt = require("bcryptjs");

// Token doğrulaması artık verifyToken middleware'inde yapılıyor;
// burada sadece req.user.id kullanılıyor.

// Parola güncelleme
const updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  try {
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Mevcut ve yeni parola zorunludur" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Yeni parola en az 6 haneli olmalı" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Mevcut parola hatalı" });

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    res.status(200).json({ message: "Parola başarıyla güncellendi" });
  } catch (error) {
    res.status(500).json({ message: "Parola güncelleme başarısız", error: error.message });
  }
};

// Hesap silme
const deleteAccount = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.user.id);
    if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı" });

    res.status(200).json({ message: "Hesap başarıyla silindi" });
  } catch (error) {
    res.status(500).json({ message: "Hesap silinemedi", error: error.message });
  }
};

module.exports = { updatePassword, deleteAccount };
