# Online Attendance Management System - Backend

A comprehensive backend API for the Online Attendance Management System built with Node.js, Express.js, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Management**: Student, Teacher, and Admin roles
- **Attendance Management**: Mark and track attendance with detailed reports
- **Marks Management**: Comprehensive marks entry and grading system
- **Dashboard Analytics**: Real-time statistics and insights
- **Class Management**: Organize students and teachers by classes
- **Data Validation**: Comprehensive input validation and sanitization
- **Security**: Rate limiting, helmet, CORS, and other security measures

## Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **date-fns** - Date manipulation
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing
- **morgan** - HTTP request logger

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── attendanceController.js # Attendance management
│   ├── marksController.js   # Marks management
│   └── dashboardController.js # Dashboard data
├── middleware/
│   ├── auth.js             # JWT authentication middleware
│   └── rateLimiter.js      # Rate limiting middleware
├── models/
│   ├── User.js            # User schema
│   ├── Class.js           # Class schema
│   ├── Attendance.js       # Attendance schema
│   └── Marks.js           # Marks schema
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── attendance.js      # Attendance routes
│   ├── marks.js           # Marks routes
│   └── dashboard.js       # Dashboard routes
├── utils/                 # Utility functions
├── .env.example           # Environment variables template
├── package.json           # Dependencies and scripts
└── server.js              # Server entry point
```

## Installation

1. Clone the repository and navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/oams
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5000000
```

5. Make sure MongoDB is running on your system

6. Start the server:
```bash
npm run dev
# or
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Attendance
- `POST /api/attendance/mark` - Mark attendance (Teacher/Admin)
- `GET /api/attendance/class` - Get class attendance (Teacher/Admin)
- `GET /api/attendance/student` - Get student attendance
- `GET /api/attendance/report` - Get attendance report (Teacher/Admin)

### Marks
- `POST /api/marks/add` - Add marks (Teacher/Admin)
- `GET /api/marks/class` - Get class marks (Teacher/Admin)
- `GET /api/marks/student` - Get student marks
- `POST /api/marks/publish` - Publish marks (Teacher/Admin)
- `GET /api/marks/report` - Get marks report (Teacher/Admin)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Health Check
- `GET /api/health` - Server health check

## User Roles

### Student
- View own attendance
- View own marks (only published ones)
- View personal dashboard

### Teacher
- Mark attendance for assigned classes
- Add and manage marks
- View class statistics
- View comprehensive dashboard

### Admin
- Full system access
- Manage all users and classes
- View system-wide statistics
- Access all reports

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS configuration
- Security headers with helmet
- Role-based authorization

## Error Handling

Comprehensive error handling for:
- Validation errors
- Authentication errors
- Database errors
- Duplicate entries
- Server errors

## Development

The server runs in development mode by default with:
- Detailed logging with morgan
- Hot reload with nodemon
- Detailed error messages

## Production

For production deployment:
- Set `NODE_ENV=production`
- Use a secure JWT secret
- Configure proper MongoDB connection
- Set up proper CORS origins
- Use environment variables for sensitive data

## Database Schema

### User Model
- Personal information
- Role-based access (student/teacher/admin)
- Profile details
- Login tracking

### Class Model
- Class information
- Student assignments
- Teacher assignments
- Subject details

## Database Collection Initialization

To ensure collections are created and initial sample data exists, run:

```bash
npm run seed
```

If collections are still missing, verify `MONGODB_URI` in `.env` is set with a real connection string (username/password/cluster in Atlas or local MongoDB URI), then restart the backend.

### Attendance Model
- Student attendance records
- Date and status tracking
- Teacher marking
- Notes and metadata

### Marks Model
- Student assessment marks
- Grade calculations
- Publishing controls
- Assessment metadata

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
