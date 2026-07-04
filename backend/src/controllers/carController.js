const Car = require('../models/Car');

// ✅ جلب كل السيارات مع فلترة
exports.getAllCars = async (req, res) => {
  try {
    const { brand, minPrice, maxPrice, year, fuelType, condition, search } = req.query;
    
    let query = { status: 'متاح' };
    
    if (brand) query.brand = new RegExp(brand, 'i');
    if (year) query.year = parseInt(year);
    if (fuelType) query.fuelType = fuelType;
    if (condition) query.condition = condition;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }

    const cars = await Car.find(query)
      .populate('seller', 'name phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: cars.length,
      data: cars
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ جلب سيارة واحدة
exports.getCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate('seller', 'name phone location');
    
    if (!car) {
      return res.status(404).json({ message: 'السيارة غير موجودة' });
    }

    // زيادة عدد المشاهدات
    car.views += 1;
    await car.save();

    res.json({
      success: true,
      data: car
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ إضافة سيارة جديدة
exports.createCar = async (req, res) => {
  try {
    req.body.seller = req.user.id;
    const car = await Car.create(req.body);
    
    res.status(201).json({
      success: true,
      data: car
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ تحديث سيارة
exports.updateCar = async (req, res) => {
  try {
    let car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'السيارة غير موجودة' });
    }

    // التأكد إن المستخدم هو صاحب السيارة
    if (car.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'غير مصرح بتعديل هذه السيارة' });
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: car
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ حذف سيارة
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    
    if (!car) {
      return res.status(404).json({ message: 'السيارة غير موجودة' });
    }

    if (car.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'غير مصرح بحذف هذه السيارة' });
    }

    await car.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف السيارة بنجاح'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ السيارات المميزة
exports.getFeaturedCars = async (req, res) => {
  try {
    const cars = await Car.find({ featured: true, status: 'متاح' })
      .populate('seller', 'name')
      .limit(6);
    
    res.json({
      success: true,
      data: cars
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ سياراتي (للبائع)
exports.getMyCars = async (req, res) => {
  try {
    const cars = await Car.find({ seller: req.user.id }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: cars
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
