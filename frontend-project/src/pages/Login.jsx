import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotData, setForgotData] = useState({ email: '', newPassword: '', confirmPassword: '' });
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const { toasts, showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/users/login', formData);
      if (res.data.success) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('username', res.data.user.username);
        window.dispatchEvent(new Event('auth-change'));
        showToast('Login successful!', 'success');
        navigate('/passengers', { replace: true });
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid username or password';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess(false);

    if (forgotData.newPassword !== forgotData.confirmPassword) {
      setForgotError('Passwords do not match');
      return;
    }

    if (forgotData.newPassword.length < 6) {
      setForgotError('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await API.post('/users/forgot-password', {
        email: forgotData.email,
        newPassword: forgotData.newPassword
      });

      if (res.data.success) {
        setForgotSuccess(true);
        showToast('Password reset successfully!', 'success');
        setTimeout(() => {
          setShowForgotPassword(false);
          setForgotData({ email: '', newPassword: '', confirmPassword: '' });
          setForgotSuccess(false);
        }, 1500);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to reset password';
      setForgotError(msg);
      showToast(msg, 'error');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4">
      <div className="card w-full max-w-md border border-gray-100 shadow-xl rounded-2xl p-8 bg-white transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-blue-600">Login</h2>
        <p className="text-gray-500 text-center mb-6 text-sm">Welcome back to BTBS</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">Username</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="Enter your username"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-700">Password</label>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-200 flex justify-center items-center transform active:scale-[0.98]">
            Login
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShowForgotPassword(true)}
            className="text-sm text-blue-600 hover:underline font-semibold transition-colors"
          >
            Forgot Password?
          </button>
        </div>
        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline font-bold transition-colors">
            Register
          </Link>
        </p>
      </div>

      {showForgotPassword && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-4">
          <div className="card w-full max-w-md border border-gray-100 shadow-2xl rounded-2xl p-8 bg-white">
            <h2 className="text-2xl font-extrabold mb-2 text-center text-indigo-600">Reset Password</h2>
            <p className="text-gray-500 text-center mb-6 text-sm">Enter your email and new password</p>

            {forgotError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 border border-red-100 text-center font-medium">
                {forgotError}
              </div>
            )}

            {forgotSuccess && (
              <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm mb-4 border border-green-100 text-center font-semibold">
                Password reset successfully!
              </div>
            )}

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  required
                  value={forgotData.email}
                  onChange={(e) => setForgotData({ ...forgotData, email: e.target.value })}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">New Password</label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  required
                  value={forgotData.newPassword}
                  onChange={(e) => setForgotData({ ...forgotData, newPassword: e.target.value })}
                  placeholder="Min. 6 characters"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Confirm Password</label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  required
                  value={forgotData.confirmPassword}
                  onChange={(e) => setForgotData({ ...forgotData, confirmPassword: e.target.value })}
                  placeholder="Repeat your password"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all duration-200 flex justify-center items-center transform active:scale-[0.98]"
              >
                Reset Password
              </button>
            </form>

            <button
              onClick={() => {
                setShowForgotPassword(false);
                setForgotError('');
                setForgotSuccess(false);
                setForgotData({ email: '', newPassword: '', confirmPassword: '' });
              }}
              className="w-full mt-4 bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-xl hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default Login;