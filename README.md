# Campus Vault 🎓
https://campusvault-1.onrender.com
A full-stack web application enabling students to upload certificates, share interview experiences, and explore achievements within the campus community.

## 📋 Features

### Student Profiles
- User registration and authentication
- Customizable student profiles with bio, department, and semester
- Profile image support
- View all student profiles in the community

### Certificate Management
- Upload and organize certificates and achievements
- Track certificate issuance and expiry dates
- Add descriptions and links to certificates
- View certificates in personal profile

### Interview Experience Sharing
- Share detailed interview experiences with the community
- Specify company, position, and interview details
- Rate interview difficulty (Easy/Medium/Hard)
- Track outcomes (Selected/Rejected/Pending)
- Include preparation tips for future candidates
- Like and engage with other students' experiences

### Community Exploration
- Browse interview experiences from all students
- Discover student profiles and their achievements
- Filter and explore certificates shared by peers
- Like and appreciate community contributions

### Responsive Design
- Fully responsive layout for mobile, tablet, and desktop
- Smooth animations and transitions
- Intuitive user interface
- Optimized for all screen sizes

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Multer** - File upload handling

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

## 📦 Project Structure

```
CAMPUSVAULT/
├── BACKEND/
│   ├── models/
│   │   ├── Student.js
│   │   ├── Certificate.js
│   │   └── InterviewExperience.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── profile.js
│   │   ├── certificates.js
│   │   └── interviews.js
│   ├── middleware/
│   │   └── auth.js
│   ├── package.json
│   ├── .env
│   └── server.js
│
└── FRONTEND/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Register.js
    │   │   ├── Login.js
    │   │   ├── Dashboard.js
    │   │   ├── Profile.js
    │   │   ├── UploadCertificate.js
    │   │   ├── ShareInterview.js
    │   │   └── Explore.js
    │   ├── styles/
    │   │   ├── Auth.css
    │   │   ├── Dashboard.css
    │   │   ├── Profile.css
    │   │   ├── UploadCertificate.css
    │   │   ├── ShareInterview.css
    │   │   └── Explore.css
    │   ├── api.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── package.json
    ├── .env
    └── public/index.html
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd BACKEND
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (.env):**
   ```
   MONGODB_URI=mongodb://localhost:27017/campus-vault
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

4. **Start the server:**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd FRONTEND
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (.env):**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new student
- `POST /api/auth/login` - Login student

### Profiles
- `GET /api/profile/:id` - Get student profile
- `PUT /api/profile/:id` - Update student profile
- `GET /api/profile` - Get all students

### Certificates
- `POST /api/certificates` - Upload certificate
- `GET /api/certificates/student/:studentId` - Get student certificates
- `GET /api/certificates/:id` - Get certificate by ID
- `DELETE /api/certificates/:id` - Delete certificate

### Interview Experiences
- `POST /api/interviews` - Share interview experience
- `GET /api/interviews` - Get all interview experiences
- `GET /api/interviews/student/:studentId` - Get student's interviews
- `PUT /api/interviews/:id/like` - Like an interview experience
- `DELETE /api/interviews/:id` - Delete interview experience

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Users must:
1. Register with email and password
2. Login to receive a token
3. Include the token in Authorization header for protected routes

Token format: `Authorization: Bearer <token>`

## 💾 Database Schema

### Student
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  bio: String,
  department: String,
  semester: Number,
  profileImage: String,
  certificates: [ObjectId],
  interviewExperiences: [ObjectId],
  createdAt: Date
}
```

### Certificate
```javascript
{
  title: String,
  issuer: String,
  issueDate: Date,
  expiryDate: Date,
  certificateURL: String,
  description: String,
  student: ObjectId,
  createdAt: Date
}
```

### InterviewExperience
```javascript
{
  companyName: String,
  position: String,
  date: Date,
  rounds: Number,
  description: String,
  outcome: String (Selected/Rejected/Pending),
  difficulty: String (Easy/Medium/Hard),
  tips: String,
  student: ObjectId,
  likes: Number,
  createdAt: Date
}
```

## 🎨 UI/UX Features

- **Gradient Backgrounds** - Modern purple-blue gradient design
- **Smooth Animations** - Fade-in and slide-in effects
- **Card-based Layout** - Clean, organized content presentation
- **Interactive Elements** - Hover effects and transitions
- **Mobile-First Design** - Optimized for all screen sizes
- **Color-coded Status** - Visual indicators for outcomes and difficulty
- **Loading States** - User feedback for async operations
- **Error Handling** - Clear error messages and validation

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🔄 User Flow

1. **Registration/Login** - Authenticate or create new account
2. **Dashboard** - View profile stats and quick actions
3. **Profile** - Update personal information
4. **Upload Certificate** - Share academic/professional achievements
5. **Share Interview** - Document interview experiences
6. **Explore** - Browse community content
7. **Interact** - Like interviews and view profiles

## 🚀 Deployment

### Backend (Node.js)
- Deploy to Heroku, AWS, or any Node.js hosting
- Set environment variables on hosting platform
- Ensure MongoDB connection string is configured

### Frontend (React)
- Build production version: `npm run build`
- Deploy to Vercel, Netlify, or any static hosting
- Update API_URL in .env to production backend URL

## 📝 Future Enhancements

- [ ] Search and filter functionality
- [ ] Comments on interview experiences
- [ ] Share certificates on social media
- [ ] Email verification
- [ ] Password reset functionality
- [ ] User follow/unfollow system
- [ ] Advanced analytics dashboard
- [ ] Real-time notifications
- [ ] File upload for certificates
- [ ] Interview preparation resources

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👥 Author

Created as a campus community platform to help students share their achievements and interview experiences.

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Happy Learning! 🎉**
