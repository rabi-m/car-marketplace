import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', location: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.register(formData);
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'حدث خطأ في التسجيل');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
      <div className="max-w-md w-full px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">📝 إنشاء حساب</h1>
          <p className="text-gray-500 text-center mb-6">انضم إلينا اليوم!</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
              <input type="text" required value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border rounded-lg px-3 py-2" placeholder="محمد أحمد" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
              <input type="email" required value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full border rounded-lg px-3 py-2" placeholder="example@email.com" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
              <input type="password" required minLength="6" value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full border rounded-lg px-3 py-2" placeholder="6 أحرف على الأقل" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
              <input type="tel" required value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full border rounded-lg px-3 py-2" placeholder="01234567890" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الموقع</label>
              <input type="text" value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="w-full border rounded-lg px-3 py-2" placeholder="القاهرة" />
            </div>

            <button type="submit" disabled={loading}
              className="w-full btn-primary disabled:opacity-50">
              {loading ? '⏳ جاري التسجيل...' : 'إنشاء حساب'}
            </button>
          </form>

          <p className="text-center mt-4 text-gray-600">
            لديك حساب بالفعل؟ <Link to="/login" className="text-primary hover:underline">سجل دخول</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
