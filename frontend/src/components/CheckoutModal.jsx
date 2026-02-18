import { useState } from 'react';

function CheckoutModal({ book, onSubmit, onClose }) {
  const [checkedOutBy, setCheckedOutBy] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!checkedOutBy.trim()) {
      alert('Please enter a name');
      return;
    }
    onSubmit(checkedOutBy, dueDate || undefined);
  };

  const getDefaultDueDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Check Out Book</h2>
        <div className="book-info">
          <strong>{book.title}</strong>
        </div>
        <div className="book-info">by {book.author}</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="checkedOutBy">Name:</label>
            <input
              type="text"
              id="checkedOutBy"
              value={checkedOutBy}
              onChange={(e) => setCheckedOutBy(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date (optional):</label>
            <input
              type="date"
              id="dueDate"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              placeholder={`Default: ${getDefaultDueDate()}`}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Check Out
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutModal;
