import React, { useState } from 'react';

const SearchFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    search: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    year: '',
    fuelType: '',
    condition: ''
  });

  const brands = ['تويوتا', 'هيونداي', 'مرسيدس', 'بي إم دبليو', 'نيسان', 'كيا', 'هوندا', 'أودي'];
  const fuelTypes = ['بنزين', 'ديزل', 'كهرباء', 'هجين'];
  const conditions = ['جديد', 'مستعمل', 'مستورد'];

  const handleChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleReset = () => {
    const empty = { search: '', brand: '', minPrice: '', maxPrice: '', year: '', fuelType: '', condition: '' };
    setFilters(empty);
    onFilter(empty);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">🔍 بحث</label>
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="ابحث عن سيارة..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">🏭 الماركة</label>
          <select
            name="brand"
            value={filters.brand}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary"
          >
            <option value="">كل الماركات</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">💰 السعر من</label>
          <input
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleChange}
            placeholder="أقل سعر"
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">💰 السعر إلى</label>
          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleChange}
            placeholder="أعلى سعر"
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />
        </div>

        {/* Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">📅 السنة</label>
          <select
            name="year"
            value={filters.year}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="">كل السنوات</option>
            {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Fuel Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">⛽ نوع الوقود</label>
          <select
            name="fuelType"
            value={filters.fuelType}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="">كل الأنواع</option>
            {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">🔧 الحالة</label>
          <select
            name="condition"
            value={filters.condition}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="">كل الحالات</option>
            {conditions.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          <button
            onClick={handleReset}
            className="w-full btn-secondary"
          >
            🔄 مسح الفلاتر
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
