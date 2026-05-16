# Skill Orbit - Career Roadmap Platform

A comprehensive full-stack platform that fetches your GitHub and LeetCode profiles to analyze your skills, identify gaps, and generate personalized career roadmaps.

## 🎯 Features

- **GitHub Profile Analysis**: Fetch repositories, languages, contributions, and project statistics
- **LeetCode Stats Integration**: Track solved problems, difficulty levels, and problem-solving progress
- **Skill Gap Analysis**: Identify missing skills based on career goals
- **Career Roadmaps**: Generate personalized learning paths for different roles
- **AI Chat Assistant**: Get intelligent suggestions and career guidance
- **Resume Analysis**: Get feedback on your resume and improvement suggestions
- **Authentication**: Secure login/signup with JWT tokens
- **User Profiles**: Track career goals and experience levels

## 🏗️ Project Structure

```
Skill_orbitReact/
├── frontend/                    # React + Vite frontend
│   ├── src/
│   │   ├── pages/              # Page components (Github, Leetcode, etc)
│   │   ├── components/         # Reusable UI components
│   │   ├── hooks/              # Custom React hooks (useAPI, etc)
│   │   ├── services/           # API service configuration
│   │   ├── context/            # Theme and app context
│   │   └── App.jsx
│   ├── .env                    # Frontend environment variables
│   ├── package.json
│   └── vite.config.js
│
└── backend/                     # Node.js + Express backend
    ├── routes/                 # API route handlers
    │   ├── auth.js            # Authentication endpoints
    │   ├── github.js          # GitHub API integration
    │   ├── leetcode.js        # LeetCode API integration
    │   ├── skillGap.js        # Skill analysis endpoints
    │   ├── roadmap.js         # Career roadmap endpoints
    │   ├── chat.js            # AI chat endpoints
    │   └── resume.js          # Resume analysis endpoints
    ├── utils/
    │   ├── jwt.js             # JWT token utilities
    │   └── database.js        # Database utilities (mock)
    ├── .env                   # Backend environment variables
    ├── server.js              # Express server setup
    └── package.json
```

## 📋 Prerequisites

- Node.js (v16+)
- npm or yarn
- Git

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will run on `http://127.0.0.1:8000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` (Vite default)

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/refresh` - Refresh access token

### GitHub
- `POST /api/github/analyze` - Analyze GitHub profile
- `GET /api/github/:username` - Get GitHub profile
- `GET /api/github/:username/repos` - Get user repositories
- `GET /api/github/:username/languages` - Get programming languages

### LeetCode
- `POST /api/leetcode/analyze` - Analyze LeetCode stats
- `GET /api/leetcode/:username` - Get LeetCode profile
- `GET /api/leetcode/:username/weak-topics` - Get weak topics

### Skill Gap Analysis
- `POST /api/skill-gap/analyze` - Analyze skill gaps
- `POST /api/skill-gap/recommendations` - Get recommendations

### Career Roadmap
- `POST /api/roadmap/generate` - Generate personalized roadmap
- `GET /api/roadmap/:role` - Get roadmap template
- `POST /api/roadmap/weekly-goals` - Get weekly goals

### AI Chat
- `POST /api/chat/send` - Send message to AI
- `GET /api/chat/suggestions` - Get chat suggestions
- `POST /api/chat/analyze-code` - Analyze code

### Resume
- `POST /api/resume/analyze` - Analyze resume
- `POST /api/resume/upload` - Upload resume file
- `POST /api/resume/improve-suggestions` - Get improvement suggestions
- `GET /api/resume/templates/:role` - Get resume template

## 🔧 Configuration

### Backend (.env)
```
PORT=8000
NODE_ENV=development
JWT_SECRET=Kx9@vT7#pQ2!Lm5$Za8^Wd1*Ny4&Hr6
VITE_API_URL=http://127.0.0.1:8000/api


### Frontend (.env)
```
VITE_API_URL=http://127.0.0.1:8000/api
```'
.env.local
# Frontend Environment Variables

# API Configuration
VITE_API_URL=http://localhost:8000/api
VITE_ENVIRONMENT=development

# Feature Flags
VITE_ENABLE_GITHUB_ANALYSIS=true
VITE_ENABLE_LEETCODE_ANALYSIS=true
VITE_ENABLE_AI_ASSISTANT=true
VITE_ENABLE_ROADMAP=true

# Optional: Analytics
VITE_GOOGLE_ANALYTICS_ID=
VITE_SENTRY_DSN=

## 🎯 How to Use

### Step 1: Sign Up / Login
- Create an account or log in with existing credentials
- Tokens are stored in localStorage

