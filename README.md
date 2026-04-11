# Rising Basketball Academy 🏀

Premier basketball academy in Kigali, Rwanda - Developing the next generation of African basketball talent.

## 🚀 Project Overview

A full-stack web application for Rising Basketball Academy featuring:
- **Player registration and management**
- **AI-powered player evaluation dashboard**
- **Training session scheduling**
- **Coach profiles and expertise**
- **Modern 2026 basketball trend design**

## 📁 Project Structure

```
rising-academy/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx        # Main application
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                 # Node.js backend
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env.example       # Environment variables
├── database_schema.sql     # PostgreSQL database setup
├── vercel.json            # Vercel deployment config
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **pg (node-postgres)** - Database client

### Design Features
- **Dark Mode** with vibrant orange accents
- **Kinetic Typography** - NBA-style bold headings
- **Rwandan Identity** - Subtle Imigongo patterns
- **Responsive Design** - Mobile-first approach

## 🗄️ Database Setup

1. **Install PostgreSQL** on your system
2. **Create database**:
   ```sql
   CREATE DATABASE rising_academy_db;
   ```
3. **Run the schema script** in pgAdmin:
   ```bash
   # Open database_schema.sql in pgAdmin and execute
   ```

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- PostgreSQL
- Git

### Backend Setup

1. **Navigate to server directory**:
   ```bash
   cd server
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Start the server**:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to client directory**:
   ```bash
   cd client
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 🌐 Deployment

### Vercel Deployment

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

The `vercel.json` configuration handles:
- Serverless functions for the Node.js backend
- Static build for the React frontend
- API routing and proxy

## 📊 API Endpoints

### Players
- `GET /api/players` - Get all players
- `POST /api/players/register` - Register new player
- `POST /api/players/evaluate` - AI player evaluation
- `POST /api/players/register-session` - Register for training session

### Training Sessions
- `GET /api/training-sessions` - Get all training sessions

### Coaches
- `GET /api/coaches` - Get all coaches

### Health Check
- `GET /api/health` - API health status

## 🤖 AI Player Evaluation

The application features an **agentic AI evaluation system** that:

1. **Analyzes player stats** (height, PPG, age, experience)
2. **Recommends training groups** (Beginner → Elite)
3. **Suggests optimal positions** based on physical attributes
4. **Provides personalized development paths**
5. **Recommends available training sessions**

## 🎨 Design System

### Colors
- **Primary Orange**: `#FF6B35` (Basketball orange)
- **Dark Background**: `#0A0A0A`
- **Gray Accent**: `#1A1A1A`
- **Rwandan Colors**: Yellow, Blue, Green accents

### Typography
- **Kinetic Headers**: Bebas Neue (NBA-style)
- **Body Text**: Inter (Clean, modern)

### Components
- **Glass Effect**: Translucent backgrounds with blur
- **Gradient Buttons**: Eye-catching CTAs
- **Hover Animations**: Smooth transitions
- **Imigongo Patterns**: Rwandan cultural elements

## 🏀 Features

### Player Management
- Online registration form
- Skill level assessment
- Position recommendations
- Progress tracking

### Training Programs
- Session scheduling
- Coach assignments
- Location management
- Attendance tracking

### AI Dashboard
- Real-time skill evaluation
- Personalized recommendations
- Development pathways
- Performance analytics

## 📱 Responsive Design

- **Mobile-first approach**
- **Touch-friendly interfaces**
- **Adaptive layouts**
- **Optimized performance**

## 🔒 Security Features

- **Input validation** on all forms
- **SQL injection prevention**
- **CORS configuration**
- **Environment variable protection**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Contact

**Rising Basketball Academy**
- 📍 Petit Stade, Kigali, Rwanda
- 📞 +250 788 123 456
- 📧 info@risingbasketball.rw

## 🏆 License

MIT License - Feel free to use this project for your basketball academy!

---

**Built with ❤️ for Rising Basketball Academy, Kigali**
