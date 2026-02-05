import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadCertificate } from '../api';
import { Award, AlertCircle, CheckCircle } from 'lucide-react';

const UploadCertificate = () => {
  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    certificateURL: '',
    description: ''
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
      await uploadCertificate(formData, token);
      setMessage('Certificate uploaded successfully!');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error uploading certificate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex justify-center items-center p-5 py-12">
      <div className="card p-10 w-full max-w-2xl backdrop-blur-xl border-2 border-white/30">
        <div className="flex items-center justify-center gap-3 mb-2 animate-slide-in">
          <Award size={32} className="text-primary-dark" />
          <h1 className="text-3xl font-bold text-primary-dark text-center">Upload Certificate</h1>
        </div>
        <p className="text-gray-600 text-center mb-8 font-medium">Share your certifications and achievements with the community</p>

        {message && (
          <div className={`p-4 rounded-lg mb-6 text-sm flex items-center gap-2 ${message.includes('Error') ? 'bg-red-100 text-red-700 border-l-4 border-red-700' : 'bg-green-100 text-green-700 border-l-4 border-green-700'}`}>
            {message.includes('Error') ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Certificate Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., AWS Solutions Architect Associate"
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Issuing Organization</label>
            <input
              type="text"
              name="issuer"
              value={formData.issuer}
              onChange={handleChange}
              required
              placeholder="e.g., Amazon Web Services"
              className="input-field"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="label">Issue Date</label>
              <input
                type="date"
                name="issueDate"
                value={formData.issueDate}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>

            <div>
              <label className="label">Expiry Date (Optional)</label>
              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="label">Certificate URL</label>
            <input
              type="url"
              name="certificateURL"
              value={formData.certificateURL}
              onChange={handleChange}
              required
              placeholder="Link to certificate or proof"
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add details about this certificate"
              rows="4"
              className="input-field"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? 'Uploading...' : 'Upload Certificate'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadCertificate;
