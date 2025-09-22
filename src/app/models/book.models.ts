import mongoose, { model, models } from "mongoose";
import { BookInterface } from "../interface/book.interface";




const book_schema = new mongoose.Schema<BookInterface>({
       title:{type:String,required:true,trim:true},
       author:{type:String,required:true,trim:true},
       genre:{type:String,enum:['FICTION', 'NON_FICTION' , 'SCIENCE' ,  'HISTORY' , 'BIOGRAPHY' , 'FANTASY'] , required:true},
        isbn:{type:String,required:true,trim:true},
        copies:{type:Number,required:true,min:[0,'Copies must be a positive number']},
        available:{type:Boolean,default:true},

},{
    timestamps:true,
    versionKey:false
})


export const BookModel = model('book_schema',book_schema);

