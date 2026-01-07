// مسیرهای وظایف
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Student = require('../models/Student');

// @desc    دریافت لیست همه وظایف
// @route   GET /api/tasks
// @access  عمومی
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({}).populate('student', 'name studentId major email').sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در دریافت لیست وظایف'
    });
  }
});

// @desc    دریافت لیست همه وظایف یک دانشجو
// @route   GET /api/tasks/student/:studentId
// @access  عمومی
router.get('/student/:studentId', async (req, res) => {
  try {
    const tasks = await Task.find({ student: req.params.studentId }).populate('student', 'name studentId major email');
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در دریافت لیست وظایف'
    });
  }
});

// @desc    دریافت یک وظیفه با شناسه
// @route   GET /api/tasks/:id
// @access  عمومی
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('student', 'name studentId major email');

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'وظیفه‌ای با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'وظیفه‌ای با این شناسه یافت نشد'
    });
  }
});

// @desc    افزودن یک وظیفه جدید
// @route   POST /api/tasks
// @access  عمومی
router.post('/', async (req, res) => {
  try {
    // بررسی وجود دانشجو
    const student = await Student.findById(req.body.student);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'دانشجویی با این شناسه یافت نشد'
      });
    }

    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    ویرایش یک وظیفه
// @route   PUT /api/tasks/:id
// @access  عمومی
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // برگرداندن سند به‌روزرسانی‌شده
      runValidators: true // اجرای اعتبارسنجی‌ها
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'وظیفه‌ای با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    حذف یک وظیفه
// @route   DELETE /api/tasks/:id
// @access  عمومی
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'وظیفه‌ای با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در حذف وظیفه'
    });
  }
});

// @desc    تغییر وضعیت یک وظیفه
// @route   PUT /api/tasks/:id/toggle
// @access  عمومی
router.put('/:id/toggle', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'وظیفه‌ای با این شناسه یافت نشد'
      });
    }

    // تغییر وضعیت وظیفه (تغییر وضعیت از انجام‌شده به انجام‌نشده و برعکس)
    task.completed = !task.completed;
    await task.save();

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در تغییر وضعیت وظیفه'
    });
  }
});

module.exports = router;