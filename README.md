# MERN CRUD - Book Store Application

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing a book collection with complete CRUD operations.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API with MVC architecture
- ✅ MongoDB Atlas cloud database
- ✅ Complete CRUD operations
- ✅ Input validation and error handling
- ✅ CORS enabled

### Frontend (React + Tailwind CSS)
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Book listing with search functionality
- ✅ Add/Edit book forms
- ✅ Delete confirmation
- ✅ Loading states and error handling
- ✅ Smooth animations and transitions
- ✅ Mobile-responsive design

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone or Navigate to Project
```bash
cd MERN_CRUD_BOOKSTORE
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `.env` file in server folder:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Start backend server:
```bash
npm start
```

Server runs on: `http://localhost:5000`

### 3. Frontend Setup
```bash
cd client
npm install
```

Start frontend dev server:
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 🎯 Usage

1. **Start Backend:** `cd server && npm start`
2. **Start Frontend:** `cd client && npm run dev`
3. **Open Browser:** Navigate to `http://localhost:5173`

### CRUD Operations

- **Create:** Click "Add Book" button → Fill form → Submit
- **Read:** View all books on home page, use search bar to filter
- **Update:** Click "Edit" on any book → Modify fields → Save
- **Delete:** Click "Delete" on any book → Confirm deletion

## 📁 Project Structure

```
MERN_CRUD/
├── server/                 # Backend
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── controllers/
│   │   └── bookController.js  # Business logic
│   ├── models/
│   │   └── Book.js        # Mongoose schema
│   ├── routes/
│   │   └── bookRoutes.js  # API routes
│   ├── .env               # Environment variables
│   ├── server.js          # Entry point
│   └── package.json
│
└── client/                # Frontend
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── BookList.jsx
    │   │   ├── BookForm.jsx
    │   │   └── BookCard.jsx
    │   ├── services/
    │   │   └── api.js     # API calls
    │   ├── App.jsx        # Main app
    │   └── index.css      # Tailwind styles
    ├── tailwind.config.js
    └── package.json
```

## 🎨 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Create new book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

## 🧪 Testing

### Backend Tests
```bash
cd server
node test-connection.js  # Test MongoDB connection
node test-api.js         # Test all CRUD endpoints
```

### Manual Testing
1. Open `http://localhost:5173` in browser
2. Test creating, reading, updating, and deleting books
3. Verify responsive design on mobile

## 🎨 Design Features

- Modern gradient backgrounds
- Glassmorphism card effects
- Smooth hover animations
- Responsive grid layout
- Loading spinners
- Error messages with icons
- Search functionality
- Stock status badges
- Price display

## 📝 Book Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | String | Yes | Book title |
| author | String | Yes | Author name |
| isbn | String | No | ISBN number |
| publishedYear | Number | No | Publication year |
| genre | String | No | Book genre |
| description | String | No | Description |
| price | Number | No | Price in USD |
| inStock | Boolean | No | Availability |

## 🚀 Deployment

### Backend (Render/Heroku)
1. Push code to GitHub
2. Connect to Render/Heroku
3. Add environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Connect to Vercel/Netlify
3. Update API base URL
4. Deploy

## 🔧 Troubleshooting

See `server/TROUBLESHOOTING.md` for common issues and solutions.

## 📄 License

MIT

## 👨‍💻 Author

Created with ❤️ using MERN stack
