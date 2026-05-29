/**
 * BOOKRECOM – API Service Layer
 * Centralises all HTTP calls to the FastAPI backend.
 */

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
});

/**
 * Get dataset statistics (total books, authors, genres).
 */
export const getStats = () => api.get('/stats').then(r => r.data);

/**
 * Get featured (most popular) books.
 * @param {number} n – number of books to return
 */
export const getFeaturedBooks = (n = 12) =>
  api.get('/featured', { params: { n } }).then(r => r.data);

/**
 * Full-text search for books.
 * @param {string} query – search term
 * @param {number} limit
 */
export const searchBooks = (query, limit = 20) =>
  api.get('/search', { params: { q: query, limit } }).then(r => r.data);

/**
 * Autocomplete suggestions (lightweight).
 * @param {string} query
 * @param {number} limit
 */
export const getSuggestions = (query, limit = 8) =>
  api.get('/suggestions', { params: { q: query, limit } }).then(r => r.data);

/**
 * Filter books by genre(s).
 * @param {string[]} genres
 * @param {number} limit
 */
export const filterBooks = (genres = [], limit = 50) =>
  api.get('/filter', { params: { genres: genres.join(','), limit } }).then(r => r.data);

/**
 * Get AI-powered recommendations for a given book.
 * @param {string} bookId
 * @param {number} topN
 */
export const getRecommendations = (bookId, topN = 10) =>
  api.get(`/recommendations/${bookId}`, { params: { top_n: topN } }).then(r => r.data);

/**
 * Get full details for a single book.
 * @param {string} bookId
 */
export const getBookDetails = (bookId) =>
  api.get(`/books/${bookId}`).then(r => r.data);

/**
 * Fetch a book cover URL from Google Books API using title and author.
 * Includes a basic in-memory cache to prevent duplicate requests.
 */
const coverCache = new Map();

export const fetchBookCover = async (title, author) => {
  const key = `${title}-${author}`;
  if (coverCache.has(key)) return coverCache.get(key);
  
  try {
    // We use Open Library instead of Google Books as Google Books has strict anonymous rate limits
    const query = encodeURIComponent(`${title} ${author}`);
    const res = await fetch(`https://openlibrary.org/search.json?q=${query}&limit=1`);
    const data = await res.json();
    
    if (data.docs && data.docs.length > 0 && data.docs[0].cover_i) {
      const coverId = data.docs[0].cover_i;
      const url = `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
      coverCache.set(key, url);
      return url;
    }
  } catch (err) {
    console.error("Failed to fetch cover for", title, err);
  }
  
  coverCache.set(key, null);
  return null;
};

export default api;
