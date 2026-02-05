const mongoose = require('mongoose');

const InterviewExperienceSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  rounds: {
    type: Number,
    default: 1
  },
  description: {
    type: String,
    required: true
  },
  outcome: {
    type: String,
    enum: ['Selected', 'Rejected', 'Pending'],
    default: 'Pending'
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  tips: {
    type: String,
    default: ''
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  likes: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('InterviewExperience', InterviewExperienceSchema);
