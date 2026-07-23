# 🚀 Divyansh Singh | Full-Stack Developer Portfolio

A highly optimized, dynamically driven personal portfolio designed to showcase software engineering projects, AI integrations, and technical expertise. Built from the ground up with a custom secure admin dashboard for seamless content management.

---

## ✨ Key Features

* **Dynamic UI/UX:** Premium Light/Dark mode implementation with a modern glassmorphic aesthetic.
* **JWT-Secured Admin Panel:** A hidden, authenticated dashboard that allows the admin to securely add, edit, and manage portfolio content without touching the codebase.
* **Robust Backend Architecture:** Powered by a Python FastAPI server for high-speed data delivery and secure credential management.
* **Cloud Media Optimization:** Integrated with ImageKit to automatically compress, optimize, and serve high-quality project images globally.

---

## 🛠️ Tech Stack

**Frontend**
* React.js (Vite)
* Tailwind CSS (Class-based Dark Mode)
* Context API for State Management

**Backend & Storage**
* Python 3
* FastAPI
* Passlib/Bcrypt (Password Hashing)
* JWT (JSON Web Tokens) Authentication
* ImageKit (Cloud CDN)

---

## 👨‍💻 About the Developer

I am a Backend & AI Software Engineer and B.Tech (CSE) AI student, specializing in bridging intelligent models with performant web architectures. My experience spans from architecting scalable microservices and robust data pipelines to leading campus tech initiatives. 

**Highlights:**
* Ex-Google Student Ambassador
* Amazon Web Services Student Builder Campus Leader
* Developer of the BBD KARS - STUDENTS AI BOT (Team RoboX)

---

## ⚙️ Local Development Setup

To run this project locally, you will need Node.js and Python installed.

**1. Clone the repository:**
```bash
git clone [https://github.com/Divyansh-Code06/portfolio-fullstack.git]



2. Setup the Backend:
 cd backend
python -m venv myenv
source myenv/Scripts/activate  # On Windows
pip install -r requirements.txt
uvicorn main:app --reload

Setup the Frontend (in a new terminal):
cd frontend
npm install
npm run dev