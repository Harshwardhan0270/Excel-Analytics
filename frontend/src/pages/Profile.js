import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiCalendar, FiSettings } from 'react-icons/fi';

const Profile = () => {
  const { user } = useSelector(state => state.auth);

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
          Profile Settings
        </h1>
        <p className="text-lg text-gray-600">
          Manage your account information and preferences
        </p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            <FiUser className="text-3xl text-primary-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-600">{user?.email}</p>
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
              user?.role === 'admin' 
                ? 'bg-purple-100 text-purple-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              {user?.role === 'admin' ? 'Administrator' : 'User'}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <FiMail className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-700">Email</p>
                <p className="text-gray-900">{user?.email}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <FiCalendar className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-700">Member Since</p>
                <p className="text-gray-900">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700">Files Uploaded</p>
              <p className="text-2xl font-bold text-primary-600">{user?.uploadCount || 0}</p>
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700">Storage Used</p>
              <p className="text-2xl font-bold text-green-600">
                {user?.storageUsed ? `${(user.storageUsed / 1024 / 1024).toFixed(2)} MB` : '0 MB'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card"
      >
        <div className="flex items-center space-x-3 mb-6">
          <FiSettings className="text-xl text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-900">Account Settings</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={user?.name || ''}
              className="input-field"
              placeholder="Enter your full name"
              readOnly
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={user?.email || ''}
              className="input-field"
              placeholder="Enter your email"
              readOnly
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button className="btn-secondary">
              Cancel
            </button>
            <button className="btn-primary">
              Save Changes
            </button>
          </div>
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
          More Features Coming Soon
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-gray-800 mb-2">Profile Features</h4>
            <ul className="space-y-1">
              <li>• Profile picture upload</li>
              <li>• Password change</li>
              <li>• Two-factor authentication</li>
              <li>• Account deletion</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-2">Preferences</h4>
            <ul className="space-y-1">
              <li>• Theme selection</li>
              <li>• Email notifications</li>
              <li>• Default chart settings</li>
              <li>• Export preferences</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;