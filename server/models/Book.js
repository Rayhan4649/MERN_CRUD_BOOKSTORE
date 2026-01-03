const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a book title'],
            trim: true,
        },
        author: {
            type: String,
            required: [true, 'Please add an author name'],
            trim: true,
        },
        isbn: {
            type: String,
            unique: true,
            sparse: true,
            trim: true,
        },
        publishedYear: {
            type: Number,
            min: [1000, 'Year must be valid'],
            max: [new Date().getFullYear() + 1, 'Year cannot be in the future'],
        },
        genre: {
            type: String,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        price: {
            type: Number,
            min: [0, 'Price cannot be negative'],
        },
        inStock: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Book', bookSchema);
