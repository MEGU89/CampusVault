import React, { useState, useEffect } from 'react';
import { getStudentProfile, updateStudentProfile } from '../api';
import { User, Save, AlertCircle, CheckCircle } from 'lucide-react';

const Profile = () => {
  const [student, setStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    department: '',
    semester: 1,
    profileImage: ''
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, token]);

  const fetchProfile = async () => {
    try {
      const response = await getStudentProfile(userId, token);
      setStudent(response.data);
      setFormData({
        name: response.data.name,
        bio: response.data.bio,
        department: response.data.department,
        semester: response.data.semester,
        profileImage: response.data.profileImage || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      setMessage('Error loading profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setMessage('');

    try {
      await updateStudentProfile(userId, formData, token);
      setMessage('Profile updated successfully');
      fetchProfile();
    } catch (error) {
      setMessage('Error updating profile');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center">
      <p className="text-lg text-gray-700">Loading...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-3">
            <User size={40} className="text-primary-dark" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-dark to-primary-cyan bg-clip-text text-transparent">Student Profile</h1>
          </div>
          <p className="text-gray-600 text-lg font-medium">{student?.email}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="card p-8 bg-gradient-to-br from-white to-blue-50">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>

              <div>
                <label className="label">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g., Computer Science"
                  className="input-field"
                />
              </div>

              <div>
                <label className="label">Semester</label>
                <select name="semester" value={formData.semester} onChange={handleChange} className="input-field">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>{sem}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself"
                  rows="4"
                  className="input-field"
                />
              </div>

              <div>
                <label className="label">Profile Image URL</label>
                <input
                  type="url"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleChange}
                  placeholder="Enter image URL"
                  className="input-field"
                />
              </div>

              {message && (
                <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${message.includes('Error') ? 'bg-red-100 text-red-700 border-l-4 border-red-700' : 'bg-green-100 text-green-700 border-l-4 border-green-700'}`}>
                  {message.includes('Error') ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
                  {message}
                </div>
              )}

              <button 
                type="submit" 
                disabled={updating}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                <Save size={20} /> {updating ? 'Updating...' : 'Save Changes'}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="card p-8 bg-gradient-to-br from-white to-cyan-50">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Information</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Email:</span>
                <span className="text-gray-600">{student?.email}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Certificates:</span>
                <span className="text-gray-600">{student?.certificates?.length || 0}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Interview Experiences:</span>
                <span className="text-gray-600">{student?.interviewExperiences?.length || 0}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-700 font-semibold">Member Since:</span>
                <span className="text-gray-600">{new Date(student?.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
