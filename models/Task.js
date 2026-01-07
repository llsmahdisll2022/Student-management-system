// مدل وظیفه
const mongoose = require('mongoose');

// ایجاد اسکیمای وظیفه
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'عنوان وظیفه الزامی است'],
    trim: true,
    maxlength: [200, 'عنوان نمی‌تواند بیش از 200 کاراکتر باشد']
  },
  description: {
    type: String,
    required: [true, 'توضیحات وظیفه الزامی است']
  },
  completed: {
    type: Boolean,
    default: false
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  }
}, {
  timestamps: true // افزودن فیلدهای createdAt و updatedAt
});

// ایجاد مدل وظیفه از روی اسکیما
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;