const express = require('express');
const router = express.Router();
const InterviewExperience = require('../models/InterviewExperience');
const auth = require('../middleware/auth');

// Create interview experience
router.post('/', auth, async (req, res) => {
  try {
    const { companyName, position, date, rounds, description, outcome, difficulty, tips } = req.body;

    const experience = new InterviewExperience({
      companyName,
      position,
      date,
      rounds,
      description,
      outcome,
      difficulty,
      tips,
      student: req.userId
    });

    await experience.save();

    res.status(201).json({
      message: 'Interview experience shared successfully',
      experience
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all interview experiences
router.get('/', auth, async (req, res) => {
  try {
    const experiences = await InterviewExperience.find()
      .populate('student', 'name email profileImage')
      .sort({ createdAt: -1 });

    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get experiences by student
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const experiences = await InterviewExperience.find({ student: req.params.studentId })
      .populate('student', 'name email profileImage');

    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Like interview experience
router.put('/:id/like', auth, async (req, res) => {
  try {
    const experience = await InterviewExperience.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    res.json({ message: 'Liked successfully', experience });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete interview experience
router.delete('/:id', auth, async (req, res) => {
  try {
    const experience = await InterviewExperience.findByIdAndRemove(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
