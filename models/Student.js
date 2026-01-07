// مدل دانشجو
const mongoose = require('mongoose');

// ایجاد اسکیمای دانشجو
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'نام دانشجو الزامی است'],
    trim: true,
    maxlength: [100, 'نام نمی‌تواند بیش از 100 کاراکتر باشد']
  },
  studentId: {
    type: String,
    required: [true, 'شماره دانشجویی الزامی است'],
    unique: true,
    trim: true
  },
  major: {
    type: String,
    required: [true, 'رشته دانشجو الزامی است'],
    trim: true,
    maxlength: [100, 'رشته نمی‌تواند بیش از 100 کاراکتر باشد']
  },
  email: {
    type: String,
    required: [true, 'ایمیل الزامی است'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'لطفاً یک آدرس ایمیل معتبر وارد کنید'
    ]
  }
}, {
  timestamps: true // افزودن فیلدهای createdAt و updatedAt
});

// ایجاد مدل دانشجو از روی اسکیما
const Student = mongoose.model('Student', studentSchema);

module.exports = Student;