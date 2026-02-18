import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';

dotenv.config();

const books = [
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    publisher: "J.B. Lippincott & Co.",
    isbn: "978-0-06-112008-4",
    status: "available"
  },
  {
    title: "1984",
    author: "George Orwell",
    publisher: "Secker & Warburg",
    isbn: "978-0-452-28423-4",
    status: "available"
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publisher: "Charles Scribner's Sons",
    isbn: "978-0-7432-7356-5",
    status: "available"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    publisher: "T. Egerton",
    isbn: "978-0-14-143951-8",
    status: "available"
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    publisher: "Little, Brown and Company",
    isbn: "978-0-316-76948-0",
    status: "available"
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    publisher: "Bloomsbury",
    isbn: "978-0-7475-3269-9",
    status: "available"
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    publisher: "George Allen & Unwin",
    isbn: "978-0-547-92822-7",
    status: "available"
  },
  {
    title: "Moby Dick",
    author: "Herman Melville",
    publisher: "Harper & Brothers",
    isbn: "978-0-14-243724-7",
    status: "available"
  },
  {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    publisher: "George Allen & Unwin",
    isbn: "978-0-544-00341-5",
    status: "available"
  },
  {
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    publisher: "Smith, Elder & Co.",
    isbn: "978-0-14-144114-6",
    status: "available"
  },
  {
    title: "The Chronicles of Narnia",
    author: "C.S. Lewis",
    publisher: "Geoffrey Bles",
    isbn: "978-0-06-023481-4",
    status: "available"
  },
  {
    title: "Brave New World",
    author: "Aldous Huxley",
    publisher: "Chatto & Windus",
    isbn: "978-0-06-085052-4",
    status: "available"
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    await Book.deleteMany({});
    console.log('Cleared existing books');

    await Book.insertMany(books);
    console.log(`Inserted ${books.length} books`);

    mongoose.connection.close();
    console.log('Database seeded successfully');
  })
  .catch((err) => {
    console.error('Error seeding database:', err);
    process.exit(1);
  });
