# Mini News Platform

A polished full-stack mini news posting platform built with Node.js, Express, MongoDB, and React. It allows users to publish news stories and browse them with search capabilities.

## Features

- Create news articles with headline, content, and category
- List news posts in reverse chronological order
- Search news by keyword
- Responsive React UI
- Clean REST API structure
- MongoDB-backed persistence

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose

### Frontend
- React
- Vite
- Axios

## Project Structure

```text
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
  server.js

frontend/
  src/
  public/
  index.html
  package.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd degitalMedia
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 4. Start the backend

```bash
cd ../backend
npm run dev
```

The backend will run at:
- http://localhost:5000

### 5. Start the frontend

```bash
cd ../frontend
npm run dev
```

The frontend will run at:
- http://localhost:3000

## API Endpoints

### Create news
```http
POST /api/news
Content-Type: application/json

{
  "title": "Breaking News",
  "content": "A major update happened today.",
  "category": "General"
}
```

### Get all news
```http
GET /api/news
```

### Search news
```http
GET /api/news/search?q=tech
```

## Environment Variables

Create a .env file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/newsapp
NODE_ENV=development
```

## Deployment Options

### Option 1: Render
- Deploy the backend as a web service
- Deploy the frontend as a static site
- Set environment variables in the Render dashboard

### Option 2: Vercel + Render
- Frontend: Vercel
- Backend: Render
- Use the deployed backend URL in the frontend API configuration

### Option 3: Railway / Fly.io
- Deploy both services with managed databases

## Notes

This app is designed as a practical coding test project and can be extended with:
- authentication
- image uploads
- pagination improvements
- elastic search integration
- admin dashboard
