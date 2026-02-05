import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudentProfile } from '../api';
import Logo from './Logo';
import { LayoutDashboard, User, Compass, LogOut, Award, Share2 } from 'lucide-react';

const Dashboard = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchProfile = async () => {
    try {
      const response = await getStudentProfile(userId, token);
      setStudent(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      localStorage.removeItem('token');
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-primary flex justify-center items-center text-white text-lg">
      Loading...
    </div>
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-gradient-primary text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center flex-wrap gap-4">
          <Logo size="40px" />
          <div className="flex gap-6 flex-wrap items-center">
            <a href="/dashboard" className="hover:opacity-80 transition font-medium flex items-center gap-2">
              <LayoutDashboard size={20} /> Dashboard
            </a>
            <a href="/profile" className="hover:opacity-80 transition font-medium flex items-center gap-2">
              <User size={20} /> Profile
            </a>
            <a href="/upload-certificate" className="hover:opacity-80 transition font-medium flex items-center gap-2">
              <Award size={20} /> Certificate
            </a>
            <a href="/share-interview" className="hover:opacity-80 transition font-medium flex items-center gap-2">
              <Share2 size={20} /> Interview
            </a>
            <a href="/explore" className="hover:opacity-80 transition font-medium flex items-center gap-2">
              <Compass size={20} /> Explore
            </a>
            <button 
              onClick={handleLogout}
              className="px-5 py-2 border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary-dark transition font-semibold flex items-center gap-2"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-primary-dark via-primary-cyan to-primary-dark bg-clip-text text-transparent mb-3">Welcome back, {student?.name}!</h2>
          <p className="text-gray-600 text-lg font-medium">Share your achievements and interview experiences with the campus community</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="card p-8 bg-gradient-to-br from-cyan-50 to-blue-50 border-l-4 border-primary-cyan hover:scale-105 transform transition">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-4xl font-bold text-primary-cyan">{student?.certificates?.length || 0}</h3>
              <div className="text-5xl opacity-20">📜</div>
            </div>
            <p className="text-gray-700 font-bold text-lg">Certificates</p>
          </div>
          <div className="card p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-l-4 border-primary-dark hover:scale-105 transform transition">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-4xl font-bold text-primary-dark">{student?.interviewExperiences?.length || 0}</h3>
              <div className="text-5xl opacity-20">💼</div>
            </div>
            <p className="text-gray-700 font-bold text-lg">Interviews</p>
          </div>
          <div className="card p-8 bg-gradient-to-br from-orange-50 to-red-50 border-l-4 border-accent-orange hover:scale-105 transform transition">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-2xl font-bold text-accent-orange">{student?.department || 'N/A'}</h3>
              <div className="text-5xl opacity-20">🎓</div>
            </div>
            <p className="text-gray-700 font-bold text-lg">Department</p>
          </div>
          <div className="card p-8 bg-gradient-to-br from-cyan-50 to-teal-50 border-l-4 border-primary-cyan hover:scale-105 transform transition">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-2xl font-bold text-primary-cyan">Sem {student?.semester || 'N/A'}</h3>
              <div className="text-5xl opacity-20">📚</div>
            </div>
            <p className="text-gray-700 font-bold text-lg">Semester</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-8 bg-gradient-to-br from-white to-blue-50">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <button 
              onClick={() => navigate('/upload-certificate')}
              className="p-4 bg-gradient-button text-white rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center gap-2"
            >
              <Award size={20} /> Upload Certificate
            </button>
            <button 
              onClick={() => navigate('/share-interview')}
              className="p-4 bg-gradient-orange text-white rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center gap-2"
            >
              <Share2 size={20} /> Share Interview
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className="p-4 bg-gradient-button text-white rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center gap-2"
            >
              <User size={20} /> Edit Profile
            </button>
            <button 
              onClick={() => navigate('/explore')}
              className="p-4 bg-gradient-button text-white rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition flex items-center justify-center gap-2"
            >
              <Compass size={20} /> Explore Community
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
