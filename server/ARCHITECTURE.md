# MVC Architecture Overview

## ✅ Yes, this is an API-based application!

This is a **RESTful API** built with the **MVC (Model-View-Controller)** pattern.

## 📁 Where is the Controller?

The controller is now in: **`controllers/bookController.js`**

## 🏗️ Architecture Breakdown

### **Model** (`models/Book.js`)
- Defines the data structure (schema)
- Handles database validation
- Mongoose model for MongoDB

### **Controller** (`controllers/bookController.js`)
- Contains all business logic
- Handles request/response
- Processes data before sending to client
- **5 Controller Functions:**
  1. `getAllBooks` - Fetch all books
  2. `getBookById` - Fetch single book
  3. `createBook` - Create new book
  4. `updateBook` - Update existing book
  5. `deleteBook` - Delete book

### **Routes** (`routes/bookRoutes.js`)
- Defines API endpoints
- Maps HTTP methods to controller functions
- Clean and minimal (only routing logic)

### **Server** (`server.js`)
- Application entry point
- Middleware configuration
- Database connection
- Route mounting

## 🔄 Request Flow

```
Client Request
    ↓
Express Server (server.js)
    ↓
Route Handler (routes/bookRoutes.js)
    ↓
Controller Function (controllers/bookController.js)
    ↓
Model/Database (models/Book.js → MongoDB)
    ↓
Response back to Client
```

## 📊 Example Flow

**Creating a Book:**

1. **Client sends:** `POST /api/books` with JSON data
2. **Route receives:** Request at `router.post('/', createBook)`
3. **Controller processes:** `createBook()` function validates and creates book
4. **Model saves:** `Book.create()` saves to MongoDB
5. **Response sent:** JSON with success message and book data

## 🎯 Benefits of This Structure

✅ **Separation of Concerns** - Each layer has a specific responsibility  
✅ **Maintainability** - Easy to find and update code  
✅ **Scalability** - Can add more controllers/routes easily  
✅ **Testability** - Can test controllers independently  
✅ **Reusability** - Controllers can be used by multiple routes  

## 📝 API Endpoints (RESTful)

| HTTP Method | Endpoint | Controller Function | Action |
|-------------|----------|---------------------|--------|
| GET | `/api/books` | `getAllBooks` | List all books |
| GET | `/api/books/:id` | `getBookById` | Get one book |
| POST | `/api/books` | `createBook` | Create book |
| PUT | `/api/books/:id` | `updateBook` | Update book |
| DELETE | `/api/books/:id` | `deleteBook` | Delete book |

## 🚀 This is a Full RESTful API!

- ✅ Uses HTTP methods correctly (GET, POST, PUT, DELETE)
- ✅ Resource-based URLs (`/api/books`)
- ✅ Stateless communication
- ✅ JSON data format
- ✅ Proper status codes (200, 201, 404, 500)
- ✅ CORS enabled for frontend integration
