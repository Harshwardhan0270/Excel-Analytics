import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiUpload, 
  FiBarChart2, 
  FiDownload, 
  FiUsers, 
  FiZap,
  FiShield,
  FiTrendingUp,
  FiDatabase
} from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      icon: FiUpload,
      title: 'Easy Excel Upload',
      description: 'Upload any Excel file (.xls or .xlsx) with a simple drag-and-drop interface.'
    },
    {
      icon: FiBarChart2,
      title: 'Interactive Charts',
      description: 'Generate beautiful 2D and 3D charts with dynamic axis selection.'
    },
    {
      icon: FiDownload,
      title: 'Export & Share',
      description: 'Download your charts as PNG or PDF files for presentations and reports.'
    },
    {
      icon: FiDatabase,
      title: 'Data Analysis',
      description: 'Get AI-powered insights and summaries from your uploaded data.'
    },
    {
      icon: FiUsers,
      title: 'User Dashboard',
      description: 'Track your upload history and manage all your analytics in one place.'
    },
    {
      icon: FiShield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and secure with role-based access control.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Files Processed' },
    { number: '50K+', label: 'Charts Generated' },
    { number: '1K+', label: 'Active Users' },
    { number: '99.9%', label: 'Uptime' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-blue-50"></div>
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Your{' '}
              <span className="text-gradient">Excel Data</span>
              {' '}into Insights
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Upload any Excel file and instantly generate interactive 2D and 3D charts. 
              Get AI-powered insights, download beautiful visualizations, and manage all 
              your analytics from one powerful dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary text-lg px-8 py-3 inline-flex items-center justify-center space-x-2"
              >
                <FiZap className="text-xl" />
                <span>Get Started Free</span>
              </Link>
              <Link
                to="/login"
                className="btn-outline text-lg px-8 py-3 inline-flex items-center justify-center space-x-2"
              >
                <FiTrendingUp className="text-xl" />
                <span>View Demo</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Excel Analytics
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to make data visualization simple, 
              fast, and beautiful.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get from Excel file to beautiful charts in just three simple steps.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Your Excel File',
                description: 'Drag and drop your .xls or .xlsx file, or click to browse and select.'
              },
              {
                step: '02',
                title: 'Choose Your Visualization',
                description: 'Select chart type, X/Y axes from your column headers, and customize appearance.'
              },
              {
                step: '03',
                title: 'Generate & Download',
                description: 'Create interactive charts, get AI insights, and download as PNG or PDF.'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-xl font-bold mb-6 mx-auto">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Transform Your Data?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users who are already creating beautiful 
              visualizations from their Excel data.
            </p>
            <Link
              to="/register"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <FiZap className="text-xl" />
              <span>Start Free Today</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;