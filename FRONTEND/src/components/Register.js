import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerStudent } from '../api';
import Logo from './Logo';
import { Mail, Lock, User, AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await registerStudent({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userId', response.data.student.id);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex flex-col md:flex-row justify-center items-center p-4 md:p-6 lg:p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-cyan/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-cyan/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
      {/* Left Section - Info (Hidden on mobile, visible on md and up) */}
      <div className="hidden md:flex flex-col justify-center items-center md:w-1/2 lg:w-1/2 text-white mb-8 md:mb-0 relative z-10">
        <div className="mb-8 md:mb-12">
          <Logo withText={true} />
        </div>
        <div className="space-y-4 md:space-y-5 max-w-xs md:max-w-sm mt-6">
          <div className="flex items-center gap-3 group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-cyan/30 to-blue-400/30 rounded-full flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
              <CheckCircle size={24} className="text-primary-cyan" />
            </div>
            <p className="text-base md:text-lg font-semibold">Share your achievements</p>
          </div>
          <div className="flex items-center gap-3 group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-cyan/30 to-blue-400/30 rounded-full flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
              <CheckCircle size={24} className="text-primary-cyan" />
            </div>
            <p className="text-base md:text-lg font-semibold">Learn from experiences</p>
          </div>
          <div className="flex items-center gap-3 group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-cyan/30 to-blue-400/30 rounded-full flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
              <CheckCircle size={24} className="text-primary-cyan" />
            </div>
            <p className="text-base md:text-lg font-semibold">Connect with students</p>
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full md:w-1/2 lg:w-1/2 flex justify-center px-0 md:px-4 lg:px-8 relative z-10">
        <div className="card p-6 md:p-8 lg:p-12 w-full max-w-sm md:max-w-md backdrop-blur-2xl bg-white/10 border-2 border-white/40 shadow-2xl rounded-3xl md:rounded-4xl hover:border-white/60 transition-all duration-500 hover:shadow-3xl">
          {/* Mobile Logo (visible only on mobile) */}
          <div className="md:hidden text-center mb-6 animate-float">
            <Logo size="50px" />
          </div>

          <div className="text-center mb-4 md:mb-6 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-white via-primary-cyan to-white bg-clip-text text-transparent mb-2 md:mb-3 leading-tight">Create Account</h2>
            <p className="text-white/70 font-semibold text-sm md:text-base">Join our learning community and grow together</p>
          </div>

          {error && (
            <div className="mb-4 md:mb-6 p-3 md:p-4 bg-red-500/20 text-red-200 rounded-lg md:rounded-xl border-2 border-red-500/40 text-xs md:text-sm flex items-start gap-2 md:gap-3 backdrop-blur-sm">
              <AlertCircle size={18} className="flex-shrink-0 mt-0.5" /> 
              <span className="font-semibold">{error}</span>
            </div>
          )}

          {message && (
            <div className="mb-4 md:mb-6 p-3 md:p-4 bg-green-500/20 text-green-200 rounded-lg md:rounded-xl border-2 border-green-500/40 text-xs md:text-sm flex items-start gap-2 md:gap-3 backdrop-blur-sm">
              <CheckCircle size={18} className="flex-shrink-0 mt-0.5" /> 
              <span className="font-semibold">{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            {/* Full Name */}
            <div>
              <label className="label text-white font-bold mb-2 text-xs md:text-sm lg:text-base">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3 md:left-4 top-3.5 md:top-4 text-primary-cyan flex-shrink-0 pointer-events-none" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full pl-11 md:pl-14 pr-3 md:pr-4 py-3 md:py-3.5 bg-white/40 md:bg-white/50 border-2 border-white/60 md:border-cyan-400 text-gray-900 md:text-gray-900 text-sm md:text-base placeholder-gray-600 md:placeholder-gray-600 rounded-xl transition-all duration-300 focus:bg-white/60 md:focus:bg-white/60 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:shadow-lg focus:shadow-cyan-400/30 font-semibold"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="label text-white font-bold mb-2 text-xs md:text-sm lg:text-base">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 md:left-4 top-3.5 md:top-4 text-primary-cyan flex-shrink-0 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full pl-11 md:pl-14 pr-3 md:pr-4 py-3 md:py-3.5 bg-white/40 md:bg-white/50 border-2 border-white/60 md:border-cyan-400 text-gray-900 md:text-gray-900 text-sm md:text-base placeholder-gray-600 md:placeholder-gray-600 rounded-xl transition-all duration-300 focus:bg-white/60 md:focus:bg-white/60 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:shadow-lg focus:shadow-cyan-400/30 font-semibold"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="label text-white font-bold mb-2 text-xs md:text-sm lg:text-base">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 md:left-4 top-3.5 md:top-4 text-primary-cyan flex-shrink-0 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 md:pl-14 pr-11 md:pr-14 py-3 md:py-3.5 bg-white/40 md:bg-white/50 border-2 border-white/60 md:border-cyan-400 text-gray-900 md:text-gray-900 text-sm md:text-base placeholder-gray-600 md:placeholder-gray-600 rounded-xl transition-all duration-300 focus:bg-white/60 md:focus:bg-white/60 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:shadow-lg focus:shadow-cyan-400/30 font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 md:right-4 top-3.5 md:top-4 text-primary-cyan hover:text-white transition-colors flex-shrink-0 pointer-events-auto"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="label text-white font-bold mb-2 text-xs md:text-sm lg:text-base">Confirm Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 md:left-4 top-3.5 md:top-4 text-primary-cyan flex-shrink-0 pointer-events-none" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 md:pl-14 pr-11 md:pr-14 py-3 md:py-3.5 bg-white/40 md:bg-white/50 border-2 border-white/60 md:border-cyan-400 text-gray-900 md:text-gray-900 text-sm md:text-base placeholder-gray-600 md:placeholder-gray-600 rounded-xl transition-all duration-300 focus:bg-white/60 md:focus:bg-white/60 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:shadow-lg focus:shadow-cyan-400/30 font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 md:right-4 top-3.5 md:top-4 text-primary-cyan hover:text-white transition-colors flex-shrink-0 pointer-events-auto"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full mt-8 md:mt-10 bg-gradient-to-r from-primary-dark via-primary-cyan to-primary-cyan text-white font-black py-3 md:py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary-cyan/50 hover:scale-105 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:translate-y-0 text-base md:text-lg relative overflow-hidden group"
            >
              <span className="relative z-10">{loading ? 'Creating Account...' : 'Create Account'}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>

          <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-white/20">
            <p className="text-center text-white/80 font-semibold text-xs md:text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-cyan font-black hover:text-white hover:scale-110 transition-all duration-300 underline">
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
