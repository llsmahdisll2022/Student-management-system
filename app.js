// نقطه ورود به برنامه
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// ایجاد نمونه اکسپرس
const app = express();

// تنظیمات CORS برای توسعه
app.use(cors({
  origin: '*', // در محیط توسعه، می‌توانید این را محدود کنید
  credentials: true
}));

// اتصال به پایگاه داده
connectDB();

// استفاده از میان‌افزارهای اکسپرس
app.use(express.json()); // برای تحلیل بدنه درخواست‌های JSON
app.use(express.urlencoded({ extended: true })); // برای تحلیل بدنه درخواست‌های فرم

// سرویس دهی فایل‌های استاتیک
app.use(express.static('public'));

// مسیرهای API
app.use('/api/students', require('./routes/students')); // مسیرهای دانشجویان
app.use('/api/notes', require('./routes/notes')); // مسیرهای یادداشت‌ها
app.use('/api/tasks', require('./routes/tasks')); // مسیرهای وظایف

// مسیر اصلی
app.get('/', (req, res) => {
  res.json({
    message: 'سرویس مدیریت دانشجویان فعال است',
    endpoints: {
      students: '/api/students',
      notes: '/api/notes',
      tasks: '/api/tasks'
    }
  });
});

// مدیریت خطاها
// اگر مسیری یافت نشد
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'مسیر مورد نظر یافت نشد'
  });
});

// متغیر پورت
const PORT = process.env.PORT || 5000;

// شروع سرور
app.listen(PORT, () => {
  console.log(`سرور در حال اجرا روی پورت ${PORT} است`);
});

module.exports = app;