# Multi-stage build for React frontend and FastAPI backend
FROM node:18-alpine AS frontend-builder
WORKDIR /app/frontend

# Install dependencies first (for docker layer caching)
COPY frontend/package*.json ./
RUN npm install

# Build the frontend
COPY frontend/ ./
RUN npm run build

# Second stage: Python FastAPI backend
FROM python:3.10-slim
WORKDIR /app

# Install dependencies
COPY backend/requirements.txt ./backend/
RUN pip install --no-cache-dir -r backend/requirements.txt

# Copy built frontend assets
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

# Copy dataset and backend source code
COPY library_book_dataset_1000.csv ./
COPY backend/ ./backend

# Expose port (documented only, as hosting providers bind dynamically)
EXPOSE 8000

# Start FastAPI server using uvicorn, support dynamic port binding from environment variables
CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
