// مسیرهای یادداشت‌ها
const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const Student = require('../models/Student');

// @desc    دریافت لیست همه یادداشت‌ها
// @route   GET /api/notes
// @access  عمومی
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({}).populate('student', 'name studentId major email').sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در دریافت لیست یادداشت‌ها'
    });
  }
});

// @desc    دریافت لیست همه یادداشت‌های یک دانشجو
// @route   GET /api/notes/student/:studentId
// @access  عمومی
router.get('/student/:studentId', async (req, res) => {
  try {
    const notes = await Note.find({ student: req.params.studentId }).populate('student', 'name studentId major email');
    
    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در دریافت لیست یادداشت‌ها'
    });
  }
});

// @desc    دریافت یک یادداشت با شناسه
// @route   GET /api/notes/:id
// @access  عمومی
router.get('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id).populate('student', 'name studentId major email');

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'یادداشتی با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: note
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'یادداشتی با این شناسه یافت نشد'
    });
  }
});

// @desc    افزودن یک یادداشت جدید
// @route   POST /api/notes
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

    const note = await Note.create(req.body);

    res.status(201).json({
      success: true,
      data: note
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    ویرایش یک یادداشت
// @route   PUT /api/notes/:id
// @access  عمومی
router.put('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // برگرداندن سند به‌روزرسانی‌شده
      runValidators: true // اجرای اعتبارسنجی‌ها
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'یادداشتی با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: note
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    حذف یک یادداشت
// @route   DELETE /api/notes/:id
// @access  عمومی
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'یادداشتی با این شناسه یافت نشد'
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
      message: 'خطا در حذف یادداشت'
    });
  }
});

module.exports = router;