const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');
const auth = require('../middleware/auth');

// Upload certificate
router.post('/', auth, async (req, res) => {
  try {
    const { title, issuer, issueDate, expiryDate, certificateURL, description } = req.body;

    const certificate = new Certificate({
      title,
      issuer,
      issueDate,
      expiryDate,
      certificateURL,
      description,
      student: req.userId
    });

    await certificate.save();

    res.status(201).json({
      message: 'Certificate uploaded successfully',
      certificate
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all certificates for a student
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const certificates = await Certificate.find({ student: req.params.studentId });
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get certificate by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete certificate
router.delete('/:id', auth, async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndRemove(req.params.id);
    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }
    res.json({ message: 'Certificate deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
