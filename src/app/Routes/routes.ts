import { Router } from "express";
import { create_book, delete_book, get_all_book, get_single_book, update_book } from "../controllers/book.controllers";
import { buy_book, get_total_quantity } from "../controllers/borrow.controllers";



const Book_Routes = Router();
const Borrow_Routes = Router();


Book_Routes.post('/books',create_book);
Book_Routes.get('/books',get_all_book);
Book_Routes.get('/books/:bookId',get_single_book);
Book_Routes.patch('/books/:bookId',update_book);
Book_Routes.delete('/books/:bookId',delete_book);


// borrow routes
Borrow_Routes.post('/borrow',buy_book);
Borrow_Routes.get('/borrow',get_total_quantity);



export {
     Book_Routes,
     Borrow_Routes
}