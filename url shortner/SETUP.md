# URL Shortener - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database running
- npm or yarn package manager

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure database connection in `backend/db/config.js`:
```javascript
// Update connection details for your PostgreSQL setup
```

4. Start the backend server:
```bash
npm start
```
The backend will run on **http://localhost:3000**

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```
The frontend will run on **http://localhost:3000** (or next available port)

## 📋 Features

✨ **Modern UI**
- Clean, professional design with gradient backgrounds
- Responsive layout for all screen sizes
- Dark mode support

🔗 **URL Shortening**
- Instantly generate short URLs
- 8-character unique codes
- URL validation

📋 **Clipboard Management**
- One-click copy to clipboard
- Copy feedback animation

📊 **History Tracking**
- Automatically saves shortened URLs
- Persists in browser localStorage
- Clear history option

## 🔧 API Endpoints

### POST /api/create
Shorten a URL

**Request:**
```json
{
  "originalUrl": "https://example.com/very/long/url"
}
```

**Response:**
```json
{
  "id": "uuid",
  "long_url": "https://example.com/very/long/url",
  "short_url": "http://localhost:3000/abcd1234",
  "user_id": "12345"
}
```

### GET /api/getUrl
Retrieve original URL from short URL

**Query Parameters:**
- `shortUrl`: The short URL to look up

## 🎨 UI Highlights

- **Header**: Branding with gradient logo
- **Input Form**: URL input with inline submit button
- **Success Message**: Green notification with copy button
- **Error Messages**: Red notifications with clear error text
- **History Section**: List of all shortened URLs with copy buttons
- **Features Grid**: Visual representation of app capabilities

## 💾 Data Storage

- **Frontend**: Browser localStorage (urlHistory)
- **Backend**: PostgreSQL database (urls table)

## ⚙️ Environment variables (if needed)

Consider creating a `.env` file for configuration:
```
DATABASE_URL=postgresql://user:password@localhost:5432/urlshortener
BACKEND_PORT=3000
FRONTEND_PORT=3001
```

## 🐛 Troubleshooting

**CORS Error**: Make sure backend has CORS enabled (already configured)

**Database Connection**: Verify PostgreSQL is running and connection string is correct

**Port Already in Use**: Change the port in app.js or next.config.ts

## 📦 Dependencies

**Backend:**
- express 5.2.1
- pg 8.20.0 (PostgreSQL)
- nanoid 5.1.7 (Generate short codes)
- uuid 13.0.0
- cors 2.8.5
- nodemon 3.1.14

**Frontend:**
- next 16.2.1
- react 19.2.4
- tailwindcss 4
- typescript 5

## 🎯 Next Steps

1. Start backend: `npm start` (from backend folder)
2. Start frontend: `npm run dev` (from frontend folder)
3. Open browser to frontend URL
4. Enter a URL and click "Shorten"
5. Use the shortened URL!

---

Happy shortening! 🎉
