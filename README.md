# Learning Management System (LMS) - MERN Stack

A production-ready full-stack Learning Management System built with React, Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [User Roles & Permissions](#user-roles--permissions)
- [Deployment](#deployment)
- [Contributing](#contributing)

## ✨ Features

### User Management
- User registration and login with JWT authentication
- Role-based access control (Student, Instructor, Admin)
- Secure password hashing with bcrypt
- User profile management

### Course Management
- Create, read, update, and delete courses
- Course categorization
- Lesson management within courses
- Course pricing (free or paid)
- Student enrollment tracking

### Student Features
- Browse and search courses
- Enroll in courses
- Track learning progress
- View enrolled courses
- Profile management

### Instructor Features
- Create and manage courses
- Upload lessons
- Track student enrollments
- View course analytics

### Admin Features
- Manage all users
- Manage all courses
- View platform analytics
- Generate reports
- User and course statistics

### Additional Features
- Responsive UI design
- Loading indicators
- Error handling
- Search and filter functionality
- Progress tracking
- Real-time notifications (ready for implementation)

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and dev server
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables

## 🏗 Architecture

The project follows a clean MVC (Model-View-Controller) architecture:

```
Backend Structure:
├── config/          # Database configuration
├── models/          # Mongoose schemas
├── controllers/     # Business logic
├── routes/          # API endpoints
├── middleware/      # Auth & role middleware
└── server.js        # Express app setup

Frontend Structure:
├── components/      # Reusable React components
├── pages/          # Page components
├── services/       # API service layers
├── styles/         # CSS stylesheets
└── App.jsx         # Main app component
```

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account or local MongoDB
- Git

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd lms-mern-project
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Create `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

2. Update `.env` with your values:

```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/lms_db
JWT_SECRET=your_secret_key_min_32_characters
NODE_ENV=development
```

**Getting MongoDB URI:**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster
- Get connection string
- Replace `username:password` with your credentials
- Add database name: `lms_db`

### Frontend Configuration

1. Create `.env` file in the `frontend` directory:

```bash
cp .env.example .env
```

2. Update `.env`:

```
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Project

### Development Mode

**Terminal 1 - Start Backend Server:**

```bash
cd backend
npm run dev
```

Server will run at: `http://localhost:5000`

**Terminal 2 - Start Frontend Development Server:**

```bash
cd frontend
npm run dev
```

Frontend will run at: `http://localhost:3000`

### Production Build

**Frontend:**

```bash
cd frontend
npm run build
```

Output will be in `frontend/dist/`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (Instructor/Admin)
- `PUT /api/courses/:id` - Update course (Instructor/Admin)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin)
- `GET /api/courses/instructor/:instructorId` - Get instructor's courses

### Users (Admin)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/stats/dashboard` - Get user statistics

### Enrollments
- `POST /api/enrollments` - Enroll in course (Student)
- `GET /api/enrollments/my-courses` - Get enrolled courses (Student)
- `GET /api/enrollments/course/:courseId` - Get course enrollments (Instructor/Admin)
- `PUT /api/enrollments/:id/progress` - Update progress (Student)
- `DELETE /api/enrollments/:id` - Unenroll from course (Student)

## 👥 User Roles & Permissions

### Student
- ✅ Register and Login
- ✅ Browse and search courses
- ✅ View course details
- ✅ Enroll in courses
- ✅ View enrolled courses
- ✅ Track progress
- ✅ Update profile
- ❌ Create/Edit/Delete courses
- ❌ Manage users

### Instructor
- ✅ All student features
- ✅ Create courses
- ✅ Edit own courses
- ✅ Delete own courses
- ✅ View student enrollments
- ✅ Upload lessons
- ❌ Delete other instructor's courses
- ❌ Manage users

### Admin
- ✅ All features
- ✅ View all users
- ✅ Delete users
- ✅ Manage all courses
- ✅ View analytics
- ✅ Generate reports
- ✅ System management

## 🌐 Deployment

### Deploy Backend (Render.com)

1. Create account at [render.com](https://render.com)
2. Connect GitHub repository
3. Create new Web Service
4. Set environment variables in dashboard
5. Deploy

### Deploy Frontend (Vercel)

1. Create account at [vercel.com](https://vercel.com)
2. Connect GitHub repository
3. Select `frontend` directory
4. Set environment variables
5. Deploy

### Database (MongoDB Atlas)

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create M0 (free) or higher tier cluster
3. Add database user and whitelist IP
4. Get connection string for backend

## 📱 Screenshots

### Public Pages
- Home page with features overview
- Courses listing with search and filter
- Course detail page
- Login/Register pages

### Student Dashboard
- Dashboard with progress metrics
- My Courses page
- Profile page

### Instructor Dashboard
- Dashboard with teaching metrics
- Create Course form
- Manage Courses page

### Admin Dashboard
- Dashboard with system statistics
- Manage Users page
- Manage Courses page
- Analytics page

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Role-based authorization middleware
- CORS enabled
- Input validation
- Error handling with appropriate status codes
- Environment variables for sensitive data
- Unique enrollment constraints

## 📝 Code Quality

- Clean MVC architecture
- RESTful API design
- Comprehensive comments
- Error handling
- Consistent coding style
- Reusable components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Contact support@lms.com

## 🚀 Future Enhancements

- [ ] Real-time notifications
- [ ] Video streaming
- [ ] Discussion forums
- [ ] Advanced analytics
- [ ] Certificate generation
- [ ] Payment integration
- [ ] Mobile app
- [ ] Email notifications
- [ ] Social features
- [ ] AI-powered recommendations

---

**Happy Learning! 📚**

Last Updated: March 2026
