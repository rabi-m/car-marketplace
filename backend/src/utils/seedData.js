const Car = require('../models/Car');
const User = require('../models/User');

const seedData = async () => {
  try {
    // التأكد من عدم وجود بيانات
    const carCount = await Car.countDocuments();
    if (carCount > 0) {
      console.log('📦 البيانات موجودة بالفعل');
      return;
    }

    // إنشاء مستخدم تجريبي
    const seller = await User.create({
      name: 'أحمد محمد',
      email: 'ahmed@example.com',
      password: '123456',
      phone: '01234567890',
      location: 'القاهرة'
    });

    console.log('👤 تم إنشاء المستخدم التجريبي');

    // بيانات السيارات
    const cars = [
      {
        brand: 'تويوتا',
        model: 'كورولا',
        year: 2022,
        price: 450000,
        mileage: 25000,
        fuelType: 'بنزين',
        transmission: 'أوتوماتيك',
        color: 'أبيض',
        condition: 'مستعمل',
        description: 'تويوتا كورولا 2022 بحالة ممتازة، صيانة دورية في الوكالة',
        images: ['https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?w=800'],
        location: 'القاهرة',
        phone: '01234567890',
        seller: seller._id,
        featured: true
      },
      {
        brand: 'هيونداي',
        model: 'النترا',
        year: 2023,
        price: 520000,
        mileage: 15000,
        fuelType: 'بنزين',
        transmission: 'أوتوماتيك',
        color: 'رمادي',
        condition: 'مستعمل',
        description: 'هيونداي النترا 2023، فئة كاملة، بحالة الزيرو',
        images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'],
        location: 'الإسكندرية',
        phone: '01234567891',
        seller: seller._id,
        featured: true
      },
      {
        brand: 'مرسيدس',
        model: 'C200',
        year: 2021,
        price: 850000,
        mileage: 30000,
        fuelType: 'بنزين',
        transmission: 'أوتوماتيك',
        color: 'أسود',
        condition: 'مستورد',
        description: 'مرسيدس C200 مستورد ألماني، بحالة فابريكا بالكامل',
        images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'],
        location: 'الجيزة',
        phone: '01234567892',
        seller: seller._id,
        featured: true
      },
      {
        brand: 'بي إم دبليو',
        model: 'X5',
        year: 2020,
        price: 1200000,
        mileage: 40000,
        fuelType: 'ديزل',
        transmission: 'أوتوماتيك',
        color: 'أزرق',
        condition: 'مستورد',
        description: 'بي إم دبليو X5 ديزل، قوة واقتصاد في الوقود',
        images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'],
        location: 'القاهرة',
        phone: '01234567893',
        seller: seller._id
      },
      {
        brand: 'نيسان',
        model: 'سنترا',
        year: 2023,
        price: 380000,
        mileage: 10000,
        fuelType: 'بنزين',
        transmission: 'أوتوماتيك',
        color: 'أحمر',
        condition: 'جديد',
        description: 'نيسان سنترا 2023 زيرو كيلو، مع ضمان الوكالة',
        images: ['https://images.unsplash.com/photo-1542362567-b07e54358753?w=800'],
        location: 'طنطا',
        phone: '01234567894',
        seller: seller._id
      },
      {
        brand: 'كيا',
        model: 'سبورتاج',
        year: 2022,
        price: 650000,
        mileage: 20000,
        fuelType: 'بنزين',
        transmission: 'أوتوماتيك',
        color: 'فضي',
        condition: 'مستعمل',
        description: 'كيا سبورتاج 2022، دفع رباعي، فئة كاملة',
        images: ['https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800'],
        location: 'المنصورة',
        phone: '01234567895',
        seller: seller._id,
        featured: true
      }
    ];

    await Car.insertMany(cars);
    console.log(`🚗 تم إضافة ${cars.length} سيارة تجريبية`);

  } catch (error) {
    console.error('❌ Seed Error:', error.message);
  }
};

module.exports = seedData;
