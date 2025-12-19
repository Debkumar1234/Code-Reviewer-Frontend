# 🚀 AI Code Reviewer (Frontend)

An **AI-powered code review web application** that analyzes source code and provides intelligent feedback, best practices, and improvement suggestions using **Google Gemini API**.

This repository contains the **frontend** of the application, built with **React**, offering a clean code editor, syntax highlighting, and a smooth user experience with a loading indicator during AI processing.

---

## ✨ Features

- 🧠 AI-based code review using **Google Gemini**
- ✍️ Syntax-highlighted code editor (**PrismJS**)
- 📝 Markdown-rendered review output
- ⏳ Loading popup with rotating spinner
- 🎨 Clean and responsive user interface
- 🔒 Secure backend API communication

---

## 🛠️ Technology Stack

### Frontend
- **React (Vite)**
- **Axios**
- **react-simple-code-editor**
- **PrismJS**
- **React Markdown**
- **CSS**

---

## 📂 Project Structure

```bash
src/
 ├── components/
 │   ├── LoaderModal.jsx
 │   └── LoaderModal.css
 ├── App.jsx
 ├── App.css
 └── main.jsx
```

## ⚙️ Local Setup
#### 1️⃣ Clone the repository
- git clone https://github.com/Debkumar1234/Code-Reviewer-Frontend.git

#### 2️⃣ Install dependencies
- npm install

#### 3️⃣ Run development server
- npm run dev


#### - The application will be available at:

- http://localhost:5173

## 🔗 Backend Information

The frontend communicates with a Node.js + Express backend through REST APIs.

#### Backend Responsibilities

- Handles code review requests

- Communicates with Google Gemini API

- Processes and returns structured review responses

#### Backend Deployment

- Platform: Render

- Live URL:
👉 https://code-reviewer-backend-uv2g.onrender.com

## 🚀 Deployment

- 🌐 Frontend deployed on Vercel

- 🖥️ Backend deployed on Render

- 🔁 Automatic CI/CD via GitHub integration (auto redeploy on push)

## 🌍 Live Application

- 🔗 Live Demo:
👉 https://code-reviewer-frontend-delta.vercel.app/

## 🧠 How It Works

1. User pastes code into the editor
1. Frontend sends the code to the backend API
1. Backend forwards the request to Gemini AI
1. AI analyzes the code and generates a detailed review
1. The review is displayed using Markdown formatting

## 📌 Future Enhancements

- User authentication
- Review history storage
- Multi-language code support
- Code quality scoring
- Export reviews as PDF

## 👨‍💻 Author

[**Debkumar Mallick**](https://github.com/Debkumar1234)

B.Tech Computer Science Engineering

Full Stack Developer | AI & ML Enthusiast

⭐ Support

If you like this project, consider giving it a ⭐ on GitHub — it really helps!
