/**
 * Automated API Test Script
 * This script tests all CRUD operations for the Book API
 * 
 * Usage: node test-api.js
 * Make sure the server is running on port 5000 before running this script
 */

const http = require('http');

// Configuration
const BASE_URL = 'http://localhost:5000';
let createdBookId = null;

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
};

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, BASE_URL);
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const req = http.request(url, options, (res) => {
            let body = '';
            res.on('data', (chunk) => (body += chunk));
            res.on('end', () => {
                try {
                    const response = JSON.parse(body);
                    resolve({ status: res.statusCode, data: response });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', (error) => reject(error));

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

// Test functions
async function testServerHealth() {
    console.log(`\n${colors.cyan}🔍 Test 1: Server Health Check${colors.reset}`);
    try {
        const response = await makeRequest('GET', '/');
        if (response.status === 200) {
            console.log(`${colors.green}✅ PASSED${colors.reset} - Server is running`);
            console.log(`   Response:`, response.data.message);
            return true;
        } else {
            console.log(`${colors.red}❌ FAILED${colors.reset} - Unexpected status: ${response.status}`);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}❌ FAILED${colors.reset} - Server is not running`);
        console.log(`   Error: ${error.message}`);
        console.log(`\n${colors.yellow}💡 Make sure to start the server first: npm start${colors.reset}`);
        return false;
    }
}

async function testCreateBook() {
    console.log(`\n${colors.cyan}🔍 Test 2: Create Book (POST)${colors.reset}`);
    const bookData = {
        title: 'Test Book - The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '978-0-7432-7356-5',
        publishedYear: 1925,
        genre: 'Classic Fiction',
        description: 'A story of the fabulously wealthy Jay Gatsby',
        price: 15.99,
        inStock: true,
    };

    try {
        const response = await makeRequest('POST', '/api/books', bookData);
        if (response.status === 201 && response.data.success) {
            createdBookId = response.data.data._id;
            console.log(`${colors.green}✅ PASSED${colors.reset} - Book created successfully`);
            console.log(`   Book ID: ${createdBookId}`);
            console.log(`   Title: ${response.data.data.title}`);
            return true;
        } else {
            console.log(`${colors.red}❌ FAILED${colors.reset} - Could not create book`);
            console.log(`   Status: ${response.status}`);
            console.log(`   Response:`, response.data);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}❌ FAILED${colors.reset} - ${error.message}`);
        return false;
    }
}

async function testGetAllBooks() {
    console.log(`\n${colors.cyan}🔍 Test 3: Get All Books (GET)${colors.reset}`);
    try {
        const response = await makeRequest('GET', '/api/books');
        if (response.status === 200 && response.data.success) {
            console.log(`${colors.green}✅ PASSED${colors.reset} - Retrieved all books`);
            console.log(`   Total books: ${response.data.count}`);
            return true;
        } else {
            console.log(`${colors.red}❌ FAILED${colors.reset} - Could not get books`);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}❌ FAILED${colors.reset} - ${error.message}`);
        return false;
    }
}

async function testGetSingleBook() {
    console.log(`\n${colors.cyan}🔍 Test 4: Get Single Book (GET)${colors.reset}`);
    if (!createdBookId) {
        console.log(`${colors.yellow}⚠️  SKIPPED${colors.reset} - No book ID available`);
        return false;
    }

    try {
        const response = await makeRequest('GET', `/api/books/${createdBookId}`);
        if (response.status === 200 && response.data.success) {
            console.log(`${colors.green}✅ PASSED${colors.reset} - Retrieved single book`);
            console.log(`   Title: ${response.data.data.title}`);
            console.log(`   Author: ${response.data.data.author}`);
            return true;
        } else {
            console.log(`${colors.red}❌ FAILED${colors.reset} - Could not get book`);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}❌ FAILED${colors.reset} - ${error.message}`);
        return false;
    }
}

async function testUpdateBook() {
    console.log(`\n${colors.cyan}🔍 Test 5: Update Book (PUT)${colors.reset}`);
    if (!createdBookId) {
        console.log(`${colors.yellow}⚠️  SKIPPED${colors.reset} - No book ID available`);
        return false;
    }

    const updateData = {
        price: 19.99,
        inStock: false,
    };

    try {
        const response = await makeRequest('PUT', `/api/books/${createdBookId}`, updateData);
        if (response.status === 200 && response.data.success) {
            console.log(`${colors.green}✅ PASSED${colors.reset} - Book updated successfully`);
            console.log(`   New price: $${response.data.data.price}`);
            console.log(`   In stock: ${response.data.data.inStock}`);
            return true;
        } else {
            console.log(`${colors.red}❌ FAILED${colors.reset} - Could not update book`);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}❌ FAILED${colors.reset} - ${error.message}`);
        return false;
    }
}

async function testDeleteBook() {
    console.log(`\n${colors.cyan}🔍 Test 6: Delete Book (DELETE)${colors.reset}`);
    if (!createdBookId) {
        console.log(`${colors.yellow}⚠️  SKIPPED${colors.reset} - No book ID available`);
        return false;
    }

    try {
        const response = await makeRequest('DELETE', `/api/books/${createdBookId}`);
        if (response.status === 200 && response.data.success) {
            console.log(`${colors.green}✅ PASSED${colors.reset} - Book deleted successfully`);
            return true;
        } else {
            console.log(`${colors.red}❌ FAILED${colors.reset} - Could not delete book`);
            return false;
        }
    } catch (error) {
        console.log(`${colors.red}❌ FAILED${colors.reset} - ${error.message}`);
        return false;
    }
}

// Main test runner
async function runTests() {
    console.log(`\n${colors.blue}═══════════════════════════════════════════════${colors.reset}`);
    console.log(`${colors.blue}   📚 Book Store API - Automated Test Suite${colors.reset}`);
    console.log(`${colors.blue}═══════════════════════════════════════════════${colors.reset}`);

    const results = [];

    // Run all tests
    results.push(await testServerHealth());

    if (!results[0]) {
        console.log(`\n${colors.red}❌ Server is not running. Please start the server first.${colors.reset}`);
        console.log(`${colors.yellow}   Run: npm start${colors.reset}\n`);
        process.exit(1);
    }

    results.push(await testCreateBook());
    results.push(await testGetAllBooks());
    results.push(await testGetSingleBook());
    results.push(await testUpdateBook());
    results.push(await testDeleteBook());

    // Summary
    console.log(`\n${colors.blue}═══════════════════════════════════════════════${colors.reset}`);
    console.log(`${colors.blue}   📊 Test Summary${colors.reset}`);
    console.log(`${colors.blue}═══════════════════════════════════════════════${colors.reset}`);

    const passed = results.filter((r) => r === true).length;
    const total = results.length;

    console.log(`\n   Total Tests: ${total}`);
    console.log(`   ${colors.green}Passed: ${passed}${colors.reset}`);
    console.log(`   ${colors.red}Failed: ${total - passed}${colors.reset}`);

    if (passed === total) {
        console.log(`\n${colors.green}🎉 All tests passed! Your API is working perfectly!${colors.reset}\n`);
    } else {
        console.log(`\n${colors.yellow}⚠️  Some tests failed. Please check the errors above.${colors.reset}\n`);
    }
}

// Run the tests
runTests();
