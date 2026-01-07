// مسیرهای دانشجویان
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// @desc    دریافت لیست همه دانشجویان
// @route   GET /api/students
// @access  عمومی
router.get('/', async (req, res) => {
  try {
    const students = await Student.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'خطا در دریافت لیست دانشجویان'
    });
  }
});

// @desc    دریافت یک دانشجو با شناسه
// @route   GET /api/students/:id
// @access  عمومی
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'دانشجویی با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'دانشجویی با این شناسه یافت نشد'
    });
  }
});

// @desc    افزودن یک دانشجو جدید
// @route   POST /api/students
// @access  عمومی
router.post('/', async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      success: true,
      data: student
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    ویرایش یک دانشجو
// @route   PUT /api/students/:id
// @access  عمومی
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // برگرداندن سند به‌روزرسانی‌شده
      runValidators: true // اجرای اعتبارسنجی‌ها
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'دانشجویی با این شناسه یافت نشد'
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    حذف یک دانشجو
// @route   DELETE /api/students/:id
// @access  عمومی
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'دانشجویی با این شناسه یافت نشد'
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
      message: 'خطا در حذف دانشجو'
    });
  }
});

module.exports = router;