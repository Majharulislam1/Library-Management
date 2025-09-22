import { Router } from "express";
import { create_book, get_all_book, get_single_book } from "../controllers/book.controllers";



const Book_Routes = Router();


Book_Routes.post('/books',create_book);
Book_Routes.get('/books',get_all_book);
Book_Routes.get('/books/:bookId',get_single_book);




export {
     Book_Routes
}