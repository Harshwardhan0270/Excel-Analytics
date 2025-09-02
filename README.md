# Excel Analytics Platform

A comprehensive MERN stack application for uploading, analyzing, and visualizing Excel data with both 2D and 3D interactive charts.

## 🚀 Features

### 📊 Data Visualization
- **2D Charts**: Bar, Line, Pie, and Scatter plots using Recharts
- **3D Charts**: Interactive 3D Bar, Line, Scatter, and Surface plots using Plotly.js
- **Interactive Controls**: Zoom, rotate, pan for 3D visualizations
- **Responsive Design**: Charts adapt to all screen sizes

### 📁 File Management
- **Excel Upload**: Support for .xlsx and .xls files
- **File Processing**: Automatic parsing with SheetJS
- **Data Storage**: MongoDB integration for file metadata and data
- **File Organization**: View, select, and manage uploaded files

### 🔐 Authentication & Security
- **JWT Authentication**: Secure user registration and login
- **Protected Routes**: Role-based access control
- **Password Hashing**: bcrypt for secure password storage
- **Rate Limiting**: API protection against abuse

### 🎨 Modern UI/UX
- **Tailwind CSS**: Modern, responsive design
- **Framer Motion**: Smooth animations and transitions
- **React Icons**: Consistent iconography
- **Dark/Light Theme**: User preference support

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - 2D chart library
- **Plotly.js** - 3D visualization library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **Multer** - File upload handling
- **SheetJS** - Excel file parsing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

### Clone Repository
```bash
git clone https://github.com/Harshwardhan0270/excel-analytics-platform.git
cd excel-analytics-platform
```

### Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Start development server
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install

# Start development server
npm start
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://127.0.0.1:27017/excel-analytics

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d

# File Upload Settings
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# CORS Settings
CLIENT_URL=http://localhost:3000
```

## 🚀 Usage

1. **Register/Login**: Create an account or sign in
2. **Upload Excel Files**: Drag and drop or select Excel files
3. **Select Data Source**: Choose from uploaded files or view sample data
4. **Choose Visualization**: Switch between 2D and 3D chart modes
5. **Customize Charts**: Select chart types and configure options
6. **Export Results**: Download charts for presentations

## 📊 Chart Types

### 2D Charts
- **Bar Chart** - Compare categories
- **Line Chart** - Show trends over time
- **Pie Chart** - Display proportions
- **Scatter Plot** - Analyze correlations

### 3D Charts
- **3D Bar Chart** - Multi-dimensional comparisons
- **3D Line Chart** - 3D trend visualization
- **3D Scatter Plot** - Complex data relationships
- **Surface Plot** - Mathematical surface visualization

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS protection
- Input validation and sanitization
- Secure file upload handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Harshwardhan**
- GitHub: [@Harshwardhan0270](https://github.com/Harshwardhan0270)

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB team for the database
- Plotly.js for 3D visualization capabilities
- Recharts for beautiful 2D charts
- All open-source contributors

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### 2D Charts
![2D Charts](screenshots/2d-charts.png)

### 3D Visualizations
![3D Charts](screenshots/3d-charts.png)

### File Upload
![Upload](screenshots/upload.png)

---

⭐ Star this repository if you found it helpful!