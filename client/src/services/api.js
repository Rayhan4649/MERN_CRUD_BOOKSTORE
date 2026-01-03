import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Book API functions
export const bookAPI = {
    // Get all books
    getAllBooks: async () => {
        try {
            const response = await api.get('/books');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get single book by ID
    getBookById: async (id) => {
        try {
            const response = await api.get(`/books/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Create new book
    createBook: async (bookData) => {
        try {
            const response = await api.post('/books', bookData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update book
    updateBook: async (id, bookData) => {
        try {
            const response = await api.put(`/books/${id}`, bookData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Delete book
    deleteBook: async (id) => {
        try {
            const response = await api.delete(`/books/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
};

export default api;
