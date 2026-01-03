# Testing Guide - How to Check if the Project Works

## 🔍 Step-by-Step Testing Process

### Step 1: Fix MongoDB Connection (REQUIRED FIRST!)

Before testing, you **MUST** verify your MongoDB Atlas credentials:

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to **Database Access**
3. Verify user `rayhanctp_db_user` exists
4. Check/reset the password
5. Go to **Network Access** → Add your IP or use `0.0.0.0/0` (allow all)

If credentials are wrong, update the `.env` file with the correct connection string.

---

### Step 2: Start the Server

```bash
cd server
npm start
```

**Expected Output (Success):**
```
Server is running on port 5000
Environment: development
MongoDB Connected: cluster0-shard-00-00.8eimtlv.mongodb.net
```

**If you see "bad auth" error:** MongoDB credentials are incorrect (see Step 1)

---

### Step 3: Test the API Endpoints

#### Option A: Using the Test Script (Easiest)

Run the automated test script:
```bash
node test-api.js
```

This will test all CRUD operations automatically.

#### Option B: Manual Testing with cURL

**1. Test Server is Running:**
```bash
curl http://localhost:5000
```
Expected: Welcome message

**2. Create a Book (POST):**
```bash
curl -X POST http://localhost:5000/api/books -H "Content-Type: application/json" -d "{\"title\":\"The Great Gatsby\",\"author\":\"F. Scott Fitzgerald\",\"publishedYear\":1925,\"genre\":\"Classic Fiction\",\"price\":15.99}"
```
Expected: Book created with ID

**3. Get All Books (GET):**
```bash
curl http://localhost:5000/api/books
```
Expected: List of all books

**4. Get Single Book (GET):**
```bash
curl http://localhost:5000/api/books/BOOK_ID_HERE
```
Replace `BOOK_ID_HERE` with actual ID from step 2

**5. Update Book (PUT):**
```bash
curl -X PUT http://localhost:5000/api/books/BOOK_ID_HERE -H "Content-Type: application/json" -d "{\"price\":19.99}"
```

**6. Delete Book (DELETE):**
```bash
curl -X DELETE http://localhost:5000/api/books/BOOK_ID_HERE
```

#### Option C: Using Postman or Thunder Client

1. Install Postman or Thunder Client (VS Code extension)
2. Create requests for each endpoint:
   - GET `http://localhost:5000/api/books`
   - POST `http://localhost:5000/api/books`
   - GET `http://localhost:5000/api/books/:id`
   - PUT `http://localhost:5000/api/books/:id`
   - DELETE `http://localhost:5000/api/books/:id`

---

## ✅ Success Indicators

### Server is Working if:
- ✅ Server starts without errors
- ✅ Shows "MongoDB Connected" message
- ✅ Responds to `http://localhost:5000`

### API is Working if:
- ✅ POST creates a new book and returns ID
- ✅ GET /api/books returns list of books
- ✅ GET /api/books/:id returns specific book
- ✅ PUT updates book successfully
- ✅ DELETE removes book successfully

---

## ❌ Common Issues & Solutions

### Issue 1: "bad auth: authentication failed"
**Solution:** MongoDB credentials are wrong
- Check username/password in MongoDB Atlas
- Update `.env` file
- Restart server

### Issue 2: "Cannot connect to MongoDB"
**Solution:** Network issue
- Check internet connection
- Whitelist IP in MongoDB Atlas Network Access
- Try `0.0.0.0/0` to allow all IPs (testing only)

### Issue 3: "Port 5000 already in use"
**Solution:** Another app is using port 5000
- Change PORT in `.env` to 5001 or 3000
- Or stop the other application

### Issue 4: "Cannot find module"
**Solution:** Dependencies not installed
```bash
npm install
```

---

## 🧪 Quick Health Check

Run this single command to check everything:
```bash
node test-api.js
```

This will:
1. ✅ Check if server is running
2. ✅ Test database connection
3. ✅ Test all CRUD operations
4. ✅ Show detailed results

---

## 📊 Expected Test Results

```
✅ Server Health Check: PASSED
✅ Create Book: PASSED
✅ Get All Books: PASSED
✅ Get Single Book: PASSED
✅ Update Book: PASSED
✅ Delete Book: PASSED

🎉 All tests passed! Your API is working perfectly!
```

---

## 🚀 Next Steps After Testing

Once everything works:
1. Build a React frontend
2. Connect frontend to this API
3. Deploy to production (Heroku, Render, etc.)
4. Add authentication
5. Add more features (search, pagination, etc.)
