import React, { useState, useEffect } from 'react';
import { carAPI } from '../services/api';
import CarCard from '../components/CarCard';
import SearchFilter from '../components/SearchFilter';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeaturedCars();
    fetchCars();
  }, []);

  const fetchFeaturedCars = async () => {
    try {
      const res = await carAPI.getFeatured();
      setFeaturedCars(res.data.data);
    } catch (err) {
      console.error('Featured cars error:', err);
    }
  };

  const fetchCars = async (filters = {}) => {
    try {
      setLoading(true);
      const params = {};
      Object.keys(filters).forEach(key => {
        if (filters[key]) params[key] = filters[key];
      });
      const res = await carAPI.getAll(params);
      setCars(res.data.data);
      setError('');
    } catch (err) {
      setError('حدث خطأ في تحميل السيارات');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (filters) => {
    fetchCars(filters);
  };

  if (loading && cars.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">🚗 سوق السيارات</h1>
          <p className="text-xl opacity-90">اعثر على سيارتك المثالية بأفضل الأسعار</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Cars */}
        {featuredCars.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              ⭐ سيارات مميزة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCars.map(car => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          </div>
        )}

        {/* Search & Filter */}
        <SearchFilter onFilter={handleFilter} />

        {/* All Cars */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            🚙 كل السيارات ({cars.length})
          </h2>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {cars.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-xl">لا توجد سيارات مطابقة للبحث</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map(car => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
