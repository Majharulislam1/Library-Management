"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Borrow_Routes = exports.Book_Routes = void 0;
const express_1 = require("express");
const book_controllers_1 = require("../controllers/book.controllers");
const borrow_controllers_1 = require("../controllers/borrow.controllers");
const Book_Routes = (0, express_1.Router)();
exports.Book_Routes = Book_Routes;
const Borrow_Routes = (0, express_1.Router)();
exports.Borrow_Routes = Borrow_Routes;
Book_Routes.post('/books', book_controllers_1.create_book);
Book_Routes.get('/books', book_controllers_1.get_all_book);
Book_Routes.get('/books/:bookId', book_controllers_1.get_single_book);
Book_Routes.patch('/books/:bookId', book_controllers_1.update_book);
Book_Routes.delete('/books/:bookId', book_controllers_1.delete_book);
// borrow routes
Borrow_Routes.post('/borrow', borrow_controllers_1.buy_book);
Borrow_Routes.get('/borrow', borrow_controllers_1.get_total_quantity);
