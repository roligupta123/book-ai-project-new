# 📚 AI-Powered Book Insight Platform

## 🚀 Project Overview

This is a full-stack web application that allows users to explore books and generate intelligent insights such as summaries and recommendations.

The project is built as part of an internship assignment and demonstrates backend API development, frontend integration, and basic AI-like processing.

---

## ✨ Features

* 📖 View list of books
* 🧠 Generate short summary of books
* 🤝 Get recommended books
* ⚡ Fast and simple UI
* 🔗 REST API integration

---

## 🛠 Tech Stack

### 🔹 Backend

* Django
* Django REST Framework

### 🔹 Frontend

* React.js
* Axios

---

## 📂 Project Structure

```
book-ai-project/
│── backend/
│── frontend/
│── README.md
```

---

## ⚙️ How to Run the Project

### 🔹 Backend Setup

```
cd backend
pip install -r requirements.txt
python manage.py runserver
```

---

### 🔹 Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 📌 API Endpoints

| Method | Endpoint                   | Description         |
| ------ | -------------------------- | ------------------- |
| GET    | /api/books/                | Get all books       |
| GET    | /api/books/{id}/summary/   | Get book summary    |
| GET    | /api/books/{id}/recommend/ | Get recommendations |

---

## 🧠 AI Logic Used

Due to environment constraints, a lightweight NLP-based summarization approach is implemented to generate summaries from book descriptions.

---

## 📸 Demo

(Add screenshots or screen recording here if available)

---

## 🙌 Author

* Roli Gupta

---

## 📌 Note

This project is developed for learning and demonstration purposes as part of an internship assignment.

---
