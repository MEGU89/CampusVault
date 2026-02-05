import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { shareInterviewExperience } from '../api';
import { Briefcase, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const ShareInterview = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    position: '',
    date: '',
    rounds: 1,
    description: '',
    outcome: 'Pending',
    difficulty: 'Medium',
    tips: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await shareInterviewExperience(formData, token);
      setMessage('Interview experience shared successfully!');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error sharing interview');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex justify-center items-center p-5 py-12">
      <div className="card p-10 w-full max-w-2xl backdrop-blur-xl border-2 border-white/30">
        <div className="flex items-center justify-center gap-3 mb-2 animate-slide-in">
          <Briefcase size={32} className="text-primary-dark" />
          <h1 className="text-3xl font-bold text-primary-dark text-center">Share Your Interview Experience</h1>
        </div>
        <p className="text-gray-600 text-center mb-8 font-medium">Help other students by sharing your interview experiences</p>

        {message && (
          <div className={`p-4 rounded-lg mb-6 text-sm ${message.includes('Error') ? 'bg-red-100 text-red-700 border-l-4 border-red-700' : 'bg-green-100 text-green-700 border-l-4 border-green-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="label">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                required
                placeholder="e.g., Google, Microsoft"
                className="input-field"
              />
            </div>

            <div>
              <label className="label">Position Applied For</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
                placeholder="e.g., Software Engineer, Internship"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="label">Interview Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>

            <div>
              <label className="label">Number of Rounds</label>
              <input
                type="number"
                name="rounds"
                value={formData.rounds}
                onChange={handleChange}
                min="1"
                max="10"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="label">Outcome</label>
              <select name="outcome" value={formData.outcome} onChange={handleChange} className="input-field">
                <option value="Selected">
                  <CheckCircle size={16} className="inline mr-2" /> Selected
                </option>
                <option value="Rejected">
                  <AlertCircle size={16} className="inline mr-2" /> Rejected
                </option>
                <option value="Pending">
                  <Clock size={16} className="inline mr-2" /> Pending
                </option>
              </select>
            </div>

            <div>
              <label className="label">Difficulty Level</label>
              <select name="difficulty" value={formData.difficulty} onChange={handleChange} className="input-field">
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">Interview Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe your interview experience, questions asked, format, etc."
              rows="5"
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Tips & Advice for Future Candidates</label>
            <textarea
              name="tips"
              value={formData.tips}
              onChange={handleChange}
              placeholder="Share tips, topics to prepare, important concepts, etc."
              rows="4"
              className="input-field"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? 'Sharing...' : 'Share Experience'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ShareInterview;
