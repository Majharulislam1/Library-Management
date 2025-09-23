import mongoose, { model, models } from "mongoose";
import { BookInterface, check_interface } from "../interface/book.interface";




const book_schema = new mongoose.Schema<BookInterface,check_interface>({
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, enum: ['FICTION', 'NON_FICTION', 'SCIENCE', 'HISTORY', 'BIOGRAPHY', 'FANTASY'], required: true },
    isbn: { type: String, required: true, trim: true },
    copies: { type: Number, required: true, min: [0, 'Copies must be a positive number'] },
    available: { type: Boolean, default: true },

}, {
    timestamps: true,
    versionKey: false
})


book_schema.static('decrementCopies', async function (bookId: string, quantity: number) {
    const book = await this.findById(bookId);
    
    if (!book) return null;

    book.copies -= quantity;

    if (book.copies < 0) book.copies = 0;
    book.available = book.copies > 0;

    await book.save();
    return book;
})


export const BookModel = model<BookInterface,check_interface>('book_schema', book_schema);

