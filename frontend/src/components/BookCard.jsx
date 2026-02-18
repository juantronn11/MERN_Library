function BookCard({ book, onCheckout, onCheckin, type }) {
  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="book-card">
      <div className="book-title">{book.title}</div>
      <div className="book-info">
        <strong>Author:</strong> {book.author}
      </div>
      <div className="book-info">
        <strong>Publisher:</strong> {book.publisher}
      </div>
      <div className="book-info">
        <strong>ISBN:</strong> {book.isbn}
      </div>

      {book.status === 'checked out' && (
        <>
          <div className="book-info">
            <strong>Checked out by:</strong> {book.checkedOutBy}
          </div>
          <div className="book-info">
            <strong>Due date:</strong> {formatDate(book.dueDate)}
          </div>
        </>
      )}

      <div className={`book-status ${book.status === 'available' ? 'available' : 'checked-out'}`}>
        {book.status.toUpperCase()}
      </div>

      <div className="book-actions">
        {type === 'available' && (
          <button
            className="checkout-btn"
            onClick={() => onCheckout(book)}
          >
            Check Out
          </button>
        )}
        {type === 'checked-out' && (
          <button
            className="checkin-btn"
            onClick={() => onCheckin(book)}
          >
            Check In
          </button>
        )}
      </div>
    </div>
  );
}

export default BookCard;
