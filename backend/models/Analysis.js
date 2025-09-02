const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  file: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ExcelFile',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  chartConfig: {
    type: {
      type: String,
      enum: ['bar', 'line', 'pie', 'scatter', 'area', '3d-bar', '3d-scatter'],
      required: true
    },
    xAxis: {
      column: String,
      label: String
    },
    yAxis: {
      column: String,
      label: String
    },
    zAxis: {
      column: String,
      label: String
    },
    sheet: String,
    filters: mongoose.Schema.Types.Mixed,
    colors: [String],
    options: mongoose.Schema.Types.Mixed
  },
  chartData: mongoose.Schema.Types.Mixed,
  insights: {
    summary: String,
    keyFindings: [String],
    recommendations: [String],
    aiGenerated: {
      type: Boolean,
      default: false
    }
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  tags: [String]
}, {
  timestamps: true
});

// Indexes for performance
analysisSchema.index({ user: 1, createdAt: -1 });
analysisSchema.index({ file: 1 });
analysisSchema.index({ isPublic: 1 });
analysisSchema.index({ tags: 1 });

module.exports = mongoose.model('Analysis', analysisSchema);