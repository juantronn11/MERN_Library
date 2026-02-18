import { useState, useEffect } from 'react';
import axios from 'axios';
import BookList from './components/BookList';
import CheckoutModal from './components/CheckoutModal';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('available');
  const [availableBooks, setAvailableBooks] = useState([]);
  const [checkedOutBooks, setCheckedOutBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkoutModal, setCheckoutModal] = useState({ isOpen: false, book: null });

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);

      const [availableRes, checkedOutRes] = await Promise.all([
        axios.get(`${API_URL}/books/available`),
        axios.get(`${API_URL}/books/checked-out`)
      ]);

      setAvailableBooks(availableRes.data);
      setCheckedOutBooks(checkedOutRes.data);
    } catch (err) {
      setError('Failed to fetch books. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleCheckout = (book) => {
    setCheckoutModal({ isOpen: true, book });
  };

  const handleCheckoutSubmit = async (checkedOutBy, dueDate) => {
    try {
      await axios.post(`${API_URL}/books/checkout`, {
        isbn: checkoutModal.book.isbn,
        checkedOutBy,
        dueDate
      });

      setCheckoutModal({ isOpen: false, book: null });
      await fetchBooks();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to checkout book');
    }
  };

  const handleCheckin = async (book) => {
    try {
      await axios.post(`${API_URL}/books/checkin`, {
        isbn: book.isbn
      });

      await fetchBooks();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to check in book');
    }
  };

  return (
    <div className="app">
      <h1>Library Management System</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'available' ? 'active' : ''}`}
          onClick={() => setActiveTab('available')}
        >
          Available Books ({availableBooks.length})
        </button>
        <button
          className={`tab ${activeTab === 'checked-out' ? 'active' : ''}`}
          onClick={() => setActiveTab('checked-out')}
        >
          Checked Out Books ({checkedOutBooks.length})
        </button>
      </div>

      {loading ? (
        <div className="empty-message">Loading books...</div>
      ) : (
        <>
          {activeTab === 'available' && (
            <BookList
              books={availableBooks}
              onCheckout={handleCheckout}
              type="available"
            />
          )}
          {activeTab === 'checked-out' && (
            <BookList
              books={checkedOutBooks}
              onCheckin={handleCheckin}
              type="checked-out"
            />
          )}
        </>
      )}

      {checkoutModal.isOpen && (
        <CheckoutModal
          book={checkoutModal.book}
          onSubmit={handleCheckoutSubmit}
          onClose={() => setCheckoutModal({ isOpen: false, book: null })}
        />
      )}
    </div>
  );
}

export default App;
