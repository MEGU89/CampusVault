import React, { useState, useEffect } from 'react';
import { getAllStudents, getAllInterviewExperiences, likeInterviewExperience } from '../api';
import { Briefcase, Users, ThumbsUp, MapPin } from 'lucide-react';

const Explore = () => {
  const [students, setStudents] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('interviews');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchData = async () => {
    try {
      const [studentsRes, interviewsRes] = await Promise.all([
        getAllStudents(token),
        getAllInterviewExperiences(token)
      ]);
      setStudents(studentsRes.data);
      setInterviews(interviewsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id) => {
    try {
      const response = await likeInterviewExperience(id, token);
      setInterviews(interviews.map(interview =>
        interview._id === id ? response.data.experience : interview
      ));
    } catch (error) {
      console.error('Error liking interview:', error);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-xl text-primary-dark font-semibold">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-12 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-3">
            <MapPin size={40} className="text-primary-dark" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-dark to-primary-cyan bg-clip-text text-transparent">Explore Campus</h1>
          </div>
          <p className="text-gray-600 text-lg font-medium">Discover certificates and interview experiences from the community</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab('interviews')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'interviews'
                ? 'bg-gradient-primary text-white shadow-lg'
                : 'bg-white text-primary-dark border-2 border-primary-dark hover:bg-primary-dark hover:text-white'
            }`}
          >
            <Briefcase size={20} /> Interview Experiences ({interviews.length})
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'students'
                ? 'bg-gradient-primary text-white shadow-lg'
                : 'bg-white text-primary-dark border-2 border-primary-dark hover:bg-primary-dark hover:text-white'
            }`}
          >
            <Users size={20} /> Students ({students.length})
          </button>
        </div>

        {/* Interviews Tab */}
        {activeTab === 'interviews' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interviews.map(interview => (
              <div key={interview._id} className="card p-6 bg-gradient-to-br from-white to-blue-50 hover:shadow-xl transition-all hover:scale-105">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-primary-dark">{interview.companyName}</h3>
                    <p className="text-primary-cyan font-bold">{interview.position}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    interview.outcome === 'Selected' ? 'bg-green-100 text-green-700 badge-success' :
                    interview.outcome === 'Rejected' ? 'bg-red-100 text-red-700 badge-error' :
                    'bg-yellow-100 text-yellow-700 badge-warning'
                  }`}>
                    {interview.outcome}
                  </span>
                </div>

                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <p>
                    <span className="font-bold">Difficulty:</span>
                    <span className={`ml-2 font-bold ${
                      interview.difficulty === 'Easy' ? 'text-green-600' :
                      interview.difficulty === 'Hard' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {interview.difficulty}
                    </span>
                  </p>
                  <p><span className="font-bold">Rounds:</span> {interview.rounds}</p>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-3 font-medium">{interview.description}</p>

                {interview.tips && (
                  <p className="text-sm bg-blue-50 p-3 rounded mb-4 text-blue-700 font-medium border-l-4 border-blue-400">
                    <span className="font-bold">Tip:</span> {interview.tips.substring(0, 80)}...
                  </p>
                )}

                <div className="space-y-2">
                  <button
                    onClick={() => handleLike(interview._id)}
                    className="w-full bg-gradient-button text-white py-2 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <ThumbsUp size={18} /> Like ({interview.likes || 0})
                  </button>
                  <p className="text-xs text-gray-500 text-center font-medium">
                    By {interview.student?.name} • {new Date(interview.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {students.map(student => (
              <div key={student._id} className="card p-6 bg-gradient-to-br from-white to-cyan-50 hover:shadow-xl transition-all hover:scale-105 text-center">
                {student.profileImage && (
                  <img src={student.profileImage} alt={student.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-primary-cyan shadow-lg" />
                )}
                {!student.profileImage && (
                  <div className="w-20 h-20 bg-gradient-button rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg">
                    {student.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                
                <h3 className="text-xl font-bold text-primary-dark mb-1">{student.name}</h3>
                <p className="text-primary-cyan font-bold text-sm mb-2">{student.email}</p>
                <p className="text-gray-600 text-sm font-medium mb-1">{student.department || 'Department Not Specified'}</p>
                <p className="text-gray-500 text-sm mb-3 font-medium">Semester {student.semester}</p>
                
                {student.bio && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 italic">{student.bio}</p>
                )}

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl mb-4 border border-primary-cyan/20">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-white rounded-lg p-2">
                      <p className="text-gray-500 text-xs font-bold">Certificates</p>
                      <p className="text-2xl font-bold text-primary-dark">{student.certificates?.length || 0}</p>
                    </div>
                    <div className="bg-white rounded-lg p-2">
                      <p className="text-gray-500 text-xs font-bold">Interviews</p>
                      <p className="text-2xl font-bold text-primary-dark">{student.interviewExperiences?.length || 0}</p>
                    </div>
                  </div>
                </div>

                <button
                  className="w-full bg-gradient-button text-white py-2 rounded-xl font-bold hover:shadow-lg transition-all"
                  disabled
                >
                  View Profile
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Empty States */}
        {activeTab === 'interviews' && interviews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No interviews shared yet. Be the first!</p>
          </div>
        )}

        {activeTab === 'students' && students.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No students found. Check back later! 👀</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
