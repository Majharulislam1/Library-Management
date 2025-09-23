import { Router } from "express";
import { create_book, delete_book, get_all_book, get_single_book, update_book } from "../controllers/book.controllers";



const Book_Routes = Router();


Book_Routes.post('/books',create_book);
Book_Routes.get('/books',get_all_book);
Book_Routes.get('/books/:bookId',get_single_book);
Book_Routes.patch('/books/:bookId',update_book);
Book_Routes.delete('/books/:bookId',delete_book);






export {
     Book_Routes
}