### Step 2: Connect GitHub & LeetCode
- Go to GitHub page and enter your GitHub username
- Go to LeetCode page and enter your LeetCode username
- The app fetches your public data from both platforms

### Step 3: Choose Career Goal
- Select your desired career path:
  - Frontend Developer
  - Backend Developer
  - Full Stack Developer
  - DevOps Engineer
  - Data Scientist

### Step 4: Get Personalized Roadmap
- System analyzes your skills vs. career requirements
- Generates a roadmap with:
  - Weekly topics and learning goals
  - Recommended projects
  - Skill gaps to fill
  - Timeline to job-readiness

### Step 5: Use AI Assistant
- Chat with the AI for guidance
- Get suggestions for improvement
- Ask career-related questions

## 💡 Key Features Explained

### GitHub Integration
- Fetches public profile data (avatar, bio, followers)
- Lists top repositories with stars and forks
- Analyzes programming languages used
- Calculates contribution statistics

### LeetCode Integration
- Gets problem-solving statistics
- Tracks difficulty levels (Easy, Medium, Hard)
- Shows global ranking
- Identifies weak topics

### Skill Gap Analysis
- Compares current skills with career requirements
- Identifies skills you already have
- Highlights missing skills to learn
- Calculates readiness score

### Career Roadmaps
- Pre-built templates for different roles
- Week-by-week learning plan
- Specific topics for each week
- Project-based learning recommendations
- Milestone tracking

## 🔐 Authentication Flow

1. User signs up with email/password
2. Password is hashed with bcryptjs
3. JWT tokens issued (access + refresh)
4. Access token expires in 7 days
5. Refresh token expires in 30 days
6. Token sent in Authorization header: `Bearer <token>`

## 📱 Frontend Technologies

- **React 19**: Modern UI framework
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Axios**: HTTP client
- **React Router**: Navigation

## 🛠️ Backend Technologies

- **Express.js**: Web framework
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Axios**: HTTP requests
- **CORS**: Cross-origin requests

## 🌟 Sample Career Paths

### Frontend Developer (12 weeks)
- Week 1: HTML & CSS fundamentals
- Week 2: JavaScript basics
- Week 3: Advanced JavaScript
- Week 4: React basics
- Weeks 5-8: React advanced
- Weeks 9-12: Full projects & deployment

### Backend Developer (12 weeks)
- Week 1: Node.js & Express
- Week 2: Database fundamentals
- Week 3: MongoDB & NoSQL
- Weeks 4-6: REST API development
- Weeks 7-10: Advanced backend
- Weeks 11-12: Deployment & DevOps

### Full Stack Developer (16 weeks)
- Weeks 1-4: Frontend foundations
- Weeks 5-8: Backend foundations
- Weeks 9-12: Integration & advanced
- Weeks 13-16: Professional development

## 🐛 Troubleshooting

### Backend not connecting
- Ensure backend is running on port 8000
- Check `.env` files in both frontend and backend
- Clear browser cache and localStorage

### GitHub/LeetCode fetch errors
- Ensure usernames are correct and public
- GitHub profiles must be public
- LeetCode accounts must have solved problems

### JWT token issues
- Tokens expire after 7 days
- Use refresh token to get new access token
- Clear localStorage if tokens are corrupted

## 📈 Future Enhancements

- [ ] MongoDB database integration
- [ ] Real-time progress tracking
- [ ] OpenAI/Claude integration for smarter AI
- [ ] Peer comparison features
- [ ] Email notifications
- [ ] Mobile app
- [ ] Interview prep questions
- [ ] Job recommendations

## 🚢 Deployment

### Backend (Heroku/Railway)
```bash
# Set environment variables
# Deploy using git
```

### Frontend (Vercel/Netlify)
```bash
# Build
npm run build

# Deploy dist folder
```

## 📝 Environment Variables

### Required
- `PORT` - Backend port (default: 8000)
- `JWT_SECRET` - Secret for JWT signing
- `VITE_API_URL` - Backend API URL

### Optional
- `NODE_ENV` - Environment (development/production)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under MIT License.

## 🙏 Acknowledgments

- GitHub API documentation
- LeetCode unofficial API
- Express.js community
- React documentation
- Tailwind CSS

## 📞 Support

For issues and questions:
1. Check existing issues on GitHub
2. Create detailed bug reports
3. Include logs and screenshots
4. Mention your environment (OS, Node version, etc)

## 🎓 Learning Resources

- [GitHub API Docs](https://docs.github.com/en/rest)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [JWT.io](https://jwt.io/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Happy Learning! Build amazing projects and ace those interviews! 🚀**
