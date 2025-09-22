import { Request, Response } from "express";
import { BookModel } from "../models/book.models";


// create book
const create_book = async (req: Request, res: Response) => {


    try {
        const book = req.body;
        const createBook = await BookModel.create(book);

        res.status(201).json({
            success: true,
            "message": "Book created successfully",
            data: createBook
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

// get all book

const get_all_book = async (req: Request, res: Response) => {


    try {
        
        const id = req.query;
        console.log(id);
        
        const book = await BookModel.find();

        res.status(201).json({
            success: true,
            "message": "Book retrieved successfully",
            data: book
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





// find one 
const get_single_book = async (req: Request, res: Response) => {


    try {

        const id = req.params.bookId;
        const book = await BookModel.findById(id);

        res.status(201).json({
            success: true,
            "message": "Book retrieved successfully",
            data: book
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









export {
    create_book,
    get_single_book,
    get_all_book
}