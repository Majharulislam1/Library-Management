import { Request, Response } from "express";
import BorrowModel from "../models/borrow.models";




const buy_book= async(req:Request,res:Response) =>{
       try {
               const book = req.body;
               const buy_a_book = await BorrowModel.create(book);
       
               res.status(201).json({
                   success: true,
                   "message": "Book borrowed successfully",
                   data: buy_a_book
               });
           }
           catch (err: any) {
               if (err.name === "ValidationError") {
       
                   const errors: Record<string, any> = {};
                   for (const field in err.errors) {
                       errors[field] = {
                           message: err.errors[field].message,
                           name: err.errors[field].name,
                           properties: err.errors[field].properties,
                           kind: err.errors[field].kind,
                           path: err.errors[field].path,
                           value: err.errors[field].value,
                       };
                   }
       
       
                   return res.status(400).json({
                       message: "Validation failed",
                       success: false,
                       error: {
                           name: err.name,
                           errors,
                       },
                   });
               }
       
               
       
               res.status(500).json({
                   success: false,
                   message: "Server error",
               });
           }
       
}


const get_total_quantity =async (req:Request,res:Response) =>{
        try {
                

             const quantity_summary = await BorrowModel.aggregate([
      {
        $group: {
          _id: "$book",                 
          totalQuantity: { $sum: "$quantity" }
        }
      },
      {
        $lookup: {                     
            
          from: "book_schema",            
          
          localField: "_id",
          foreignField: "_id",
          as: "bookDetails"
        }
      },
      { $unwind: "$bookDetails" },     
      {
        $project: {
          book: {
            title: "$bookDetails.title",
            isbn: "$bookDetails.isbn"
          },
          totalQuantity: 1
        }
      }
    ]);

    res.status(200).json({
      success: true,
      message: "Borrowed books summary retrieved successfully",
      data: quantity_summary
    });


           }
           catch (err: any) {
               if (err.name === "ValidationError") {
       
                   const errors: Record<string, any> = {};
                   for (const field in err.errors) {
                       errors[field] = {
                           message: err.errors[field].message,
                           name: err.errors[field].name,
                           properties: err.errors[field].properties,
                           kind: err.errors[field].kind,
                           path: err.errors[field].path,
                           value: err.errors[field].value,
                       };
                   }
       
       
                   return res.status(400).json({
                       message: "Validation failed",
                       success: false,
                       error: {
                           name: err.name,
                           errors,
                       },
                   });
               }
       
               
       
               res.status(500).json({
                   success: false,
                   message: "Server error",
               });
           }
}



export{
    buy_book,
    get_total_quantity
}