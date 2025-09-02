import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  FiUpload, 
  FiBarChart2, 
  FiFile, 
  FiTrendingUp,
  FiUsers,
  FiDownload,
  FiPlus
} from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useSelector(state => state.auth);

  // Mock data - replace with actual API calls
  const stats = {
    totalFiles: 12,
    totalAnalyses: 28,
    totalDownloads: 156,
    storageUsed: '2.4 GB'
  };

  const recentFiles = [
    {
      id: 1,
      name: 'Sales_Data_Q4.xlsx',
      uploadDate: '2024-01-15',
      size: '1.2 MB',
      analyses: 3
    },
    {
      id: 2,
      name: 'Marketing_Metrics.xlsx',
      uploadDate: '2024-01-14',
      size: '856 KB',
      analyses: 2
    },
    {
      id: 3,
      name: 'Financial_Report.xlsx',
      uploadDate: '2024-01-12',
      size: '2.1 MB',
      analyses: 5
    }
  ];

  const recentAnalyses = [
    {
      id: 1,
      title: 'Q4 Sales Performance',
      chartType: 'Bar Chart',
      createdDate: '2024-01-15',
      downloads: 12
    },
    {
      id: 2,
      title: 'Marketing ROI Analysis',
      chartType: '3D Scatter',
      createdDate: '2024-01-14',
      downloads: 8
    },
    {
      id: 3,
      title: 'Revenue Trends',
      chartType: 'Line Chart',
      createdDate: '2024-01-13',
      downloads: 15
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-primary rounded-lg p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-blue-100 mb-6">
          Ready to create some amazing visualizations from your Excel data?
        </p>
        <Link
          to="/upload"
          className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-flex items-center space-x-2"
        >
          <FiPlus className="text-lg" />
          <span>Upload New File</span>
        </Link>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Files</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalFiles}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FiFile className="text-2xl text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Analyses Created</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAnalyses}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FiBarChart2 className="text-2xl text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Downloads</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalDownloads}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FiDownload className="text-2xl text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Storage Used</p>
              <p className="text-2xl font-bold text-gray-900">{stats.storageUsed}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FiTrendingUp className="text-2xl text-orange-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recent Files and Analyses */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Files */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Files</h2>
            <Link
              to="/upload"
              className="text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {recentFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <FiFile className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {file.size} • {file.analyses} analyses
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{file.uploadDate}</p>
                  <Link
                    to={`/analytics/${file.id}`}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Analyze
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Analyses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Analyses</h2>
            <Link
              to="/analytics"
              className="text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {recentAnalyses.map((analysis) => (
              <div key={analysis.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FiBarChart2 className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{analysis.title}</p>
                    <p className="text-sm text-gray-500">
                      {analysis.chartType} • {analysis.downloads} downloads
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{analysis.createdDate}</p>
                  <Link
                    to={`/analytics/${analysis.id}`}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="card"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/upload"
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200"
          >
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <FiUpload className="text-primary-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Upload File</p>
              <p className="text-sm text-gray-500">Add new Excel data</p>
            </div>
          </Link>

          <Link
            to="/analytics"
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200"
          >
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <FiBarChart2 className="text-primary-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Create Chart</p>
              <p className="text-sm text-gray-500">Visualize your data</p>
            </div>
          </Link>

          <Link
            to="/profile"
            className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200"
          >
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <FiUsers className="text-primary-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Profile Settings</p>
              <p className="text-sm text-gray-500">Manage your account</p>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;