const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    default: ''
  },
  department: {
    type: String,
    default: ''
  },
  semester: {
    type: Number,
    default: 1
  },
  profileImage: {
    type: String,
    default: null
  },
  certificates: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Certificate'
  }],
  interviewExperiences: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InterviewExperience'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Student', StudentSchema);
