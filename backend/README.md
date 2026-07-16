# Mini News Platform Backend

## Overview

This is the backend service for the Mini News Platform. It provides REST APIs for creating, listing, and searching news articles stored in MongoDB.

## Features

- Create news articles
- Fetch latest news with pagination
- Search articles by keyword
- MongoDB-based persistence
- Clean error handling and validation

## Setup

1. Install dependencies
   ```bash
   npm install
   ```

2. Create a .env file
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/newsapp
   NODE_ENV=development
   ```

3. Start the server
   ```bash
   npm run dev
   ```

## API Endpoints

### Create a news article
```http
POST /api/news
Content-Type: application/json

{
  "title": "Breaking News",
  "content": "Important update from the field.",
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

## Deployment

This backend can be deployed to services such as Render, Railway, or Fly.io. Make sure to set the environment variables in the deployment dashboard.
