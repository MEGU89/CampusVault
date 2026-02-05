import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

export const registerStudent = (data) => {
  return axios.post(`${API_URL}/auth/register`, data);
};

export const loginStudent = (data) => {
  return axios.post(`${API_URL}/auth/login`, data);
};

export const getStudentProfile = (id, token) => {
  return axios.get(`${API_URL}/profile/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const updateStudentProfile = (id, data, token) => {
  return axios.put(`${API_URL}/profile/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getAllStudents = (token) => {
  return axios.get(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const uploadCertificate = (data, token) => {
  return axios.post(`${API_URL}/certificates`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getCertificates = (studentId, token) => {
  return axios.get(`${API_URL}/certificates/student/${studentId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const deleteCertificate = (id, token) => {
  return axios.delete(`${API_URL}/certificates/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const shareInterviewExperience = (data, token) => {
  return axios.post(`${API_URL}/interviews`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getAllInterviewExperiences = (token) => {
  return axios.get(`${API_URL}/interviews`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const getStudentInterviewExperiences = (studentId, token) => {
  return axios.get(`${API_URL}/interviews/student/${studentId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const likeInterviewExperience = (id, token) => {
  return axios.put(`${API_URL}/interviews/${id}/like`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const deleteInterviewExperience = (id, token) => {
  return axios.delete(`${API_URL}/interviews/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};
