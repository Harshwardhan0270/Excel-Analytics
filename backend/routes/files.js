const express = require('express');
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');
const { upload, handleUploadError } = require('../middleware/upload');
const ExcelFile = require('../models/ExcelFile');
const User = require('../models/User');
const ExcelParser = require('../utils/excelParser');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// @route   POST /api/files/upload
// @desc    Upload and parse Excel file
// @access  Private
router.post('/upload', protect, upload.single('file'), handleUploadError, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { originalname, filename, path: filePath, size, mimetype } = req.file;

    // Create file record
    const excelFile = new ExcelFile({
      user: req.user.id,
      filename,
      originalName: originalname,
      filePath,
      fileSize: size,
      mimeType: mimetype,
      status: 'processing'
    });

    await excelFile.save();

    // Parse Excel file in background
    try {
      const parsedData = await ExcelParser.parseFile(filePath);
      ExcelParser.validateData(parsedData);

      // Update file record with parsed data
      excelFile.sheets = parsedData.sheets;
      excelFile.metadata = parsedData.metadata;
      excelFile.status = 'completed';
      await excelFile.save();

      // Update user stats
      await User.findByIdAndUpdate(req.user.id, {
        $inc: { uploadCount: 1, storageUsed: size }
      });

      res.status(201).json({
        success: true,
        message: 'File uploaded and processed successfully',
        file: excelFile
      });
    } catch (parseError) {
      console.error('Parse error:', parseError);
      
      // Update file status to failed
      excelFile.status = 'failed';
      excelFile.errorMessage = parseError.message;
      await excelFile.save();

      // Clean up file
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      res.status(400).json({
        success: false,
        message: 'Failed to parse Excel file',
        error: parseError.message
      });
    }
  } catch (error) {
    console.error('Upload error:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ message: 'Server error during file upload' });
  }
});

// @route   GET /api/files
// @desc    Get user's files
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const files = await ExcelFile.find({ user: req.user.id })
      .select('-sheets.data') // Exclude large data field
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await ExcelFile.countDocuments({ user: req.user.id });

    res.json({
      success: true,
      files,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get files error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/files/:id
// @desc    Get specific file with data
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const file = await ExcelFile.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    res.json({
      success: true,
      file
    });
  } catch (error) {
    console.error('Get file error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/files/:id/sheets/:sheetName
// @desc    Get specific sheet data
// @access  Private
router.get('/:id/sheets/:sheetName', protect, async (req, res) => {
  try {
    const file = await ExcelFile.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    const sheet = file.sheets.find(s => s.name === req.params.sheetName);
    if (!sheet) {
      return res.status(404).json({ message: 'Sheet not found' });
    }

    // Get column statistics
    const columnStats = {};
    sheet.columns.forEach(column => {
      columnStats[column] = ExcelParser.getColumnStats(sheet, column);
    });

    res.json({
      success: true,
      sheet: {
        ...sheet.toObject(),
        columnStats
      }
    });
  } catch (error) {
    console.error('Get sheet error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/files/:id
// @desc    Delete file
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const file = await ExcelFile.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Delete physical file
    if (fs.existsSync(file.filePath)) {
      fs.unlinkSync(file.filePath);
    }

    // Update user storage
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { storageUsed: -file.fileSize }
    });

    // Delete file record
    await ExcelFile.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/files/:id/download
// @desc    Download original file
// @access  Private
router.get('/:id/download', protect, async (req, res) => {
  try {
    const file = await ExcelFile.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    if (!fs.existsSync(file.filePath)) {
      return res.status(404).json({ message: 'Physical file not found' });
    }

    res.download(file.filePath, file.originalName);
  } catch (error) {
    console.error('Download file error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;