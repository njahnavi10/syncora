# 🚀 Syncora – AI Powered Event Management Platform

Syncora is a full-stack MERN application designed to simplify event planning, collaboration, and management through role-based workflows, analytics, and AI-powered automation.

## 🌐 Live Demo

Frontend: https://syncoraa.netlify.app/

Backend: https://syncora-backend-nmob.onrender.com

---

## ✨ Features

### 👥 Multi-Role Authentication
- Organizer
- Participant
- Volunteer
- Sponsor

### 📅 Event Management
- Create events
- View events
- Update/Delete events
- Event registration workflow

### 📋 Volunteer Kanban Board
- Task allocation system
- Task status tracking
- Drag-and-drop workflow management

### 🤝 Sponsor Management
- Sponsor dashboard
- Sponsorship request handling

### 📊 Budget Analytics Dashboard
- Budget visualization
- Interactive charts
- Event expense tracking

### 🤖 AI Integration
- AI-powered event description generation
- Google Gemini API integration
- Fallback handling for API quota limits

### 🎨 Modern UI
- Dark theme interface
- Responsive design
- Clean dashboard layout

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### AI
- Google Gemini API

### Deployment
- Frontend: Netlify
- Backend: Render

---

## 📂 Project Structure

```plaintext
event-platform
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middleware
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/njahnavi10/syncora.git
cd syncora
```

### Backend Setup

```bash
cd server
npm install
npm run dev
```

Create `.env`

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
GEMINI_API_KEY=your_api_key
PORT=5000
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## 🔑 Environment Variables

Required environment variables:

```env
MONGO_URI
JWT_SECRET
GEMINI_API_KEY
PORT
```

## 🚀 Future Improvements

- QR Ticketing System
- Certificate Download Feature
- Enhanced AI Recommendations
- Notification System
- Advanced Analytics

---

## 👩‍💻 Author

**Jahnavi N**

GitHub: https://github.com/njahnavi10

LinkedIn:https://www.linkedin.com/in/nunna-jahnavi-69a2273a4/

---

## 📄 License

This project is developed for learning, project showcase, and internship challenge participation.
