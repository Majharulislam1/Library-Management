# 📚 Library Management System

> **Live Demo:** [https://library-management-gilt-nu.vercel.app/](https://library-management-gilt-nu.vercel.app/)  

A robust **Library Management System** built with **Express**, **TypeScript**, and **MongoDB (Mongoose)**.  
It includes schema validation, business logic enforcement, aggregation pipelines, Mongoose methods/middleware, and advanced filtering features.

---

## 📑 Table of Contents
1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Installation](#installation)
5. [Environment Variables](#environment-variables)
6. [Running the App](#running-the-app)
7. [API Endpoints](#api-endpoints)
8. [Data Models](#data-models)
9. [Business Logic](#business-logic)
10. [Aggregation Example](#aggregation-example)
11. [Mongoose Methods & Middleware](#mongoose-methods--middleware)
12. [Filtering & Pagination](#filtering--pagination)
13. [Deployment](#deployment)
14. [Troubleshooting](#troubleshooting)
15. [Contributing](#contributing)
16. [License](#license)

---

## 🔎 Overview
This project manages **books** and **borrowing operations** with:
- Strict schema validation via Mongoose + TypeScript.
- Availability enforcement when borrowing and returning.
- Aggregation pipeline for library insights.
- Custom **static and instance methods**.
- **Mongoose middleware** (`pre` and `post`).
- Rich filtering, pagination, and sorting.

---

## ✨ Features
- 📖 CRUD operations for **Books**
- 📦 Borrow & Return operations with inventory control
- 🔎 Filter, paginate & sort books
- 📊 Aggregated statistics (e.g., most borrowed books, availability ratios)
- ✅ Schema validation and error handling
- ⚡ Built with TypeScript for safety and scalability

---

## 🔗 API Endpoints

### 📚 Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/books` | Add a new book |
| GET    | `/api/books/:bookId` | Get a book by ID |
| GET    | `/api/books?filter=FANTASY&sortBy=createdAt&sort=desc&limit=5` | Get filtered, sorted, and limited list of books |
| PATCH  | `/api/books/:bookId` | Update a book by ID |
| DELETE | `/api/books/:bookId` | Delete a book by ID |

### 📦 Borrow

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/borrow` | Get all borrowed books |
| POST   | `/api/borrow` | Borrow a book |



## 🛠 Tech Stack
- **Backend:** Node.js, Express, TypeScript  
- **Database:** MongoDB (Mongoose ODM)  
- **Deployment:** Vercel  
- **Testing:** Jest / Supertest (recommended)

---

## ⚙️ Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/Majharulislam1/Library-Management
cd library-management
npm install
