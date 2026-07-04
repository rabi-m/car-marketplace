import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CarCard = ({ car, onDelete }) => {
  const { user } = useAuth();
  const isOwner = user && car.seller?._id === user.id;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ar-EG').format(price) + ' ج.م';
  };

  return (
    <div className="card">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img 
          src={car.images?.[0] || 'https://via.placeholder.com/400x300?text=No+Image'} 
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
        />
        {car.featured && (
          <span className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded">
            ⭐ مميز
          </span>
        )}
        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded ${
          car.condition === 'جديد' ? 'bg-green-500 text-white' :
          car.condition === 'مستعمل' ? 'bg-blue-500 text-white' :
          'bg-purple-500 text-white'
        }`}>
          {car.condition}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{car.brand} {car.model}</h3>
          <span className="text-primary font-bold text-lg">{formatPrice(car.price)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
          <span>📅 {car.year}</span>
          <span>⛽ {car.fuelType}</span>
          <span>🛣️ {car.mileage?.toLocaleString('ar-EG')} كم</span>
          <span>⚙️ {car.transmission}</span>
        </div>

        <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
          <span>📍 {car.location}</span>
          <span>👁️ {car.views} مشاهدة</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link 
            to={`/car/${car._id}`}
            className="flex-1 btn-primary text-center text-sm"
          >
            التفاصيل
          </Link>
          {isOwner && onDelete && (
            <button 
              onClick={() => onDelete(car._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm transition"
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarCard;
