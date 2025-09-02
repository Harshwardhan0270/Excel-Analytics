const express = require('express');
const { protect } = require('../middleware/auth');
const Analysis = require('../models/Analysis');
const ExcelFile = require('../models/ExcelFile');

const router = express.Router();

// @route   GET /api/analytics
// @desc    Get user's analyses
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const analyses = await Analysis.find({ user: req.user.id })
      .populate('file', 'originalName filename')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Analysis.countDocuments({ user: req.user.id });

    res.json({
      success: true,
      analyses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get analyses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/analytics
// @desc    Create new analysis
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { fileId, title, description, chartConfig } = req.body;

    // Verify file belongs to user
    const file = await ExcelFile.findOne({
      _id: fileId,
      user: req.user.id
    });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    const analysis = new Analysis({
      user: req.user.id,
      file: fileId,
      title,
      description,
      chartConfig
    });

    await analysis.save();

    // Increment analysis count for file
    await ExcelFile.findByIdAndUpdate(fileId, {
      $inc: { analysisCount: 1 }
    });

    res.status(201).json({
      success: true,
      message: 'Analysis created successfully',
      analysis
    });
  } catch (error) {
    console.error('Create analysis error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;