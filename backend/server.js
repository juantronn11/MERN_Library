/* Juan Estraa
    jle112
    12/2/2026
    Backend server for Library Management System  
*/
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Book from './models/Book.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.get('/api/books/available', async (req, res) => {
  try {
    const books = await Book.find({ status: 'available' });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/books/checked-out', async (req, res) => {
  try {
    const books = await Book.find({ status: 'checked out' });
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/books/checkout', async (req, res) => {
  try {
    const { isbn, checkedOutBy, dueDate } = req.body;

    const book = await Book.findOne({ isbn });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (book.status === 'checked out') {
      return res.status(400).json({ error: 'Book is already checked out' });
    }

    book.status = 'checked out';
    book.checkedOutBy = checkedOutBy;
    book.dueDate = dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/books/checkin', async (req, res) => {
  try {
    const { isbn } = req.body;

    const book = await Book.findOne({ isbn });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (book.status === 'available') {
      return res.status(400).json({ error: 'Book is already available' });
    }

    book.status = 'available';
    book.checkedOutBy = null;
    book.dueDate = null;

    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
