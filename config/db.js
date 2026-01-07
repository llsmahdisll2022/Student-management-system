// اتصال به پایگاه داده MongoDB
const mongoose = require('mongoose');

// تابع برای اتصال به پایگاه داده
const connectDB = async () => {
  try {
    // آدرس پیش‌فرض MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/student_management', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`اتصال موفق به MongoDB: ${conn.connection.host}`);
  } catch (error) {
    console.error('خطا در اتصال به MongoDB:', error.message);
    process.exit(1); // خروج از برنامه در صورت بروز خطا
  }
};

module.exports = connectDB;