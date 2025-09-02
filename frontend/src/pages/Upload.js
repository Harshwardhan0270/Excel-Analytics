import React, { useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { uploadFile } from '../store/slices/fileSlice';
import { FiUpload, FiFile, FiX, FiCheck } from 'react-icons/fi';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { uploading } = useSelector(state => state.files);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const error = rejectedFiles[0].errors[0];
      if (error.code === 'file-too-large') {
        toast.error('File is too large. Maximum size is 10MB.');
      } else if (error.code === 'file-invalid-type') {
        toast.error('Invalid file type. Please upload .xls or .xlsx files only.');
      } else {
        toast.error('File upload error. Please try again.');
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false
  });

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error('Please select a file first');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const result = await dispatch(uploadFile(formData));
      if (uploadFile.fulfilled.match(result)) {
        toast.success('File uploaded and processed successfully!');
        navigate(`/analytics/${result.payload.file._id}`);
      }
    } catch (error) {
      // Error is handled by the slice
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Upload Excel File
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Upload your Excel file (.xls or .xlsx) to start creating beautiful visualizations. 
          Our system will automatically parse your data and make it ready for analysis.
        </p>
      </motion.div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        {!selectedFile ? (
          <div
            {...getRootProps()}
            className={`dropzone ${isDragActive ? 'active' : ''} ${isDragReject ? 'reject' : ''}`}
          >
            <input {...getInputProps()} />
            <div className="text-center">
              <FiUpload className="mx-auto text-4xl text-gray-400 mb-4" />
              {isDragActive ? (
                <p className="text-lg text-primary-600 font-medium">
                  Drop your Excel file here...
                </p>
              ) : (
                <>
                  <p className="text-lg text-gray-600 mb-2">
                    Drag and drop your Excel file here, or{' '}
                    <span className="text-primary-600 font-medium cursor-pointer">
                      click to browse
                    </span>
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports .xls and .xlsx files up to 10MB
                  </p>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Selected File */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FiFile className="text-2xl text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-500">
                    {formatFileSize(selectedFile.size)} • {selectedFile.type || 'Excel file'}
                  </p>
                </div>
              </div>
              <button
                onClick={removeFile}
                disabled={uploading}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Processing file...</span>
                  <span className="text-gray-600">{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Upload Button */}
            <div className="flex justify-center">
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="btn-primary px-8 py-3 flex items-center space-x-2"
              >
                {uploading ? (
                  <>
                    <LoadingSpinner size="small" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <FiCheck className="text-lg" />
                    <span>Upload & Process</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* File Requirements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card bg-blue-50 border-blue-200"
      >
        <h3 className="text-lg font-semibold text-blue-900 mb-4">
          File Requirements & Tips
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Supported Formats</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Excel 97-2003 (.xls)</li>
              <li>• Excel 2007+ (.xlsx)</li>
              <li>• Maximum file size: 10MB</li>
              <li>• Multiple sheets supported</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Best Practices</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Use clear column headers</li>
              <li>• Avoid merged cells in data area</li>
              <li>• Keep data in tabular format</li>
              <li>• Remove empty rows/columns</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Recent Uploads */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Uploads
        </h3>
        <div className="text-center text-gray-500 py-8">
          <FiFile className="mx-auto text-3xl mb-2" />
          <p>No recent uploads. Upload your first file to get started!</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Upload;