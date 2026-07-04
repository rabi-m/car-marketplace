const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: [true, 'ماركة السيارة مطلوبة'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'موديل السيارة مطلوب'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'سنة الصنع مطلوبة'],
    min: 1990,
    max: 2026
  },
  price: {
    type: Number,
    required: [true, 'السعر مطلوب'],
    min: 0
  },
  mileage: {
    type: Number,
    required: [true, 'المسافة المقطوعة مطلوبة'],
    min: 0
  },
  fuelType: {
    type: String,
    required: true,
    enum: ['بنزين', 'ديزل', 'كهرباء', 'هجين']
  },
  transmission: {
    type: String,
    required: true,
    enum: ['عادي', 'أوتوماتيك', 'CVT']
  },
  color: {
    type: String,
    required: true
  },
  condition: {
    type: String,
    required: true,
    enum: ['جديد', 'مستعمل', 'مستورد']
  },
  description: {
    type: String,
    trim: true
  },
  images: [{
    type: String
  }],
  location: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['متاح', 'محجوز', 'تم البيع'],
    default: 'متاح'
  },
  featured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index للبحث
carSchema.index({ brand: 'text', model: 'text', description: 'text' });

module.exports = mongoose.model('Car', carSchema);
