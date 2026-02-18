# Library Management System - MERN Stack

A full-stack library management application built with MongoDB, Express, React, and Node.js.


Juan Estrada
jle112


## Prerequisites
- Node.js installed
- MongoDB Atlas account (connection string included in `.env`)

## Installation & Setup

### 1. Install Backend Dependencies

while in VS code or terminal if linux
Open Command Prompt or terminal and run:

```
cd backend
npm install
```

### 2. Install Frontend Dependencies

```
cd ../frontend
npm install
```

### 3. Seed the Database (First Time Only)

```
cd ../backend
npm run seed
```

You should see:
- "Connected to MongoDB"
- "Cleared existing books"
- "Inserted 12 books"
- "Database seeded successfully"

## Running the Application

### 4. Start the Backend Server

In the backend folder:

```
npm start
```

You should see:
- "Server running on port 5000"
- "Connected to MongoDB"

**Keep this terminal running**

### 5. Start the Frontend

Open a **NEW terminal** window, then:

```
cd frontend
npm run dev
```

You should see:
- "VITE v5.x.x ready in xxx ms"
- "Local: http://localhost:3000"

**Keep this terminal running too**

### 6. Open the Application

Open your browser and go to:
```
http://localhost:3000
```

You should see the Library Management System with all 12 books

## Troubleshooting

**If need to restart**
-- Make sure node_modules are not in frontend or backend folders, when starting

**If npm commands don't work in PowerShell:**
- Type `cmd` and press Enter to switch to Command Prompt
- Then run the npm commands

**If you get "PowerShell execution policy" errors:**
- Switch to Command Prompt (type `cmd`)
- OR run: `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`

**If you get "vite: permission denied" error on Linux:**
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```


## Project Features

- View available books
- View checked-out books
- Check out books with borrower name and due date
- Check in books
- 12 pre-seeded books in MongoDB Atlas

## API Endpoints

- `GET /api/books/available` - Get all available books
- `GET /api/books/checked-out` - Get all checked-out books
- `POST /api/books/checkout` - Check out a book
- `POST /api/books/checkin` - Check in a book