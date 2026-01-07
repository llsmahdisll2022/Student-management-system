// مدل یادداشت
const mongoose = require('mongoose');

// ایجاد اسکیمای یادداشت
const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'عنوان یادداشت الزامی است'],
    trim: true,
    maxlength: [200, 'عنوان نمی‌تواند بیش از 200 کاراکتر باشد']
  },
  content: {
    type: String,
    required: [true, 'محتوای یادداشت الزامی است']
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  }
}, {
  timestamps: true // افزودن فیلدهای createdAt و updatedAt
});

// ایجاد مدل یادداشت از روی اسکیما
const Note = mongoose.model('Note', noteSchema);

module.exports = Note;