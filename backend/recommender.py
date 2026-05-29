"""
BOOKRECOM - AI-Based Book Recommendation Engine
Uses TF-IDF Vectorization and Cosine Similarity for Content-Based Filtering.
Developed by Anirudh M
"""

import os
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Dict, Optional


class BookRecommender:
    """
    Content-Based Book Recommendation Engine.
    Generates recommendations using TF-IDF vectors and Cosine Similarity
    computed from book metadata (title, author, genre, sub-genre, description, keywords).
    """

    def __init__(self):
        self.df: Optional[pd.DataFrame] = None
        self.tfidf_matrix = None
        self.cosine_sim = None
        self.vectorizer = TfidfVectorizer(stop_words="english", max_features=5000)
        self.is_loaded = False

    # ------------------------------------------------------------------
    # Data Loading & Preprocessing
    # ------------------------------------------------------------------

    def load_dataset(self, filepath: str) -> Dict:
        """
        Load a CSV/Excel dataset, clean it, and build the TF-IDF model.
        Returns summary statistics about the loaded data.
        """
        ext = os.path.splitext(filepath)[1].lower()
        if ext in (".xlsx", ".xls"):
            self.df = pd.read_excel(filepath)
        else:
            self.df = pd.read_csv(filepath, encoding="utf-8", on_bad_lines="skip")

        self._preprocess()
        self._build_tfidf()
        self.is_loaded = True

        return self.get_statistics()

    def _preprocess(self):
        """Clean the dataframe: fill missing values, normalise text columns."""
        text_cols = [
            "Title", "Author_Name", "Genre", "Sub_Genre",
            "Book_Description", "Keywords",
        ]
        for col in text_cols:
            if col in self.df.columns:
                self.df[col] = self.df[col].fillna("").astype(str).str.strip()

        # Ensure numeric columns are numeric
        for col in ["Average_Rating", "Number_of_Ratings", "Number_of_Pages", "Popularity_Score", "Publication_Year"]:
            if col in self.df.columns:
                self.df[col] = pd.to_numeric(self.df[col], errors="coerce").fillna(0)

        # Build a combined text feature for TF-IDF
        self.df["combined_features"] = (
            self.df.get("Title", "") + " " +
            self.df.get("Author_Name", "") + " " +
            self.df.get("Genre", "") + " " +
            self.df.get("Sub_Genre", "") + " " +
            self.df.get("Book_Description", "") + " " +
            self.df.get("Keywords", "")
        ).str.lower()

    def _build_tfidf(self):
        """Build TF-IDF matrix and precompute the cosine-similarity matrix."""
        self.tfidf_matrix = self.vectorizer.fit_transform(self.df["combined_features"])
        # For datasets up to ~5 000 books the full sim matrix fits easily in RAM.
        self.cosine_sim = cosine_similarity(self.tfidf_matrix, self.tfidf_matrix)

    # ------------------------------------------------------------------
    # Public API helpers
    # ------------------------------------------------------------------

    def get_statistics(self) -> Dict:
        """Return high-level dataset statistics."""
        if self.df is None:
            return {"total_books": 0, "total_authors": 0, "total_genres": 0, "genres": []}

        genres = sorted(self.df["Genre"].unique().tolist()) if "Genre" in self.df.columns else []
        return {
            "total_books": len(self.df),
            "total_authors": self.df["Author_Name"].nunique() if "Author_Name" in self.df.columns else 0,
            "total_genres": len(genres),
            "genres": genres,
        }

    def get_featured_books(self, n: int = 12) -> List[Dict]:
        """Return top-N books by popularity score for the featured section."""
        if self.df is None or self.df.empty:
            return []
        sorted_df = self.df.sort_values("Popularity_Score", ascending=False).head(n)
        return self._rows_to_dicts(sorted_df)

    def search_books(self, query: str, limit: int = 20) -> List[Dict]:
        """
        Full-text search across title, author, genre, sub-genre, and keywords.
        Returns up to *limit* matching books ordered by relevance.
        """
        if self.df is None or not query:
            return []

        q = query.lower()
        mask = self.df["combined_features"].str.contains(q, case=False, na=False)
        results = self.df[mask].head(limit)
        return self._rows_to_dicts(results)

    def search_suggestions(self, query: str, limit: int = 8) -> List[Dict]:
        """Return lightweight suggestions for autocomplete."""
        if self.df is None or not query:
            return []

        q = query.lower()
        mask = (
            self.df["Title"].str.lower().str.contains(q, na=False) |
            self.df["Author_Name"].str.lower().str.contains(q, na=False)
        )
        results = self.df[mask].head(limit)
        return [{"id": r["Book_ID"], "title": r["Title"], "author": r["Author_Name"]}
                for _, r in results.iterrows()]

    def filter_books(self, genres: Optional[List[str]] = None, limit: int = 50) -> List[Dict]:
        """Filter books by one or more genres."""
        if self.df is None:
            return []

        filtered = self.df
        if genres:
            filtered = filtered[filtered["Genre"].isin(genres)]

        return self._rows_to_dicts(filtered.head(limit))

    def get_recommendations(self, book_id: str, top_n: int = 10) -> List[Dict]:
        """
        Given a book_id, return the top-N most similar books
        using the precomputed cosine-similarity matrix.
        Each result includes a similarity_score field.
        """
        if self.df is None or self.cosine_sim is None:
            return []

        idx_matches = self.df.index[self.df["Book_ID"] == book_id].tolist()
        if not idx_matches:
            return []

        idx = idx_matches[0]
        sim_scores = list(enumerate(self.cosine_sim[idx]))
        # Sort descending, skip self (index 0 after sort)
        sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)[1: top_n + 1]

        results = []
        for i, score in sim_scores:
            book = self._row_to_dict(self.df.iloc[i])
            book["similarity_score"] = round(float(score), 4)
            results.append(book)
        return results

    def get_book_details(self, book_id: str) -> Optional[Dict]:
        """Return full details for a single book."""
        if self.df is None:
            return None

        matches = self.df[self.df["Book_ID"] == book_id]
        if matches.empty:
            return None
        return self._row_to_dict(matches.iloc[0])

    # ------------------------------------------------------------------
    # Internal helpers
    # ------------------------------------------------------------------

    def _row_to_dict(self, row) -> Dict:
        """Convert a single DataFrame row to a JSON-safe dictionary."""
        return {
            "id": str(row.get("Book_ID", "")),
            "title": str(row.get("Title", "")),
            "author": str(row.get("Author_Name", "")),
            "genre": str(row.get("Genre", "")),
            "sub_genre": str(row.get("Sub_Genre", "")),
            "year": int(row.get("Publication_Year", 0)),
            "publisher": str(row.get("Publisher", "")),
            "language": str(row.get("Language", "")),
            "isbn": str(row.get("ISBN", "")),
            "rating": float(row.get("Average_Rating", 0)),
            "num_ratings": int(row.get("Number_of_Ratings", 0)),
            "pages": int(row.get("Number_of_Pages", 0)),
            "availability": str(row.get("Availability_Status", "")),
            "popularity": float(row.get("Popularity_Score", 0)),
            "age_group": str(row.get("Recommended_Age_Group", "")),
            "description": str(row.get("Book_Description", "")),
            "keywords": str(row.get("Keywords", "")),
        }

    def _rows_to_dicts(self, df: pd.DataFrame) -> List[Dict]:
        """Convert multiple DataFrame rows to a list of dictionaries."""
        return [self._row_to_dict(row) for _, row in df.iterrows()]
