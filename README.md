# BOOKRECOM – AI-Based Library Book Recommendation System

> Developed by **Anirudh M** | Contact: 9740875873

An AI-powered library platform that suggests books using **Content-Based Filtering** with **TF-IDF Vectorization** and **Cosine Similarity**.

---

## 🚀 Features

- **AI Recommendations** – Content-based filtering using TF-IDF + Cosine Similarity
- **Smart Search** – Full-text search with autocomplete suggestions
- **Genre Filtering** – Multi-select genre filter with dynamic results
- **Book Details** – Detailed view with metadata and similar books
- **Modern UI** – Dark theme, glassmorphism, smooth animations (Framer Motion)
- **Responsive** – Works on Desktop, Tablet, and Mobile

---

## 🛠️ Tech Stack

| Layer     | Technologies                                          |
|-----------|------------------------------------------------------|
| Frontend  | React.js, Tailwind CSS, Framer Motion, React Router |
| Backend   | Python FastAPI, Pandas, Scikit-learn                 |
| ML Engine | TF-IDF Vectorizer, Cosine Similarity                |

---

## 📁 Folder Structure

```
lib rec/
├── backend/
│   ├── main.py                # FastAPI server & API endpoints
│   ├── recommender.py         # Recommendation engine (TF-IDF + Cosine Sim)
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── ScrollToTop.jsx
│   │   │   └── LoadingSkeleton.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── SearchPage.jsx
│   │   │   ├── BookDetailPage.jsx
│   │   │   └── AboutPage.jsx
│   │   ├── services/          # API service layer
│   │   │   └── api.js
│   │   ├── App.jsx            # Root component with routing
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── library_book_dataset_1000.csv   # Dataset
└── README.md
```

---

## 🔧 Installation & Setup

### Prerequisites

- **Node.js** (v18+) and **npm**
- **Python** (v3.10+) and **pip**

### 1. Clone & Navigate

```bash
cd "lib rec"
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### 4. Start the Application

**Terminal 1 – Backend** (runs on `http://localhost:8000`):

```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 – Frontend** (runs on `http://localhost:3000`):

```bash
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 📡 API Endpoints

| Method | Endpoint                          | Description                    |
|--------|-----------------------------------|--------------------------------|
| GET    | `/api/stats`                      | Dataset statistics             |
| GET    | `/api/featured?n=12`              | Top-N popular books            |
| GET    | `/api/search?q=...&limit=20`      | Full-text search               |
| GET    | `/api/suggestions?q=...`          | Autocomplete suggestions       |
| GET    | `/api/filter?genres=...&limit=50` | Filter by genre(s)             |
| GET    | `/api/recommendations/{book_id}`  | AI recommendations for a book  |
| GET    | `/api/books/{book_id}`            | Single book details            |
| GET    | `/api/health`                     | Health check                   |

---

## 🧠 How the Recommendation Engine Works

1. **Load Dataset** – CSV/Excel file with book metadata
2. **Data Cleaning** – Handle missing values, normalise text
3. **Feature Engineering** – Combine title, author, genre, description, keywords
4. **TF-IDF Vectorization** – Convert text to numerical vectors
5. **Cosine Similarity** – Compute pairwise similarity matrix
6. **Top-N Results** – Return most similar books ranked by score

---

## 📦 Deployment

### Build for Production

```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`. Serve them with any static file server or configure FastAPI to serve them.

---

## 📜 License

© 2026 BOOKRECOM – Developed by Anirudh M
