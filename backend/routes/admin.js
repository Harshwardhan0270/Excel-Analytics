const express = require('express');
const { protect, admin } = require('../middleware/auth');
const User = require('../models/User');
const ExcelFile = require('../models/ExcelFile');
const Analysis = require('../models/Analysis');

const router = express.Router();

// @route   GET /api/admin/stats
// @desc    Get admin dashboard statistics
// @access  Private/Admin
router.get('/stats', protect, admin, async (req, res) => {
  try {
    const [
      totalUsers,
      activeUsers,
      totalFiles,
      totalAnalyses,
      totalStorage
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isActive: true }),
      ExcelFile.countDocuments(),
      Analysis.countDocuments(),
      User.aggregate([
        { $group: { _id: null, total: { $sum: '$storageUsed' } } }
      ])
    ]);

    const stats = {
      totalUsers,
      activeUsers,
      totalFiles,
      totalAnalyses,
      totalStorage: totalStorage[0]?.total || 0
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users (admin only)
// @access  Private/Admin
router.get('/users', protect, admin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments();

    res.json({
      success: true,
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;