import BookCard from './BookCard';

function BookList({ books, onCheckout, onCheckin, type }) {
  if (books.length === 0) {
    return (
      <div className="empty-message">
        {type === 'available'
          ? 'No books available at the moment.'
          : 'No books are currently checked out.'}
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          onCheckout={onCheckout}
          onCheckin={onCheckin}
          type={type}
        />
      ))}
    </div>
  );
}

export default BookList;
