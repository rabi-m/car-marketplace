import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 space-x-reverse">
            <span className="text-3xl">🚗</span>
            <span className="text-xl font-bold text-primary">سوق السيارات</span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link to="/" className="text-gray-700 hover:text-primary transition">الرئيسية</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/add-car" className="btn-primary text-sm">+ إضافة سيارة</Link>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <span className="text-gray-600">👤 {user?.name}</span>
                  <button onClick={handleLogout} className="text-red-500 hover:text-red-700 transition">
                    خروج
                  </button>
                </div>
              </>
            ) : (
              <div className="space-x-2 space-x-reverse">
                <Link to="/login" className="btn-secondary text-sm">دخول</Link>
                <Link to="/register" className="btn-primary text-sm">تسجيل</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
