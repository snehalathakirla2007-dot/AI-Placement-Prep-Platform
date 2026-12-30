# 🚀 AI Placement Prep Platform

An AI-powered full-stack web application designed to help students prepare for campus placements and technical interviews through a centralized learning platform.

The platform integrates artificial intelligence, progress tracking, interview preparation, and structured learning resources to simplify the placement preparation journey.

## 🎯 Project Objective

The main objective of this project is to provide students with a single platform where they can improve their technical skills, analyze resumes, practice interviews, and track their placement preparation progress.

## ✨ Key Features

### 📊 Dashboard
- Centralized placement preparation dashboard.
- Easy navigation between preparation modules.

### 💻 DSA Progress Tracker
- Add, update, and delete DSA topics.
- Track solved and total problems.
- Visualize preparation progress using charts.

### 📄 AI Resume Analyzer
- AI-powered resume analysis.
- Receive feedback to improve resume quality.
- Identify areas that require improvement.

### 🤖 AI Mock Interview
- Dynamically generated interview questions using Google Gemini AI.
- Topic-based multiple-choice questions.
- Answer evaluation and explanations.
- Practice technical interview concepts.

### 🗺️ Learning Roadmap
- Structured learning paths.
- Step-by-step placement preparation guidance.
- Organized technical skill development.

### 🏢 Company Preparation
- Company-specific preparation resources.
- Technical interview preparation guidance.

### 📚 Core Subjects Preparation
- Database Management Systems (DBMS).
- Operating Systems (OS).
- Computer Networks (CN).
- Object-Oriented Programming (OOP).

### 🔐 User Authentication
- User registration and login.
- JWT-based authentication.
- Password management functionality.

## 🛠️ Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Artificial Intelligence | Google Gemini API |
| Authentication | JWT, bcrypt |
| Data Visualization | Chart.js |
| Version Control | Git, GitHub |
| Development Tool | Visual Studio Code |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[MongoDB Database]
    C --> E[Google Gemini AI]
    D --> C
    E --> C
    C --> B
```

## 📂 Project Structure

```text
AI-Placement-Prep-Platform/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── CompanyPreparation.js
│   │   │   ├── CoreSubjects.js
│   │   │   ├── Interview.jsx
│   │   │   └── Roadmap.jsx
│   │   ├── Dashboard.js
│   │   ├── DSATracker.js
│   │   ├── ResumeAnalyzer.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── App.js
│   └── package.json
│
├── server/
│   ├── models/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Google Gemini API Key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/snehalathakirla2007-dot/AI-Placement-Prep-Platform.git
cd AI-Placement-Prep-Platform
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm start
```

### 4. Access the Application

Open the following URL in your browser:

```text
http://localhost:3000
```

Make sure MongoDB and the backend server are running.

## 📸 Project Screenshots

### 1. Login Page
![Login Page](screenshots/login.png)

### 2. Dashboard
![Dashboard](screenshots/dashboard1.png)

![Dashboard Features](screenshots/dashboard2.png)

### 3. DSA Progress Tracker
![DSA Tracker](screenshots/dsatracker.png)

### 4. AI Resume Analyzer
![Resume Analyzer](screenshots/resumeanalyzer.png)

### 5. AI Mock Interview
![AI Mock Interview](screenshots/aimockinterview.png)

### 6. Learning Roadmap
![Learning Roadmap](screenshots/Roadmap.png)

### 7. Company Preparation
![Company Preparation](screenshots/companypreparation.png)

### 8. Core Subjects Preparation
![Core Subjects](screenshots/coresubjects.png)

### 9. My Activity and Progress Analytics
![My Activity](screenshots/activity.png)

## 🌟 Future Enhancements

- AI-powered personalized study recommendations.
- Advanced placement preparation analytics.
- Voice-based mock interviews.
- Personalized coding assessments.
- Performance-based learning recommendations.
- Cloud deployment.

## 📖 Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- REST API development and integration.
- MongoDB database management.
- User authentication and authorization.
- Generative AI API integration.
- Data visualization.
- Debugging and problem-solving.
- Git and GitHub version control.

## 👩‍💻 Developer

**Kirla Snehalatha**

B.Tech - Information Technology

Shri Vishnu Engineering College for Women

GitHub: [snehalathakirla2007-dot](https://github.com/snehalathakirla2007-dot)

---

⭐ If you find this project useful, consider giving it a star!