import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { carAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCar();
  }, [id]);

  const fetchCar = async () => {
    try {
      const res = await carAPI.getById(id);
      setCar(res.data.data);
    } catch (err) {
      setError('السيارة غير موجودة');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('هل أنت متأكد من حذف هذه السيارة؟')) return;
    try {
      await carAPI.delete(id);
      navigate('/');
    } catch (err) {
      alert('حدث خطأ في الحذف');
    }
  };

  const formatPrice = (price) => new Intl.NumberFormat('ar-EG').format(price) + ' ج.م';

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-6xl mb-4">😕</p>
        <p className="text-xl text-gray-600">{error}</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          العودة للرئيسية
        </button>
      </div>
    );
  }

  const isOwner = user && car.seller?._id === user.id;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="btn-secondary mb-6 flex items-center gap-2"
        >
          ← رجوع
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src={car.images?.[0] || 'https://via.placeholder.com/600x400?text=No+Image'}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {car.brand} {car.model} {car.year}
              </h1>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                car.condition === 'جديد' ? 'bg-green-100 text-green-800' :
                car.condition === 'مستعمل' ? 'bg-blue-100 text-blue-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {car.condition}
              </span>
            </div>

            <div className="text-4xl font-bold text-primary">
              {formatPrice(car.price)}
            </div>

            <div className="grid grid-cols-2 gap-4 bg-white rounded-lg p-4 shadow">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="text-sm text-gray-500">السنة</p>
                  <p className="font-bold">{car.year}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🛣️</span>
                <div>
                  <p className="text-sm text-gray-500">المسافة</p>
                  <p className="font-bold">{car.mileage?.toLocaleString('ar-EG')} كم</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⛽</span>
                <div>
                  <p className="text-sm text-gray-500">الوقود</p>
                  <p className="font-bold">{car.fuelType}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚙️</span>
                <div>
                  <p className="text-sm text-gray-500">الناقل</p>
                  <p className="font-bold">{car.transmission}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                <div>
                  <p className="text-sm text-gray-500">اللون</p>
                  <p className="font-bold">{car.color}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">👁️</span>
                <div>
                  <p className="text-sm text-gray-500">المشاهدات</p>
                  <p className="font-bold">{car.views}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="bg-white rounded-lg p-4 shadow">
                <h3 className="font-bold text-lg mb-2">📝 الوصف</h3>
                <p className="text-gray-600 leading-relaxed">{car.description}</p>
              </div>
            )}

            {/* Seller Info */}
            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-bold text-lg mb-3">👤 معلومات البائع</h3>
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <span>👤</span> {car.seller?.name}
                </p>
                <p className="flex items-center gap-2">
                  <span>📍</span> {car.location}
                </p>
                <a 
                  href={`tel:${car.phone}`}
                  className="btn-primary w-full text-center block mt-3 flex items-center justify-center gap-2"
                >
                  📞 اتصل الآن: {car.phone}
                </a>
              </div>
            </div>

            {/* Owner Actions */}
            {isOwner && (
              <div className="flex gap-3">
                <button
                  onClick={() => navigate(`/edit-car/${car._id}`)}
                  className="flex-1 btn-secondary"
                >
                  ✏️ تعديل
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition"
                >
                  🗑️ حذف
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
