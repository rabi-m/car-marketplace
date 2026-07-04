import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { carAPI } from '../services/api';

const AddCar = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    fuelType: 'بنزين',
    transmission: 'أوتوماتيك',
    color: '',
    condition: 'مستعمل',
    description: '',
    location: '',
    phone: '',
    images: ['https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?w=800']
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await carAPI.create(formData);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  const brands = ['تويوتا', 'هيونداي', 'مرسيدس', 'بي إم دبليو', 'نيسان', 'كيا', 'هوندا', 'أودي', 'شيفروليه', 'فورد'];
  const fuelTypes = ['بنزين', 'ديزل', 'كهرباء', 'هجين'];
  const transmissions = ['عادي', 'أوتوماتيك', 'CVT'];
  const conditions = ['جديد', 'مستعمل', 'مستورد'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">🚗 إضافة سيارة جديدة</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Brand */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الماركة *</label>
              <select name="brand" value={formData.brand} onChange={handleChange} required
                className="w-full border rounded-lg px-3 py-2">
                <option value="">اختر الماركة</option>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الموديل *</label>
              <input type="text" name="model" value={formData.model} onChange={handleChange} required
                className="w-full border rounded-lg px-3 py-2" placeholder="مثال: كورولا" />
            </div>

            {/* Year */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">السنة *</label>
              <select name="year" value={formData.year} onChange={handleChange} required
                className="w-full border rounded-lg px-3 py-2">
                <option value="">اختر السنة</option>
                {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018].map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">السعر (ج.م) *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0"
                className="w-full border rounded-lg px-3 py-2" placeholder="450000" />
            </div>

            {/* Mileage */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">المسافة المقطوعة (كم) *</label>
              <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} required min="0"
                className="w-full border rounded-lg px-3 py-2" placeholder="25000" />
            </div>

            {/* Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">اللون *</label>
              <input type="text" name="color" value={formData.color} onChange={handleChange} required
                className="w-full border rounded-lg px-3 py-2" placeholder="أبيض" />
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">نوع الوقود *</label>
              <select name="fuelType" value={formData.fuelType} onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2">
                {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            {/* Transmission */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ناقل الحركة *</label>
              <select name="transmission" value={formData.transmission} onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2">
                {transmissions.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الحالة *</label>
              <select name="condition" value={formData.condition} onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2">
                {conditions.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الموقع *</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} required
                className="w-full border rounded-lg px-3 py-2" placeholder="القاهرة" />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف *</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required
              className="w-full border rounded-lg px-3 py-2" placeholder="01234567890" />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الوصف</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="3"
              className="w-full border rounded-lg px-3 py-2" placeholder="وصف تفصيلي للسيارة..." />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50">
              {loading ? '⏳ جاري الإضافة...' : '✅ إضافة السيارة'}
            </button>
            <button type="button" onClick={() => navigate('/')}
              className="flex-1 btn-secondary">
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCar;
