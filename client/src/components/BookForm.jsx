import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { bookAPI } from '../services/api';

const BookForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        isbn: '',
        publishedYear: '',
        genre: '',
        description: '',
        price: '',
        inStock: true,
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch book data if in edit mode
    useEffect(() => {
        if (isEditMode) {
            fetchBook();
        }
    }, [id]);

    const fetchBook = async () => {
        try {
            setLoading(true);
            const response = await bookAPI.getBookById(id);
            setFormData(response.data);
        } catch (err) {
            setError('Failed to fetch book details');
            console.error('Error fetching book:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Prepare data (convert empty strings to undefined)
            const dataToSubmit = {
                ...formData,
                publishedYear: formData.publishedYear ? Number(formData.publishedYear) : undefined,
                price: formData.price ? Number(formData.price) : undefined,
                isbn: formData.isbn || undefined,
                genre: formData.genre || undefined,
                description: formData.description || undefined,
            };

            if (isEditMode) {
                await bookAPI.updateBook(id, dataToSubmit);
                alert('Book updated successfully!');
            } else {
                await bookAPI.createBook(dataToSubmit);
                alert('Book created successfully!');
            }
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to save book');
            console.error('Error saving book:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode && !formData.title) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    {isEditMode ? 'Edit Book' : 'Add New Book'}
                </h1>
                <p className="text-gray-600">
                    {isEditMode ? 'Update book information' : 'Fill in the details to add a new book'}
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
                    <p className="text-red-700">{error}</p>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="card p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="input-field"
                            placeholder="Enter book title"
                        />
                    </div>

                    {/* Author */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Author <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            required
                            className="input-field"
                            placeholder="Enter author name"
                        />
                    </div>

                    {/* ISBN */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            ISBN
                        </label>
                        <input
                            type="text"
                            name="isbn"
                            value={formData.isbn}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="978-0-123456-78-9"
                        />
                    </div>

                    {/* Published Year */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Published Year
                        </label>
                        <input
                            type="number"
                            name="publishedYear"
                            value={formData.publishedYear}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="2024"
                            min="1000"
                            max={new Date().getFullYear() + 1}
                        />
                    </div>

                    {/* Genre */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Genre
                        </label>
                        <input
                            type="text"
                            name="genre"
                            value={formData.genre}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Fiction, Science, etc."
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Price ($)
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="19.99"
                            step="0.01"
                            min="0"
                        />
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="input-field"
                            placeholder="Enter book description..."
                        />
                    </div>

                    {/* In Stock */}
                    <div className="md:col-span-2">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                name="inStock"
                                checked={formData.inStock}
                                onChange={handleChange}
                                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                In Stock
                            </span>
                        </label>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center">
                                <svg
                                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    />
                                </svg>
                                {isEditMode ? 'Updating...' : 'Creating...'}
                            </span>
                        ) : (
                            <>{isEditMode ? 'Update Book' : 'Create Book'}</>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="btn-secondary flex-1"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookForm;
