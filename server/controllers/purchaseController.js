const mongoose = require("mongoose");
const User = require("../models/authModel.js");
const Course = require("../models/courseModel.js");

/**
 * Kurs satın alma. Hesap sahibi token'dan alınır.
 */
const purchaseCourses = async (req, res) => {
  const { courses } = req.body;

  try {
    if (!Array.isArray(courses) || courses.length === 0) {
      return res.status(400).json({ message: "Satın alınacak kurs listesi boş" });
    }

    // Geçersiz ObjectId gönderilirse cast hatası yerine 400 dönsün
    const invalid = courses.filter((id) => !mongoose.Types.ObjectId.isValid(id));
    if (invalid.length > 0) {
      return res.status(400).json({ message: "Geçersiz kurs kimliği gönderildi" });
    }

    // Daha önce userId istek gövdesinden okunuyordu: herkes başka bir
    // kullanıcının hesabına kurs ekleyebiliyordu.
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı" });

    // Var olmayan kurs kimlikleri eklenmesin
    const existingCourses = await Course.find({ _id: { $in: courses } }).select("_id");
    const existingIds = existingCourses.map((c) => c._id.toString());

    const ownedIds = new Set(user.myCourses.map((id) => id.toString()));
    const newCourses = existingIds.filter((id) => !ownedIds.has(id));

    user.myCourses.push(...newCourses);
    await user.save();

    res.status(200).json({ message: "Kurslar satın alındı", myCourses: user.myCourses });
  } catch (error) {
    console.error("Kurs satın alma hatası:", error);
    res.status(500).json({ message: "Sunucu hatası", error: error.message });
  }
};

module.exports = { purchaseCourses };
