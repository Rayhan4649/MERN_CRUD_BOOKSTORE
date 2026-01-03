# Book Store API - MERN CRUD Application

A RESTful API built with Node.js, Express, and MongoDB Atlas for managing book information.

## 🚀 Features

- ✅ Create, Read, Update, and Delete (CRUD) operations for books
- ✅ MongoDB Atlas cloud database integration
- ✅ Input validation and error handling
- ✅ RESTful API design
- ✅ CORS enabled for frontend integration

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## 🛠️ Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Environment variables are already configured in `.env` file

## 🎯 Running the Server

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Base URL
```
http://localhost:5000
```

### Books Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a single book by ID |
| POST | `/api/books` | Create a new book |
| PUT | `/api/books/:id` | Update a book by ID |
| DELETE | `/api/books/:id` | Delete a book by ID |

### Example Requests

#### 1. Get All Books
```bash
GET http://localhost:5000/api/books
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

#### 2. Get Single Book
```bash
GET http://localhost:5000/api/books/:id
```

#### 3. Create New Book
```bash
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "publishedYear": 1925,
  "genre": "Classic Fiction",
  "description": "A story of the fabulously wealthy Jay Gatsby and his love for Daisy Buchanan",
  "price": 15.99,
  "inStock": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "_id": "...",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    ...
  }
}
```

#### 4. Update Book
```bash
PUT http://localhost:5000/api/books/:id
Content-Type: application/json

{
  "price": 19.99,
  "inStock": false
}
```

#### 5. Delete Book
```bash
DELETE http://localhost:5000/api/books/:id
```

## 📊 Book Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | String | Yes | Book title |
| author | String | Yes | Author name |
| isbn | String | No | ISBN number (unique) |
| publishedYear | Number | No | Year of publication |
| genre | String | No | Book genre/category |
| description | String | No | Book description |
| price | Number | No | Book price |
| inStock | Boolean | No | Availability status (default: true) |

## 🔧 Project Structure

```
server/
├── config/
│   └── db.js              # Database connection
├── controllers/
│   └── bookController.js  # Business logic for CRUD operations
├── models/
│   └── Book.js            # Book schema/model
├── routes/
│   └── bookRoutes.js      # API route definitions
├── .env                   # Environment variables
├── .gitignore            # Git ignore file
├── package.json          # Dependencies
└── server.js             # Main application file
```

**Architecture Pattern:** MVC (Model-View-Controller)
- **Models** - Data structure and database schema
- **Controllers** - Business logic and request handling
- **Routes** - API endpoint definitions and routing

## 🌐 Testing with Tools

### Using cURL:
```bash
# Get all books
curl http://localhost:5000/api/books

# Create a book
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","publishedYear":1949,"genre":"Dystopian","price":12.99}'
```

### Using Postman or Thunder Client:
1. Import the endpoints listed above
2. Set the base URL to `http://localhost:5000`
3. Test each CRUD operation

## 🔒 Environment Variables

```env
MONGODB_URI=mongodb+srv://rayhanctp_db_user:CocYDqTOIFkoy9Sb@cluster0.8eimtlv.mongodb.net/bookstore?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
```

## 📝 Notes

- The API uses MongoDB Atlas cloud database
- All timestamps are automatically managed (createdAt, updatedAt)
- CORS is enabled for all origins (configure as needed for production)
- Input validation is implemented on the Book model

## 🚀 Next Steps

- Add authentication and authorization
- Implement pagination for book listings
- Add search and filter functionality
- Create a frontend React application
- Add image upload for book covers
- Implement rate limiting
