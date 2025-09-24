"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.delete_book = exports.update_book = exports.get_all_book = exports.get_single_book = exports.create_book = void 0;
const book_models_1 = require("../models/book.models");
// create book
const create_book = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const book = req.body;
        const createBook = yield book_models_1.BookModel.create(book);
        res.status(201).json({
            success: true,
            "message": "Book created successfully",
            data: createBook
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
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
});
exports.create_book = create_book;
// get all book
const get_all_book = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { filter, sortBy = "createdAt", sort = "desc", limit = "10" } = req.query;
        let query = {};
        if (filter) {
            query.genre = filter;
        }
        const sortOrder = sort === "asc" ? 1 : -1;
        let books = yield book_models_1.BookModel.find(query)
            .sort({ [sortBy]: sortOrder })
            .limit(parseInt(limit, 10));
        if (books.length === 0 && filter) {
            books = yield book_models_1.BookModel.find()
                .sort({ [sortBy]: sortOrder })
                .limit(parseInt(limit, 10));
        }
        res.status(201).json({
            success: true,
            "message": "Book retrieved successfully",
            data: books
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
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
});
exports.get_all_book = get_all_book;
// find one 
const get_single_book = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.bookId;
        const book = yield book_models_1.BookModel.findById(id);
        res.status(201).json({
            success: true,
            "message": "Book retrieved successfully",
            data: book
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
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
});
exports.get_single_book = get_single_book;
// update documents 
const update_book = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.bookId;
        const data = req.body;
        const update_book = yield book_models_1.BookModel.findByIdAndUpdate(id, data, { new: true });
        res.status(201).json({
            success: true,
            "message": "Book updated successfully",
            data: update_book
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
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
});
exports.update_book = update_book;
// delete book...
const delete_book = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.bookId;
        const delete_book = yield book_models_1.BookModel.findByIdAndDelete(id);
        res.status(201).json({
            success: true,
            "message": "Book deleted successfully",
            data: null
        });
    }
    catch (err) {
        if (err.name === "ValidationError") {
            const errors = {};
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
});
exports.delete_book = delete_book;
