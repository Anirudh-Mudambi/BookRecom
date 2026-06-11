"""
BOOKRECOM - FastAPI Backend Server
Provides REST APIs for book search, filtering, recommendations, and details.
Developed by Anirudh M
"""

import os
from typing import List, Optional
from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from recommender import BookRecommender

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

# Dataset path – change this or set the DATASET_PATH env var
DATASET_PATH = os.environ.get(
    "DATASET_PATH",
    os.path.join(os.path.dirname(os.path.dirname(__file__)), "library_book_dataset_1000.csv"),
)

# ---------------------------------------------------------------------------
# FastAPI application
# ---------------------------------------------------------------------------

app = FastAPI(
    title="BOOKRECOM API",
    description="AI-Based Library Book Recommendation System API",
    version="1.0.0",
)

# Allow the React dev server to call us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instantiate the recommendation engine (singleton)
recommender = BookRecommender()

# ---------------------------------------------------------------------------
# Startup event – load dataset automatically
# ---------------------------------------------------------------------------

@app.on_event("startup")
async def startup_event():
    """Load the dataset when the server starts."""
    if os.path.exists(DATASET_PATH):
        print(f"[BOOKRECOM] Loading dataset from {DATASET_PATH} ...")
        recommender.load_dataset(DATASET_PATH)
        stats = recommender.get_statistics()
        print(f"[BOOKRECOM] Loaded {stats['total_books']} books, "
              f"{stats['total_authors']} authors, {stats['total_genres']} genres.")
    else:
        print(f"[BOOKRECOM] WARNING: Dataset not found at {DATASET_PATH}")

# ---------------------------------------------------------------------------
# Response models
# ---------------------------------------------------------------------------

class StatsResponse(BaseModel):
    total_books: int
    total_authors: int
    total_genres: int
    genres: List[str]

# ---------------------------------------------------------------------------
# API Endpoints
# ---------------------------------------------------------------------------

@app.get("/api/stats", response_model=StatsResponse, tags=["General"])
async def get_statistics():
    """Return dataset statistics (total books, authors, genres)."""
    return recommender.get_statistics()


@app.get("/api/featured", tags=["Books"])
async def get_featured_books(n: int = Query(12, ge=1, le=50)):
    """Return the top-N most popular books for the featured section."""
    return recommender.get_featured_books(n)


@app.get("/api/search", tags=["Search"])
async def search_books(q: str = Query(..., min_length=1), limit: int = Query(20, ge=1, le=100)):
    """Full-text search across all book metadata fields."""
    results = recommender.search_books(q, limit)
    return {"query": q, "count": len(results), "results": results}


@app.get("/api/suggestions", tags=["Search"])
async def search_suggestions(q: str = Query(..., min_length=1), limit: int = Query(8, ge=1, le=20)):
    """Lightweight autocomplete suggestions (title + author only)."""
    return recommender.search_suggestions(q, limit)


@app.get("/api/filter", tags=["Books"])
async def filter_books(
    genres: Optional[str] = Query(None, description="Comma-separated genre names"),
    limit: int = Query(50, ge=1, le=200),
):
    """Filter books by genre(s). Pass genres as a comma-separated string."""
    genre_list = [g.strip() for g in genres.split(",") if g.strip()] if genres else None
    results = recommender.filter_books(genre_list, limit)
    return {"genres": genre_list, "count": len(results), "results": results}


@app.get("/api/recommendations/{book_id}", tags=["Recommendations"])
async def get_recommendations(book_id: str, top_n: int = Query(10, ge=1, le=30)):
    """Get top-N content-based recommendations for a given book."""
    recs = recommender.get_recommendations(book_id, top_n)
    if not recs:
        raise HTTPException(status_code=404, detail="Book not found or no recommendations available.")
    return {"book_id": book_id, "count": len(recs), "recommendations": recs}


@app.get("/api/books/{book_id}", tags=["Books"])
async def get_book_details(book_id: str):
    """Get full details for a single book by its ID."""
    book = recommender.get_book_details(book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found.")
    return book


# ---------------------------------------------------------------------------
# Health check
# ---------------------------------------------------------------------------

@app.get("/api/health", tags=["General"])
async def health_check():
    """Simple health-check endpoint."""
    return {
        "status": "ok",
        "dataset_loaded": recommender.is_loaded,
        "total_books": recommender.get_statistics()["total_books"] if recommender.is_loaded else 0,
    }


# ---------------------------------------------------------------------------
# Static Frontend Serving
# ---------------------------------------------------------------------------

from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Find the path to the frontend dist directory
FRONTEND_DIR = os.path.join(
    os.path.dirname(os.path.dirname(__file__)), "frontend", "dist"
)

if os.path.exists(FRONTEND_DIR):
    print(f"[BOOKRECOM] Serving static frontend files from {FRONTEND_DIR}")
    
    # Mount the assets directory specifically
    assets_dir = os.path.join(FRONTEND_DIR, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")
        
    # Catch-all route to serve other static files or fallback to index.html for React Router
    @app.get("/{path_name:path}", tags=["Static"])
    async def catch_all(path_name: str):
        # Prevent catching API requests that aren't defined
        if path_name.startswith("api"):
            raise HTTPException(status_code=404, detail="API endpoint not found")
            
        file_path = os.path.join(FRONTEND_DIR, path_name)
        if os.path.isfile(file_path):
            return FileResponse(file_path)
            
        return FileResponse(os.path.join(FRONTEND_DIR, "index.html"))
else:
    print(f"[BOOKRECOM] WARNING: Frontend build folder not found at {FRONTEND_DIR}. "
          f"Static files will not be served.")
