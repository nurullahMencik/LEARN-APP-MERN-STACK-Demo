const mongoose = require("mongoose");

const authSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
    trim: true,
    // Kayıt "Ali@Mail.com", giriş "ali@mail.com" ile yapıldığında kullanıcı
    // bulunamıyordu. E-postayı her zaman küçük harfe indiriyoruz.
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  myCourses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
  createdCourses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },
  ],
  isAdmin: {
    type: Boolean,
    default: false,
  },
  date: {
    type: Date,
    // `new Date()` yazılırsa değer modül yüklenirken BİR KEZ hesaplanır ve
    // tüm kullanıcılar aynı tarihi alır. Fonksiyon referansı veriyoruz.
    default: Date.now,
  },
});

module.exports = mongoose.model("auth", authSchema);
