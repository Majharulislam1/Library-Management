import { Model } from "mongoose";


export interface BookInterface {
    title:string,
    author:string,
    genre: 'FICTION' | 'NON_FICTION' | 'SCIENCE' |  'HISTORY' | 'BIOGRAPHY' | 'FANTASY' ,
    isbn : string,
    description:string,
    copies:number,
    available:boolean
}


 export interface check_interface extends Model<BookInterface> {
       decrementCopies(bookId: string, quantity: number): Promise<BookInterface | null>;
}