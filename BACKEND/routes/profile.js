const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const auth = require('../middleware/auth');

// Get student profile
router.get('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('certificates')
      .populate('interviewExperiences');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update student profile
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, bio, department, semester, profileImage } = req.body;

    let student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    student.name = name || student.name;
    student.bio = bio || student.bio;
    student.department = department || student.department;
    student.semester = semester || student.semester;
    student.profileImage = profileImage || student.profileImage;

    await student.save();

    res.json({
      message: 'Profile updated successfully',
      student
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all students
router.get('/', auth, async (req, res) => {
  try {
    const students = await Student.find()
      .populate('certificates')
      .populate('interviewExperiences');

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
