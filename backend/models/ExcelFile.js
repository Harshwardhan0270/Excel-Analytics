const mongoose = require('mongoose');

const excelFileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  mimeType: {
    type: String,
    required: true
  },
  sheets: [{
    name: String,
    columns: [String],
    rowCount: Number,
    data: mongoose.Schema.Types.Mixed // Store parsed data
  }],
  metadata: {
    totalSheets: Number,
    totalRows: Number,
    totalColumns: Number,
    fileType: String
  },
  status: {
    type: String,
    enum: ['processing', 'completed', 'failed'],
    default: 'processing'
  },
  errorMessage: String,
  analysisCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for faster queries
excelFileSchema.index({ user: 1, createdAt: -1 });
excelFileSchema.index({ status: 1 });

module.exports = mongoose.model('ExcelFile', excelFileSchema);