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



        const { filter, sortBy = "createdAt", sort = "desc", limit = "10" } = req.query;

        let query: any = {};

        if (filter) {
            query.genre = filter;
        }

        const sortOrder: 1 | -1 = sort === "asc" ? 1 : -1;

        let books = await BookModel.find(query)
            .sort({ [sortBy as string]: sortOrder })
            .limit(parseInt(limit as string, 10));

        if (books.length === 0 && filter) {
            books = await BookModel.find()
                .sort({ [sortBy as string]: sortOrder })
                .limit(parseInt(limit as string, 10));
        }

        res.status(201).json({
            success: true,
            "message": "Book retrieved successfully",
            data: books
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



// update documents 


const update_book = async (req: Request, res: Response) => {


    try {

        const id = req.params.bookId;
        const data = req.body;
        const update_book = await BookModel.findByIdAndUpdate(id,data,{new:true});

        res.status(201).json({
            success: true,
            "message": "Book updated successfully",
            data: update_book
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


// delete book...

const delete_book = async (req: Request, res: Response) => {


    try {

        const id = req.params.bookId;
      
        const delete_book = await BookModel.findByIdAndDelete(id);

        res.status(201).json({
            success: true,
            "message": "Book deleted successfully",
            data: null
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
    get_all_book,
    update_book,
    delete_book
}