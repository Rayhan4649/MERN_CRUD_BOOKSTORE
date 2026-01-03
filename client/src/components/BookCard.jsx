import { Link } from 'react-router-dom';

const BookCard = ({ book, onDelete }) => {
    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
            onDelete(book._id);
        }
    };

    return (
        <div className="card p-6 group">
            {/* Stock Badge */}
            <div className="flex justify-between items-start mb-4">
                <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${book.inStock
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                >
                    {book.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                {book.price && (
                    <span className="text-2xl font-bold text-blue-600">
                        ${book.price.toFixed(2)}
                    </span>
                )}
            </div>

            {/* Book Info */}
            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                {book.title}
            </h3>
            <p className="text-gray-600 mb-1">
                <span className="font-medium">Author:</span> {book.author}
            </p>

            {book.genre && (
                <p className="text-sm text-gray-500 mb-2">
                    <span className="inline-block bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
                        {book.genre}
                    </span>
                </p>
            )}

            {book.publishedYear && (
                <p className="text-sm text-gray-500 mb-2">
                    Published: {book.publishedYear}
                </p>
            )}

            {book.isbn && (
                <p className="text-xs text-gray-400 mb-3">ISBN: {book.isbn}</p>
            )}

            {book.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {book.description}
                </p>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                <Link
                    to={`/edit/${book._id}`}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium text-center transition-colors duration-200"
                >
                    Edit
                </Link>
                <button
                    onClick={handleDelete}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default BookCard;
