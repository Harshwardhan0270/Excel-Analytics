import React, { useState, useEffect, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiBarChart2, FiTrendingUp, FiPieChart, FiDownload, FiRefreshCw, FiBox, FiLayers } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter } from 'recharts';
import Plot from 'react-plotly.js';
import { fetchFiles } from '../store/slices/fileSlice';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];

const Analytics = () => {
  const dispatch = useDispatch();
  const { files, loading } = useSelector((state) => state.files);
  const [selectedFile, setSelectedFile] = useState(null);
  const [chartType, setChartType] = useState('bar');
  const [chartDimension, setChartDimension] = useState('2d');
  const [selectedColumns, setSelectedColumns] = useState({ x: '', y: '', z: '' });

  useEffect(() => {
    dispatch(fetchFiles());
  }, [dispatch]);

  const generateSampleData = () => {
    return [
      { name: 'Jan', sales: 4000, revenue: 2400, profit: 1600 },
      { name: 'Feb', sales: 3000, revenue: 1398, profit: 1200 },
      { name: 'Mar', sales: 2000, revenue: 9800, profit: 2800 },
      { name: 'Apr', sales: 2780, revenue: 3908, profit: 2000 },
      { name: 'May', sales: 1890, revenue: 4800, profit: 2181 },
      { name: 'Jun', sales: 2390, revenue: 3800, profit: 2500 },
    ];
  };

  const generatePieData = () => {
    return [
      { name: 'Desktop', value: 400 },
      { name: 'Mobile', value: 300 },
      { name: 'Tablet', value: 200 },
      { name: 'Other', value: 100 },
    ];
  };

  const generate3DData = () => {
    const data = [];
    for (let i = 0; i < 50; i++) {
      data.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        z: Math.random() * 100,
        value: Math.random() * 1000
      });
    }
    return data;
  };

  const render2DChart = () => {
    const data = generateSampleData();
    const pieData = generatePieData();

    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#3B82F6" />
              <Bar dataKey="revenue" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sales" name="Sales" />
              <YAxis dataKey="revenue" name="Revenue" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Sales vs Revenue" data={data} fill="#3B82F6" />
            </ScatterChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  const render3DChart = () => {
    const data3D = generate3DData();
    const sampleData = generateSampleData();

    switch (chartType) {
      case 'bar':
        return (
          <Plot
            data={[
              {
                x: sampleData.map(d => d.name),
                y: sampleData.map(d => d.sales),
                z: sampleData.map(d => d.revenue),
                type: 'bar3d',
                marker: {
                  color: sampleData.map(d => d.profit),
                  colorscale: 'Viridis',
                  showscale: true
                }
              }
            ]}
            layout={{
              title: '3D Bar Chart',
              scene: {
                xaxis: { title: 'Month' },
                yaxis: { title: 'Sales' },
                zaxis: { title: 'Revenue' }
              },
              width: 800,
              height: 500
            }}
            config={{ displayModeBar: true, responsive: true }}
          />
        );
      case 'scatter':
        return (
          <Plot
            data={[
              {
                x: data3D.map(d => d.x),
                y: data3D.map(d => d.y),
                z: data3D.map(d => d.z),
                mode: 'markers',
                type: 'scatter3d',
                marker: {
                  size: data3D.map(d => d.value / 50),
                  color: data3D.map(d => d.value),
                  colorscale: 'Rainbow',
                  showscale: true,
                  opacity: 0.8
                }
              }
            ]}
            layout={{
              title: '3D Scatter Plot',
              scene: {
                xaxis: { title: 'X Axis' },
                yaxis: { title: 'Y Axis' },
                zaxis: { title: 'Z Axis' }
              },
              width: 800,
              height: 500
            }}
            config={{ displayModeBar: true, responsive: true }}
          />
        );
      case 'surface':
        const surfaceData = [];
        for (let i = 0; i < 20; i++) {
          const row = [];
          for (let j = 0; j < 20; j++) {
            row.push(Math.sin(i / 5) * Math.cos(j / 5) * 10);
          }
          surfaceData.push(row);
        }
        return (
          <Plot
            data={[
              {
                z: surfaceData,
                type: 'surface',
                colorscale: 'Jet',
                showscale: true
              }
            ]}
            layout={{
              title: '3D Surface Plot',
              scene: {
                xaxis: { title: 'X Axis' },
                yaxis: { title: 'Y Axis' },
                zaxis: { title: 'Z Axis' }
              },
              width: 800,
              height: 500
            }}
            config={{ displayModeBar: true, responsive: true }}
          />
        );
      case 'line':
        return (
          <Plot
            data={[
              {
                x: sampleData.map(d => d.name),
                y: sampleData.map(d => d.sales),
                z: sampleData.map(d => d.revenue),
                mode: 'lines+markers',
                type: 'scatter3d',
                line: { color: '#3B82F6', width: 6 },
                marker: { size: 8, color: '#10B981' }
              }
            ]}
            layout={{
              title: '3D Line Chart',
              scene: {
                xaxis: { title: 'Month' },
                yaxis: { title: 'Sales' },
                zaxis: { title: 'Revenue' }
              },
              width: 800,
              height: 500
            }}
            config={{ displayModeBar: true, responsive: true }}
          />
        );
      default:
        return render2DChart();
    }
  };

  const renderChart = () => {
    return chartDimension === '3d' ? render3DChart() : render2DChart();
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
          Analytics & Visualizations
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Create beautiful charts and get insights from your Excel data. 
          Select a file to start analyzing or view sample visualizations.
        </p>
      </motion.div>

      {/* File Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Select Data Source</h2>
          <button
            onClick={() => dispatch(fetchFiles())}
            className="btn-outline flex items-center gap-2"
            disabled={loading}
          >
            <FiRefreshCw className={`${loading ? 'animate-spin' : ''}`} />
            Refresh Files
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            className={`p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              !selectedFile ? 'border-primary-300 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
            }`}
            onClick={() => setSelectedFile(null)}
          >
            <div className="text-center">
              <FiBarChart2 className="text-2xl text-primary-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Sample Data</p>
              <p className="text-sm text-gray-600">View demo charts</p>
            </div>
          </div>

          {files.map((file) => (
            <div
              key={file._id}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                selectedFile?._id === file._id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedFile(file)}
            >
              <div className="text-center">
                <div className="text-2xl text-green-600 mx-auto mb-2">📊</div>
                <p className="font-medium text-gray-900 truncate">{file.originalName}</p>
                <p className="text-sm text-gray-600">
                  {file.sheets?.length || 0} sheets • {new Date(file.uploadedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Chart Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chart Configuration</h3>
        
        {/* Dimension Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-gray-100 p-1 rounded-lg flex">
            <button
              onClick={() => setChartDimension('2d')}
              className={`px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${
                chartDimension === '2d'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <FiLayers className="text-lg" />
              2D Charts
            </button>
            <button
              onClick={() => setChartDimension('3d')}
              className={`px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${
                chartDimension === '3d'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <FiBox className="text-lg" />
              3D Charts
            </button>
          </div>
        </div>

        {/* Chart Type Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {(chartDimension === '2d' ? [
            { type: 'bar', icon: FiBarChart2, label: 'Bar Chart' },
            { type: 'line', icon: FiTrendingUp, label: 'Line Chart' },
            { type: 'pie', icon: FiPieChart, label: 'Pie Chart' },
            { type: 'scatter', icon: FiBarChart2, label: 'Scatter Plot' },
          ] : [
            { type: 'bar', icon: FiBarChart2, label: '3D Bar' },
            { type: 'line', icon: FiTrendingUp, label: '3D Line' },
            { type: 'scatter', icon: FiBarChart2, label: '3D Scatter' },
            { type: 'surface', icon: FiBox, label: 'Surface Plot' },
          ]).map(({ type, icon: Icon, label }) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`p-3 rounded-lg border-2 transition-colors flex flex-col items-center gap-2 ${
                chartType === type
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <Icon className="text-xl" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            {chartDimension === '3d' && (
              <span className="flex items-center gap-1">
                <FiBox className="text-primary-600" />
                Interactive 3D visualization with zoom, rotate, and pan
              </span>
            )}
          </div>
          <button className="btn-outline flex items-center gap-2">
            <FiDownload />
            Export Chart
          </button>
        </div>
      </motion.div>

      {/* Chart Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            {selectedFile ? `${selectedFile.originalName} - ${chartDimension.toUpperCase()} ${chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart` : `Sample ${chartDimension.toUpperCase()} ${chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart`}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            {chartDimension === '3d' && (
              <>
                <FiBox className="text-primary-600" />
                <span>Drag to rotate • Scroll to zoom</span>
              </>
            )}
          </div>
        </div>

        <div className={`${chartDimension === '3d' ? 'bg-white' : 'bg-gray-50'} rounded-lg p-4 flex justify-center`}>
          <Suspense fallback={<div className="flex items-center justify-center h-96 text-gray-500">Loading chart...</div>}>
            {renderChart()}
          </Suspense>
        </div>

        {!selectedFile && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> This is sample data for demonstration. Upload an Excel file to visualize your actual data.
            </p>
          </div>
        )}
      </motion.div>

      {/* Data Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <div className="card text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <FiLayers className="text-2xl text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            2D Charts
          </h3>
          <p className="text-gray-600 text-sm">
            Traditional charts with hover tooltips and responsive design
          </p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <FiBox className="text-2xl text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            3D Visualizations
          </h3>
          <p className="text-gray-600 text-sm">
            Interactive 3D charts with zoom, rotate, and pan capabilities
          </p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <FiDownload className="text-2xl text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Export Options
          </h3>
          <p className="text-gray-600 text-sm">
            Download charts as PNG, SVG, or PDF for presentations
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;