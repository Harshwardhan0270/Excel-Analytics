import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiDatabase, FiSettings, FiBarChart2 } from 'react-icons/fi';

const AdminPanel = () => {
  const stats = {
    totalUsers: 1247,
    totalFiles: 5632,
    totalStorage: '45.2 GB',
    activeUsers: 892
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Admin Dashboard
        </h1>
        <p className="text-lg text-gray-600">
          Manage users, monitor system performance, and configure platform settings
        </p>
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
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FiUsers className="text-2xl text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Files</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalFiles}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FiDatabase className="text-2xl text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Storage Used</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStorage}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FiBarChart2 className="text-2xl text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeUsers}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FiUsers className="text-2xl text-orange-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Admin Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <FiUsers className="text-2xl text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            User Management
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            View, edit, and manage user accounts and permissions
          </p>
          <button className="btn-outline w-full">
            Manage Users
          </button>
        </div>

        <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <FiDatabase className="text-2xl text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            File Management
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Monitor file uploads, storage usage, and data integrity
          </p>
          <button className="btn-outline w-full">
            Manage Files
          </button>
        </div>

        <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <FiSettings className="text-2xl text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            System Settings
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Configure platform settings, limits, and integrations
          </p>
          <button className="btn-outline w-full">
            System Config
          </button>
        </div>

        <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
            <FiBarChart2 className="text-2xl text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Analytics
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            View platform usage statistics and performance metrics
          </p>
          <button className="btn-outline w-full">
            View Analytics
          </button>
        </div>

        <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
            <FiSettings className="text-2xl text-yellow-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            API Management
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Configure AI integrations and external API settings
          </p>
          <button className="btn-outline w-full">
            API Settings
          </button>
        </div>

        <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
          <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
            <FiDatabase className="text-2xl text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Backup & Security
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Manage data backups, security logs, and system health
          </p>
          <button className="btn-outline w-full">
            Security Center
          </button>
        </div>
      </motion.div>

      {/* Coming Soon */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="card bg-gray-50 border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Admin Features in Development
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-gray-800 mb-2">User Management</h4>
            <ul className="space-y-1">
              <li>• User activity monitoring</li>
              <li>• Role-based permissions</li>
              <li>• Bulk user operations</li>
              <li>• User analytics dashboard</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-2">System Features</h4>
            <ul className="space-y-1">
              <li>• Real-time monitoring</li>
              <li>• Automated backups</li>
              <li>• Performance optimization</li>
              <li>• Security audit logs</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminPanel;